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
import { usePointerVelocityField } from "../../../composables/motion/pointer/usePointerVelocityField";
import { readReducedMotion } from "../../../composables/motion/core/useReducedMotion";
import {
    constellationWellMapping,
    snapshotField,
} from "../../../composables/motion/pointer/pointerFieldMappings";
import {
    appendPointerWeb,
    buildEdges,
    refitField,
    seedField,
    stepField,
    type ConstellationField,
    type ConstellationPalette,
    type ConstellationPointer,
    type ConstellationProps,
    type ConstellationRipple,
} from "../constellationField";
import {
    fireBurst,
    readInteractionConfig,
    warpSettled as fieldWarpSettled,
    warpTo as warpFieldTo,
} from "../constellationInteraction";
import {
    drawEdges,
    drawNodes,
    drawPointer,
    drawRipples,
    readPalette,
} from "../constellationRender";
import {
    BASE_WIDTH,
    DEFAULT_PALETTE,
    DEFAULT_PARALLAX,
    E_MAX,
    MAX_NODES,
} from "../constants";
import { createConstellationField } from "./createConstellationField";
import { frameStep } from "../../../composables/motion/spring/exitClock";
import {
    canvas2DRenderer,
    pendingRenderer,
    type RendererStatus,
} from "../../../composables/glass/webgpu/rendererStatus";

export interface ConstellationRoutePointerRead {
    x: number;
    y: number;
    active: boolean;
}

export interface UseConstellationOptions {
    /** Optional route-owned pointer feed for a non-interactive background field. */
    routePointer?: () => ConstellationRoutePointerRead | null;
}

const ROUTE_WELL_OVERRIDE = {
    gain: 5200,
    reach: 480,
    maxSpeed: 1.6,
    soften: 24,
    ramp: 4,
} as const;
const ROUTE_WELL_STRENGTH = 0.5;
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
    options: UseConstellationOptions = {},
): ConstellationExpose {
    const routePointer = options.routePointer;
    // Every prop is read where it is used, so a change reaches the running field.
    const count = (): number => Math.min(props.count ?? 64, MAX_NODES);
    const link = (): number => props.link ?? 132;
    const ceiling = (): number => props.opacityCeiling ?? 1;
    // `speed`/`parallax` retired as public props (zero setters) → the opinionated
    // defaults resolve here (parallax off; the flat-lattice drift at 0.16).
    const speed = 0.16;
    const parallax = DEFAULT_PARALLAX;
    const warpOnClick = (): boolean => props.warpOnClick ?? false;
    const gravityWell = () =>
        props.gravityWell || (routePointer ? { ...ROUTE_WELL_OVERRIDE } : false);

    // A seeded field draws from a generator made from its seed, fresh at each seeding, so a
    // field replaced by a live change of count or seed is the one a load with those props shows.
    const seeded = (): (() => number) => {
        const seed = props.seed;
        if (seed === undefined) return Math.random;
        return mulberry32(typeof seed === "string" ? hashString(seed) : seed);
    };
    let rng = seeded();

    const urlFreeze = (): boolean =>
        typeof window !== "undefined" &&
        /[?&](export|print|freeze)\b/.test(window.location.search);
    // `freeze` is declared with an `undefined` default, so an omitted prop stays
    // omitted (the capture URL decides) and an explicit `false` forces live.
    const isFrozen = computed(() =>
        props.freeze === undefined ? urlFreeze() : props.freeze === true,
    );
    const paused = ref(false);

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
    const pointer: ConstellationPointer = { x: -1, y: -1 };
    const ripples: ConstellationRipple[] = [];
    const toLocalRef = ref<
        ((point: { clientX: number; clientY: number }) => ConstellationPointer | null) | null
    >(null);
    const pointerField = usePointerVelocityField(
        routePointer
            ? {
                  respectReducedMotion: true,
                  halfLifeMs: 600,
                  mass: 1.3,
                  damping: 0.9,
                  attractorResponse: 0.5,
              }
            : { respectReducedMotion: true },
    );
    const rendererStatus = shallowRef<RendererStatus>(pendingRenderer("canvas2d"));

    let handle: ReturnType<typeof useCanvas2D> | null = null;
    let cleanup = (): void => pointerField.dispose();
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
        } else if (!paused.value) handle?.resume("manual");
    });

    // A change of count or seed replaces the field, through a fade; a new link or
    // opacity ceiling eases to its value. The drawn values trail the props until each lands.
    let presence = 1;
    let presenceTarget = 1;
    let replaceQueued = false;
    let linkDrawn = link();
    let ceilingDrawn = ceiling();
    let lastEaseMs = -1;
    const settling = (): boolean =>
        replaceQueued ||
        presence !== presenceTarget ||
        linkDrawn !== link() ||
        ceilingDrawn !== ceiling();
    watch([count, () => props.seed], () => {
        replaceQueued = true;
        presenceTarget = 0;
        handle?.wake();
    });
    watch([link, ceiling], () => handle?.wake());

    onMounted(() => {
        const canvas = canvasRef.value;
        if (!canvas) return;

        let palette: ConstellationPalette = { ...DEFAULT_PALETTE };
        let paletteDirty = true;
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
        const still = (): boolean => isFrozen.value || paused.value;
        if (!routePointer) {
            listen("pointerenter", (() => {
                if (still()) return;
                pointerField.onPointerEnter();
                handle?.wake();
            }) as EventListener);
            listen("pointermove", ((event: PointerEvent) => {
                if (reducedMotionNow() || still()) return;
                pointerField.onPointerMove(event);
                const local = toLocal(event);
                if (props.pointerReactive !== false && local) {
                    pointer.x = local.x;
                    pointer.y = local.y;
                } else {
                    pointer.x = -1;
                    pointer.y = -1;
                }
                if (field.well?.target && local) {
                    field.well.x = local.x;
                    field.well.y = local.y;
                }
                handle?.wake();
            }) as EventListener);
            listen("pointerleave", (() => {
                pointerField.onPointerLeave();
                pointer.x = -1;
                pointer.y = -1;
                releaseWell();
            }) as EventListener);
            listen("pointerdown", ((event: PointerEvent) => {
                if (reducedMotionNow() || still()) return;
                const local = toLocal(event);
                if (!local) return;
                if (props.pointerReactive !== false)
                    ripples.push({ ...local, start: -1 });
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

        const paletteObserver =
            typeof MutationObserver === "undefined"
                ? null
                : new MutationObserver(() => {
                      paletteDirty = true;
                      if (isFrozen.value && !paused.value) handle?.resume("manual");
                      else handle?.wake();
                  });
        paletteObserver?.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["class"],
        });

        handle = useCanvas2D({
            canvas: canvasRef,
            respectReducedMotion: true,
            setup: () => ({
                settling,
                render(ctx, now) {
                    const dpr = Math.min(window.devicePixelRatio || 1, 2);
                    const w = canvas.width ? canvas.width / dpr : BASE_WIDTH;
                    const h = canvas.height ? canvas.height / dpr : 720;
                    const k = w / BASE_WIDTH;
                    field.canvas = canvas;
                    field.dpr = dpr;
                    const kFloor = Number.parseFloat(
                        getComputedStyle(canvas).getPropertyValue(
                            "--constellation-k-floor",
                        ),
                    );
                    field.kFloor = Number.isFinite(kFloor) ? kFloor : undefined;

                    if (field.w !== w || field.h !== h) {
                        const previousWidth = field.w;
                        const previousHeight = field.h;
                        field.w = w;
                        field.h = h;
                        field.k = k;
                        if (field.nodes.length) {
                            refitField(field, previousWidth, previousHeight);
                        } else {
                            field.nodes = seedField(rng, count(), w, h, speed);
                            field.warp.x = w / 2;
                            field.warp.y = h / 2;
                        }
                        if (!interaction) {
                            interaction = readInteractionConfig(canvas);
                            layerInteraction();
                        }
                    }
                    field.k = k;
                    if (paletteDirty) {
                        palette = readPalette(canvas);
                        paletteDirty = false;
                    }

                    const staticFrame =
                        isFrozen.value || paused.value || reducedMotionNow();
                    // A held field resumes from where it was: the first frame after a
                    // pause or a freeze steps nothing.
                    const deltaMs = previousNow < 0 || staticFrame ? 0 : now - previousNow;
                    const dt = deltaMs / 1000;
                    if (!staticFrame)
                        fieldNow =
                            fieldNow < 0
                                ? now
                                : fieldNow +
                                  (previousNow < 0 ? 0 : frameStep(now, previousNow));
                    previousNow = staticFrame ? -1 : now;

                    // The fade that carries a new count or seed in, and the ease of a
                    // new link or opacity ceiling. They run on the wall clock, so a still
                    // field finishes them over held frames.
                    const wallMs = performance.now();
                    const stepMs = lastEaseMs < 0 ? 0 : frameStep(wallMs, lastEaseMs);
                    const share =
                        1 -
                        Math.exp(-stepMs / (reducedMotionNow() ? EASE_REDUCED_MS : EASE_MS));
                    presence = approach(presence, presenceTarget, share, PRESENCE_EPSILON);
                    linkDrawn = approach(linkDrawn, link(), share, LINK_EPSILON);
                    ceilingDrawn = approach(ceilingDrawn, ceiling(), share, PRESENCE_EPSILON);
                    if (replaceQueued && presence <= PRESENCE_EPSILON) {
                        replaceQueued = false;
                        rng = seeded();
                        field.nodes = seedField(rng, count(), w, h, speed);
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

                    if (routePointer && !staticFrame) {
                        const route = routePointer();
                        let inside = false;
                        if (route?.active) {
                            const rect = canvas.getBoundingClientRect();
                            if (rect.width && rect.height) {
                                const x =
                                    (route.x * window.innerWidth - rect.left) /
                                    rect.width;
                                const y =
                                    (route.y * window.innerHeight - rect.top) /
                                    rect.height;
                                inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
                                if (inside) pointerField.setPointer(x, y);
                            }
                        }
                        pointerField.setActive(inside);
                    }

                    pointerField.tick(staticFrame ? 0 : deltaMs);
                    if (routePointer && field.well && !staticFrame) {
                        const mapped = constellationWellMapping(
                            snapshotField(pointerField),
                        );
                        field.well.x = mapped.x * w;
                        field.well.y = mapped.y * h;
                        field.well.target =
                            mapped.engagement * ROUTE_WELL_STRENGTH;
                    }

                    const pointerReactive = props.pointerReactive !== false;
                    const livePointer = pointerReactive ? pointer : null;
                    let velocity: ConstellationPointer | null = null;
                    if (livePointer && !staticFrame) {
                        const value = pointerField.velocity.value;
                        velocity = { x: (value.x * w) / 60, y: (value.y * h) / 60 };
                        if (pointer.x >= 0)
                            fireBurst(field, pointer, pointerField.burst.value, ripples);
                    }
                    if (!staticFrame)
                        stepField(
                            field,
                            k,
                            speed,
                            livePointer,
                            dt,
                            fieldNow,
                            rng,
                            velocity,
                        );

                    const accentIndex = props.accentEdges
                        ? field.pinnedIndex >= 0
                            ? field.pinnedIndex
                            : field.focalIndex
                        : -1;
                    const edges = buildEdges(field, linkDrawn, accentIndex, E_MAX);
                    if (pointerReactive && !staticFrame)
                        appendPointerWeb(edges, field, linkDrawn, pointer, E_MAX);

                    const opacity = ceilingDrawn * presence;
                    ctx.clearRect(0, 0, w, h);
                    drawEdges(ctx, field, edges, palette, opacity);
                    drawNodes(
                        ctx,
                        field,
                        palette,
                        opacity,
                        livePointer,
                        staticFrame ? 0 : parallax,
                    );
                    if (pointerReactive && !staticFrame) {
                        drawPointer(ctx, field, pointer, palette, opacity);
                        drawRipples(ctx, field, now, ripples, palette, opacity);
                    }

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

                    if ((isFrozen.value || paused.value) && handle && !freezeParkQueued) {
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
            paletteObserver?.disconnect();
            for (const [type, listener] of listeners)
                target.removeEventListener(type, listener);
            pointerField.dispose();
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
            // The loop can park with no held frame drawn, so the hold is marked here.
            previousNow = -1;
            handle?.suspend("manual");
        },
        resume(): void {
            if (!paused.value) return;
            paused.value = false;
            if (!isFrozen.value) handle?.resume("manual");
        },
        rendererStatus: readonly(rendererStatus),
    };
}
