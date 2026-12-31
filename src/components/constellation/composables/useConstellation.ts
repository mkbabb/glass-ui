import {
    computed,
    onMounted,
    onUnmounted,
    readonly,
    ref,
    shallowRef,
    watch,
    type Ref,
} from "vue";
import { useCanvas2D } from "../../../composables/glass/canvas2d";
import { hashString, mulberry32 } from "../../../composables/glass/procedural/prng";
import { readReducedMotion } from "../../../composables/motion/core/useReducedMotion";
import {
    refitField,
    layField,
    setHand,
    stepField,
    type ConstellationField,
    type ConstellationPalette,
    type ConstellationPointer,
    type ConstellationProps,
} from "../constellationField";
import {
    readInteractionConfig,
    warpSettled as fieldWarpSettled,
    warpTo as warpFieldTo,
} from "../constellationInteraction";
import { readPalette } from "../constellationRender";
import { LINK_SPACINGS, spacingOf } from "../evenField";
import { cornerFill, depthOf, DEPTH_SIZE, keptPlaces, SPACING } from "../groundField";
import { createLaidField } from "../laidField";
import { clearBoxes, onWords } from "../../grounds/clear";
import { useGroundHand } from "../../grounds/hand";
import { css, onTheme, readGround, sameGround, solveInks, type GroundColours, type GroundInks } from "../../grounds/law";
import { useGrounds } from "../../grounds/useGrounds";
import {
    BASE_WIDTH,
    DEFAULT_PALETTE,
    MAX_NODES,
} from "../constants";
import { createConstellationField } from "./createConstellationField";
import { frameStep } from "../../../composables/motion/spring/exitClock";
import {
    canvas2DRenderer,
    pendingRenderer,
    type RendererStatus,
} from "../../../composables/glass/webgpu/rendererStatus";

const FROZEN_NOW = 0;

export interface ConstellationExpose {
    field: ConstellationField;
    isFrozen: Ref<boolean>;
    warpTo(a: { x: number; y: number } | number, b?: number): number;
    holdWellAt(x: number, y: number): boolean;
    releaseWell(): void;
    warpSettled(): boolean;
    pinNode(idx: number): void;
    /** Hold the field still where it is; it repaints a change of colour or size. */
    pause(): void;
    /** Run the field again from where it was held. */
    resume(): void;
    rendererStatus: Readonly<Ref<RendererStatus>>;
}

/**
 * A change of `count` or `seed` replaces the field. It fades out, is replaced, and fades in.
 * A new `link` or `opacityCeiling` eases to its value the same way. Each frame closes
 * 1 - exp(-dt / EASE_MS) of the gap to its target on the wall clock, so a held or paused
 * field still finishes the change. Under reduced motion the ease is kept and shortened:
 * each way settles in about 150 ms.
 */
const EASE_MS = 120;
const EASE_REDUCED_MS = 30;
/** How long a pause takes to ease the field to a stop, and a play to ease it back. */
const RATE_MS = 400;
const PRESENCE_EPSILON = 0.01;
const LINK_EPSILON = 0.5;

/** One frame's step toward a target, landing on it once within `epsilon`. */
function approach(from: number, to: number, share: number, epsilon: number): number {
    const next = from + (to - from) * share;
    return Math.abs(to - next) <= epsilon ? to : next;
}

export function useConstellation(
    props: ConstellationProps,
    hostRef: Ref<HTMLElement | null>,
    canvasRef: Ref<HTMLCanvasElement | null>,
): ConstellationExpose {
    // Every prop is read where it is used, so a change reaches the running field.
    const count = (): number => Math.min(props.count ?? 64, MAX_NODES);
    // A count given alone sets the spacing; otherwise a spacing sets the count.
    const counted = (): boolean =>
        props.count !== undefined && props.spacing === undefined && !props.nodes;
    const spacing = (): number =>
        counted() ? spacingOf(count(), field.w, field.h) : Math.max(4, props.spacing ?? SPACING);
    // How far a link reaches: `link`, in the field's own unit, or one and a half spacings.
    const reach = (): number => (props.link !== undefined ? props.link * field.k : LINK_SPACINGS * spacing());
    // With no `link`, a node whose neighbours stand farther off reaches them.
    const open = (): boolean => props.link === undefined;
    const degree = (): number => props.degree ?? 3;
    const ceiling = (): number => props.opacityCeiling ?? 1;
    const speed = 0.16;
    const warpOnClick = (): boolean => props.warpOnClick ?? false;
    const gravityWell = () => props.gravityWell || false;

    // A seeded field draws from a generator made from its seed, fresh at each seeding, so a
    // field replaced by a live change of count or seed is the one a load with those props shows.
    const seeded = (): (() => number) => {
        const seed = props.seed;
        if (seed === undefined) return Math.random;
        return mulberry32(typeof seed === "string" ? hashString(seed) : seed);
    };
    let rng = seeded();
    const newKey = (): number => (props.seed === undefined ? Math.random() * 2 ** 32 : seeded()() * 2 ** 32) | 0;
    let fieldKey = newKey();
    // With no seed, a place's size and turn come from the place alone, so a load looks like the last.
    const layKey = (): number => (props.nodes && props.seed === undefined ? 0 : fieldKey);

    const urlFreeze = (): boolean =>
        typeof window !== "undefined" &&
        /[?&](export|print|freeze)\b/.test(window.location.search);
    // `freeze` is declared with an `undefined` default, so an omitted prop stays
    // omitted (the capture URL decides) and an explicit `false` forces live.
    const isFrozen = computed(() =>
        props.freeze === undefined ? urlFreeze() : props.freeze === true,
    );
    const paused = ref(false);
    const { paused: allPaused } = useGrounds();
    const held = (): boolean => paused.value || allPaused.value;

    const behaviour = () =>
        createConstellationField(
            props.wander ?? false,
            gravityWell(),
            props.pinned ?? false,
            props.pinnedDrift ?? false,
            props.warpAutoRelease ?? false,
        );
    const state = behaviour();
    const { field } = state;
    let { wanderOverride, wellOverride } = state;
    const pointerReactive = (): boolean =>
        (props.pointerReactive !== false || !!props.backgroundInteractive) &&
        !isFrozen.value && !held();
    // The palette is read when the theme changes and when a hand arrives.
    let paletteDirty = true;
    const ground = useGroundHand(
        hostRef,
        pointerReactive,
        () => {
            if (!handle?.reducedMotion) handle?.wake();
        },
        () => (paletteDirty = true),
    );
    const toLocalRef = ref<
        ((point: { clientX: number; clientY: number }) => ConstellationPointer | null) | null
    >(null);
    const rendererStatus = shallowRef<RendererStatus>(pendingRenderer("canvas2d"));

    let handle: ReturnType<typeof useCanvas2D> | null = null;
    let cleanup = (): void => {};
    onUnmounted(() => cleanup());

    // The token read the first sized frame takes; a behaviour change re-layers it.
    let interaction: ReturnType<typeof readInteractionConfig> | null = null;
    function layerInteraction(): void {
        if (!interaction) return;
        field.warpCfg = interaction.warp;
        if (field.well) field.well.cfg = { ...interaction.well, ...wellOverride };
        if (field.wander) {
            field.wander.minIdle = wanderOverride.minIdle ?? interaction.wander.minIdle;
            field.wander.jitter = wanderOverride.jitter ?? interaction.wander.jitter;
        }
    }

    // The field's own clock (ms), which a pin's drift and the wander's waits run on. It
    // advances between two frames that both step, by at most one 30 Hz frame, so it stands
    // still while the field is held (a pause, a freeze, reduced motion), and a park or a long
    // frame moves it one 30 Hz frame at most: a leg or a wait runs on from where it stood.
    // `previousNow` is the last stepped frame's wall time, -1 once the field is held: the
    // first frame after a hold steps nothing.
    let fieldNow = -1;
    let previousNow = -1;

    // A new pin, or a new field under the pin, starts its drift afresh, as a load does: the
    // next stepped frame anchors it where the pin then stands, and it rests before its first
    // leg. The old pin's anchor and the leg it was running are never run on by the new one.
    const repin = (index: number): void => {
        field.pinnedIndex = index;
        if (field.pinnedDrift) {
            field.pinnedDrift.nextAt = -1;
            field.pinnedDrift.legStart = -1;
        }
    };

    // A behaviour prop changes the running field in place, on a change of its value: a parent
    // that re-renders with equal objects changes nothing. The nodes keep their places, a pin's
    // drift keeps its anchor and its leg unless the pin moves to another node, and a well that
    // leaves lets its pull ease off before it goes.
    let wellLeaving = false;
    const valueOf = (value: unknown): string => JSON.stringify(value ?? false);
    watch(
        [
            () => valueOf(props.wander),
            () => valueOf(props.gravityWell),
            () => valueOf(props.pinned),
            () => valueOf(props.pinnedDrift),
            () => valueOf(props.warpAutoRelease),
        ],
        ([, , pinned, drift], [, , wasPinned, wasDrift]) => {
            const next = behaviour();
            wanderOverride = next.wanderOverride;
            wellOverride = next.wellOverride;
            const live = field.pinnedDrift;
            const nextDrift = next.field.pinnedDrift;
            if (drift !== wasDrift) {
                // New numbers ride the drift that is running; only turning it on or off
                // replaces it.
                if (live && nextDrift) {
                    // A new leg length keeps the running leg where it stands: its start moves,
                    // on the field's clock, so the share of the leg run so far holds, and the
                    // rest runs at the new pace.
                    if (live.legStart >= 0 && live.durMs > 0 && nextDrift.durMs > 0) {
                        live.legStart =
                            fieldNow -
                            ((fieldNow - live.legStart) / live.durMs) * nextDrift.durMs;
                    }
                    live.wanderFrac = nextDrift.wanderFrac;
                    live.durMs = nextDrift.durMs;
                    live.minIdle = nextDrift.minIdle;
                    live.jitter = nextDrift.jitter;
                } else field.pinnedDrift = nextDrift;
            }
            // The node already pinned, named again, is not a new pin: its leg runs on.
            if (pinned !== wasPinned && next.field.pinnedIndex !== field.pinnedIndex)
                repin(next.field.pinnedIndex);
            field.warpAutoRelease = next.field.warpAutoRelease;
            field.wander = field.wander && next.field.wander ? field.wander : next.field.wander;
            if (next.field.well) {
                // A well turned back on while its pull eases away stays.
                field.well = field.well ?? next.field.well;
                field.well.cfg = next.field.well.cfg;
                wellLeaving = false;
            } else if (field.well) {
                field.well.target = 0;
                wellLeaving = true;
            }
            layerInteraction();
            handle?.wake();
        },
    );

    // A frozen field paints one still frame and parks; thawed, it runs on unless paused.
    watch(isFrozen, (frozen) => {
        if (frozen) {
            previousNow = -1;
            handle?.wake();
        } else if (!held()) handle?.resume("manual");
    });
    const setHeld = (now: boolean): void => {
        // A pause eases the field's clock to rest over held frames, and a play eases it back.
        if (now) handle?.suspend("manual");
        else if (!isFrozen.value) handle?.resume("manual");
    };
    watch(allPaused, () => {
        if (!paused.value) setHeld(allPaused.value);
    });

    // A change of count or seed replaces the field, through a fade; a new link or
    // opacity ceiling eases to its value. The drawn values trail the props until each lands.
    let presence = 1;
    let presenceTarget = 1;
    let replaceQueued = false;
    let linkDrawn = 0;
    let ceilingDrawn = ceiling();
    let lastEaseMs = -1;
    // The clock's rate, 0 to 1 over RATE_MS, and whether a node or a link is still fading.
    let rate = 1;
    let fading = false;
    // A pull, a focal mark, a pin's drift and a mark a site paints keep the display's rate.
    const busy = (): boolean =>
        !held() &&
        !isFrozen.value &&
        !handle?.reducedMotion &&
        !!(field.well?.target || field.warp.targetIdx >= 0 || field.pinnedDrift || props.drawOverlay);
    const settling = (): boolean =>
        busy() ||
        replaceQueued ||
        fading ||
        layQueued ||
        rate !== (held() ? 0 : 1) ||
        presence !== presenceTarget ||
        (linkDrawn !== reach() && field.w > 0) ||
        ceilingDrawn !== ceiling();
    // A new spacing, new places or a new shape for them: what stays holds, the rest fades.
    let layQueued = false;
    let clearQueued = false;
    watch([() => props.spacing, () => props.nodes, () => props.aspect, () => props.fit, degree], () => {
        layQueued = true;
        handle?.wake();
    });
    watch([() => (counted() ? count() : 0), () => props.seed], () => {
        replaceQueued = true;
        presenceTarget = 0;
        handle?.wake();
    });
    watch([() => props.link, ceiling], () => handle?.wake());

    onMounted(() => {
        const canvas = canvasRef.value;
        if (!canvas) return;

        const host = hostRef.value ?? canvas;
        let palette: ConstellationPalette = { ...DEFAULT_PALETTE };
        let colours: { node: ReturnType<typeof readGround>; line: GroundColours } | null = null;
        let inks: { node: GroundInks; line: GroundInks } | null = null;
        let dot = 4;
        let freezeParkQueued = false;
        let holdTimer: ReturnType<typeof setTimeout> | undefined;

        const reducedMotionNow = (): boolean =>
            handle?.reducedMotion ?? readReducedMotion();
        const toLocal = (point: {
            clientX: number;
            clientY: number;
        }): ConstellationPointer | null => {
            const rect = canvas.getBoundingClientRect();
            if (!rect.width || !rect.height) return null;
            const x = (point.clientX - rect.left) / rect.width;
            const y = (point.clientY - rect.top) / rect.height;
            return x < 0 || y < 0 || x > 1 || y > 1
                ? null
                : { x: x * field.w, y: y * field.h };
        };
        toLocalRef.value = toLocal;

        const releaseWell = (): void => {
            if (holdTimer !== undefined) clearTimeout(holdTimer);
            holdTimer = undefined;
            if (field.well) field.well.target = 0;
            handle?.wake();
        };

        const target = hostRef.value ?? canvas;
        const listeners: Array<[
            string,
            EventListener,
        ]> = [];
        const listen = (type: string, listener: EventListener): void => {
            target.addEventListener(type, listener);
            listeners.push([type, listener]);
        };

        // Listeners attach once and read the live props, so a change of `freeze`,
        // `warpOnClick` or `gravityWell` needs no remount.
        const still = (): boolean => isFrozen.value || held();
        {
            listen("pointermove", ((event: PointerEvent) => {
                if (!field.well?.target) return;
                const local = toLocal(event);
                if (!local) return;
                field.well.x = local.x;
                field.well.y = local.y;
            }) as EventListener);
            listen("pointerleave", releaseWell as EventListener);
            listen("pointerdown", ((event: PointerEvent) => {
                if (props.backgroundInteractive || reducedMotionNow() || still()) return;
                const local = toLocal(event);
                if (!local) return;
                if (warpOnClick()) warpFieldTo(field, local.x, local.y);
                if (props.gravityWell && field.well) {
                    field.well.x = local.x;
                    field.well.y = local.y;
                    holdTimer = setTimeout(() => {
                        if (field.well) field.well.target = 1;
                        handle?.wake();
                    }, field.well.cfg.holdMs);
                }
                handle?.wake();
            }) as EventListener);
            listen("pointerup", releaseWell as EventListener);
            listen("pointercancel", releaseWell as EventListener);

            {
                listen("keydown", ((event: KeyboardEvent) => {
                    if (
                        event.repeat ||
                        (event.key !== "Enter" && event.key !== " ") ||
                        !(warpOnClick() || props.gravityWell) ||
                        reducedMotionNow() ||
                        still()
                    )
                        return;
                    event.preventDefault();
                    const x = field.w / 2;
                    const y = field.h / 2;
                    if (warpOnClick()) warpFieldTo(field, x, y);
                    if (props.gravityWell && field.well) {
                        field.well.x = x;
                        field.well.y = y;
                        field.well.target = 1;
                    }
                    handle?.wake();
                }) as EventListener);
                listen("keyup", ((event: KeyboardEvent) => {
                    if (!(warpOnClick() || props.gravityWell)) return;
                    if (event.key === "Enter" || event.key === " ") releaseWell();
                }) as EventListener);
            }
        }

        const stopTheme = onTheme(() => {
            paletteDirty = true;
            if (isFrozen.value && !held()) handle?.resume("manual");
            else handle?.wake();
        });

        // The words the page keeps clear. A scroll moves them over a field that stays put.
        const stopClear = onWords(() => {
            clearQueued = true;
            handle?.wake();
        });

        const laid = createLaidField(field, layKey, () => dot);
        // Put the field's places on the ground. `sweep` finds them across the page.
        const lay = (now: number, sweep: boolean, cut: boolean): void => {
            layQueued = false;
            linkDrawn = reach();
            if (counted()) {
                if (!field.nodes.length) {
                    field.nodes = layField(rng, count(), field.w, field.h, speed);
                    field.nodes.forEach((n) => (n.r = (dot * DEPTH_SIZE[depthOf(n.z!)]) / 2));
                }
                return laid.relink(linkDrawn, degree(), open(), cut);
            }
            laid.relink(linkDrawn, degree(), open(), cut);
            const s = spacing();
            const places = props.nodes
                ? keptPlaces(props.nodes, s, field.w, field.h, props.aspect, props.fit)
                : cornerFill(fieldKey, s, field.w, field.h);
            const way = sweep ? (getComputedStyle(host).direction === "rtl" ? "rtl" : "ltr") : undefined;
            laid.lay(places, s, { now, sweep: way, cut });
        };

        handle = useCanvas2D({
            canvas: canvasRef,
            respectReducedMotion: true,
            // Two seconds after the last touch of the page it draws 30 times a second.
            idleHz: 30,
            setup: () => ({
                settling,
                render(ctx, now) {
                    const dpr = Math.min(window.devicePixelRatio || 1, 2);
                    const w = canvas.width ? canvas.width / dpr : BASE_WIDTH;
                    const h = canvas.height ? canvas.height / dpr : 720;
                    const k = w / BASE_WIDTH;
                    field.canvas = canvas;
                    field.dpr = dpr;
                    if (paletteDirty) {
                        paletteDirty = false;
                        palette = readPalette(canvas);
                        const next = {
                            node: readGround(host, "--constellation-node"),
                            line: readGround(host, "--constellation-line"),
                        };
                        if (!sameGround(colours?.node, next.node) || !sameGround(colours?.line, next.line)) inks = null;
                        colours = next;
                        const style = getComputedStyle(canvas);
                        const read = (name: string): number =>
                            Number.parseFloat(style.getPropertyValue(name));
                        dot = read("--constellation-node-size") || 4;
                        field.kFloor = Number.isFinite(read("--constellation-k-floor"))
                            ? read("--constellation-k-floor")
                            : undefined;
                    }
                    const clocked = performance.now();
                    const cut = isFrozen.value || reducedMotionNow();
                    if (field.w !== w || field.h !== h) {
                        const first = !(field.w > 0);
                        const [previousWidth, previousHeight] = [field.w, field.h];
                        field.w = w;
                        field.h = h;
                        field.k = k;
                        if (first) {
                            field.warp.x = w / 2;
                            field.warp.y = h / 2;
                            // Under reduced motion the field arrives as one fade.
                            if (reducedMotionNow() && !isFrozen.value) presence = 0;
                        } else if (counted()) refitField(field, previousWidth, previousHeight);
                        lay(clocked, first && !cut, cut);
                        clearQueued = true;
                        if (!interaction) {
                            interaction = readInteractionConfig(canvas);
                            layerInteraction();
                        }
                    } else if (layQueued) lay(clocked, false, cut);
                    if (clearQueued) {
                        clearQueued = false;
                        laid.clear(clearBoxes(canvas.getBoundingClientRect()), isFrozen.value);
                    }

                    const wallMs = clocked;
                    const stepMs = lastEaseMs < 0 ? 0 : frameStep(wallMs, lastEaseMs);
                    const rateTo = held() ? 0 : 1;
                    if (cut) rate = rateTo;
                    else if (rate !== rateTo)
                        rate = Math.max(0, Math.min(1, rate + Math.sign(rateTo - rate) * (stepMs / RATE_MS)));
                    const staticFrame = cut || rate === 0;
                    // A held field resumes from where it was: the first frame after a
                    // pause or a freeze steps nothing.
                    const deltaMs = previousNow < 0 || staticFrame ? 0 : now - previousNow;
                    const pace = rate * rate * (3 - 2 * rate);
                    const dt = (deltaMs / 1000) * pace;
                    if (!staticFrame)
                        fieldNow =
                            fieldNow < 0
                                ? now
                                : fieldNow +
                                  (previousNow < 0 ? 0 : frameStep(now, previousNow) * pace);
                    previousNow = staticFrame ? -1 : now;

                    // The fade that carries a new count or seed in, and the ease of a
                    // new link or opacity ceiling. They run on the wall clock, so a still
                    // field finishes them over held frames.
                    const share =
                        1 -
                        Math.exp(-stepMs / (reducedMotionNow() ? EASE_REDUCED_MS : EASE_MS));
                    presence = approach(presence, presenceTarget, share, PRESENCE_EPSILON);
                    const reachWas = linkDrawn;
                    linkDrawn = approach(linkDrawn, reach(), share, LINK_EPSILON);
                    if (linkDrawn !== reachWas) laid.relink(linkDrawn, degree(), open(), cut);
                    const ceilingWas = ceilingDrawn;
                    ceilingDrawn = approach(ceilingDrawn, ceiling(), share, PRESENCE_EPSILON);
                    if (ceilingDrawn !== ceilingWas) inks = null;
                    const dim = (): number =>
                        Math.max(0, Math.min(1, ceilingDrawn * Math.min(1, palette.alpha)));
                    if (replaceQueued && presence <= PRESENCE_EPSILON) {
                        replaceQueued = false;
                        rng = seeded();
                        fieldKey = newKey();
                        field.nodes = [];
                        lay(clocked, false, true);
                        field.focalIndex = -1;
                        field.warp.targetIdx = -1;
                        field.warp.x = w / 2;
                        field.warp.y = h / 2;
                        field.warp.vx = 0;
                        field.warp.vy = 0;
                        // The index is kept: a field smaller than its pin pins no node, as a
                        // load does, and pins it again once the count grows past it.
                        repin(field.pinnedIndex);
                        presence = 0;
                        presenceTarget = 1;
                    }
                    fading = laid.step(wallMs, stepMs);
                    lastEaseMs = settling() ? wallMs : -1;

                    if (wellLeaving && field.well && field.well.strength <= PRESENCE_EPSILON) {
                        field.well = undefined;
                        wellLeaving = false;
                    }

                    if (staticFrame && field.well) {
                        field.well.strength = 0;
                        field.well.target = 0;
                        field.well.x = -1;
                        field.well.y = -1;
                    }

                    setHand(field, ground.step(now, deltaMs, staticFrame), spacing());
                    if (!staticFrame && dt > 0)
                        stepField(field, k, speed, undefined, dt, fieldNow, rng);

                    inks ??= {
                        node: solveInks(colours!.node, dim()),
                        line: solveInks(colours!.line, dim()),
                    };
                    ctx.clearRect(0, 0, w, h);
                    laid.paint(ctx, {
                        inks: inks.node,
                        lineInks: inks.line,
                        node: colours!.node,
                        line: css(colours!.line.ink),
                        accent: palette.accent,
                        accentIndex: props.accentEdges
                            ? field.pinnedIndex >= 0
                                ? field.pinnedIndex
                                : field.focalIndex
                            : -1,
                        accentAlpha: palette.edgeAccentAlpha * dim(),
                        spacing: spacing(),
                        presence,
                    });

                    if (props.drawOverlay) {
                        ctx.save();
                        try {
                            props.drawOverlay(
                                ctx,
                                field,
                                staticFrame ? FROZEN_NOW : now,
                            );
                        } finally {
                            ctx.restore();
                        }
                    }

                    if ((isFrozen.value || held()) && handle && !freezeParkQueued) {
                        freezeParkQueued = true;
                        queueMicrotask(() => {
                            freezeParkQueued = false;
                            handle?.suspend("manual");
                        });
                    }
                },
            }),
        });
        rendererStatus.value = canvas2DRenderer();

        cleanup = () => {
            if (holdTimer !== undefined) clearTimeout(holdTimer);
            stopTheme();
            stopClear();
            for (const [type, listener] of listeners)
                target.removeEventListener(type, listener);
            handle?.dispose();
            handle = null;
        };
    });

    return {
        field,
        isFrozen,
        warpTo(a: { x: number; y: number } | number, b?: number): number {
            if (isFrozen.value) return -1;
            const point =
                typeof a === "number" && typeof b === "number"
                    ? toLocalRef.value?.({ clientX: a, clientY: b })
                    : (a as { x: number; y: number });
            if (!point) return -1;
            const index = warpFieldTo(field, point.x, point.y);
            handle?.wake();
            return index;
        },
        holdWellAt(x: number, y: number): boolean {
            if (!field.well || isFrozen.value) return false;
            field.well.x = x;
            field.well.y = y;
            field.well.target = 1;
            handle?.wake();
            return true;
        },
        releaseWell(): void {
            if (!field.well) return;
            field.well.target = 0;
            handle?.wake();
        },
        warpSettled: () => fieldWarpSettled(field),
        pinNode(idx: number): void {
            // The node already pinned, named again, is not a new pin: its leg runs on.
            if (idx !== field.pinnedIndex) repin(idx);
            handle?.wake();
        },
        pause(): void {
            if (paused.value) return;
            paused.value = true;
            if (!allPaused.value) setHeld(true);
        },
        resume(): void {
            if (!paused.value) return;
            paused.value = false;
            if (!allPaused.value) setHeld(false);
        },
        rendererStatus: readonly(rendererStatus),
    };
}
