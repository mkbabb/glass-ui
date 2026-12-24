// useDragMorph — the pull/drag-to-morph-squish primitive.
//
// The headline iOS-27 move: you can GRAB the live chrome and PULL it. A draggable
// indicator stops being a click-target that glides on selection and becomes a
// PHYSICAL lozenge — it follows the finger ~1:1, STRETCHES along the travel axis by
// drag VELOCITY (a volume-preserving gel-squish, capped LOW so it swells, never
// taffy-pulls), and on release FLINGS velocity-continuously to the NEAREST slot,
// landing on its rest without passing it. The motion is grab → follow → squish →
// fling-snap.
//
// THE LOAD-BEARING REUSE (no second engine). glass-ui peer-depends on
// `@mkbabb/keyframes.js`, whose `Draggable` class ships UNCONSUMED: it owns
// the complete pointer-capture follow (a `SpringProgress.target` write per
// `pointermove`), a velocity-windowed sample buffer (robust to a jittery last
// frame), and on release a fling that re-seats the spring from `(value,
// releaseVelocity)` — the C¹-continuous interruptible fling. This composable WIRES
// that substrate; it owns NO hand-rolled pointer-velocity sampler and NO parallel
// rAF spring integrator (the D1/D2 fence).
//
// THE NATIVE SNAP (kf 5.1.0 `DragOptions.snap`). The kf `Draggable` carries a `snap`
// option: on release it projects the frictional resting point (`decayRest`, internal)
// and re-seats the spring toward the NEAREST declared target rather than decelerating
// freely. glass-ui hands it `snap: snapTargets.map(t => t.center)` at construction
// (re-read on every `reattach`, so a resize / option change / orientation flip
// re-resolves the centers), so the PHYSICS-side snap lives ENTIRELY in the engine —
// glass-ui owns NO `decayRest` + nearest-center + `spring.target` re-roll (it edits
// ZERO kf tree; it wires the published surface). The composable keeps ONLY the
// COMMIT-side resolution (`nearestTarget`/`nearestValue`): it maps the settled spring
// center back to the consumer's domain value V for the single `onSnap` commit (the
// value domain the engine has no knowledge of).
//
// The squish rides the SHARED `useLiquidFlex` `"tanh"` velocity register (the
// metaball/morph-showcase law), capped by the `maxStretch` getter (≤1.08, the
// anti-taffy-pull bar). The spring is the coordinated-travel `dock`
// row, read from the table, never a new clock.
//
// THE VALUE DOMAIN IS THE SURFACE'S CENTRE. The spring and the snap centres share one
// space: where the surface's centre is, in client coordinates. A press seats the spring
// on the surface's own centre, not on the pointer, and the pointer's coordinate maps
// through the grab's offset, so a press moves nothing and a release lands the surface
// exactly on a snap centre. The snap centres are re-read at each press (kf reads `snap`
// at construction, and client space moves with any re-flow).
//
// COMPOSITOR-ONLY. The follow maps the spring's live position onto a
// `transform: translate` on the morph axis — NEVER `inline-size`/`left`/`top`/
// `width`; this primitive's transform is compositor-safe by construction. The
// gesture is `transform` over the EXISTING settled footprint; the glass plate is
// untouched (the lozenge deforms, the warm-cream identity does not).
//
// ONE REGISTRY. The primitive owns NO model. On settle the nearest-snap fires a
// consumer-wired `onSnap(value)` callback (guarded single-commit) the consumer
// writes to ITS `v-model` — the single source of truth (the one-registry
// discipline; no shadow state).
//
// PRM-SAFE BY CONSTRUCTION. Under `prefers-reduced-motion: reduce` the gesture STILL
// FUNCTIONS (the drag follows, the snap commits) but the SQUISH is OFF (no `--stretch`
// write — the `useTabIndicator` PRM early-return precedent) and the release is an
// INSTANT nearest-snap (the `SpringProgress.respectReducedMotion` policy snaps to
// target with zero in-between frames). The physics is off; the gesture works.

import { Draggable, SpringProgress } from "@mkbabb/keyframes.js";
import { LANDING_DAMPING, landingVelocity } from "../spring/landing";
import {
    computed,
    onScopeDispose,
    readonly,
    ref,
    type Ref,
} from "vue";
import { useLiquidFlex } from "../spring/useLiquidFlex";
import { useElementMorph } from "./useElementMorph";
import { springPreset } from "../spring/springPresets";

/** The morph axis — `"x"` tracks the inline (horizontal) travel, `"y"` the block. */
export type DragMorphAxis = "x" | "y";

/**
 * One snap target on the drag axis. `value` is the consumer's domain value (the
 * tab/layer id) committed via `onSnap`; `center` is the target's center coordinate
 * in the SAME px space the drag tracks (the element's offset-axis center).
 */
export interface DragMorphSnapTarget<V = string> {
    value: V;
    center: number;
}

export interface UseDragMorphParams<V = string> {
    /** The element that captures the pointer gesture. */
    handle: Ref<HTMLElement | null>;
    /** The surface that follows the gesture. Defaults to `handle`. */
    surface?: Ref<HTMLElement | null>;
    /** The morph axis (`"x"` horizontal · `"y"` vertical). May be a getter. */
    axis: DragMorphAxis | (() => DragMorphAxis);
    /**
     * The ordered snap targets, resolved off the consumer's geometry (the
     * center-anchored button/layer centers). May be a getter so a re-measure
     * (a resize, an option change) re-resolves them without reconstruction.
     */
    snapTargets: readonly DragMorphSnapTarget<V>[] | (() => readonly DragMorphSnapTarget<V>[]);
    /**
     * The live cap getter for the squish (≤1.08). Defaults to the shared 1.08
     * fence; a getter can re-read a cascade override.
     */
    maxStretch?: () => number;
    /**
     * Fired ONCE on settle at the nearest snap with the committed value. The
     * consumer writes its `v-model` here — the single source of truth.
     */
    onSnap: (value: V) => void;
    /** Honor `prefers-reduced-motion: reduce` (squish off, instant snap). Default true. */
    respectReducedMotion?: boolean;
}

export interface UseDragMorphReturn {
    /** True while a pointer gesture is in progress (down, not yet settled). */
    dragging: Readonly<Ref<boolean>>;
    /** The live drag position on the morph axis (px), for diagnostics/tests. */
    position: Readonly<Ref<number>>;
    /** The live squish scalar (≥1, capped at the live cap). 1 at rest / under PRM. */
    stretch: Readonly<Ref<number>>;
    /**
     * Re-resolve the snap centers + axis (kf reads `snap` at construction, so a
     * geometry change — a resize, an option change, an orientation flip — calls
     * this to rebuild the `Draggable` over the SAME reused spring). Idempotent;
     * a no-op while a gesture is in flight (the rebuild waits for settle).
     */
    refresh: () => void;
    /** Tear down — detach the `Draggable`, dispose the spring + watchers. */
    detach: () => void;
}

function prefersReducedMotion(): boolean {
    return (
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
}

/**
 * The abstract pull/drag-to-morph-squish gesture. Composes kf `Draggable`
 * (pointer-capture follow + velocity + snap-aware fling) + `SpringProgress` (the
 * physics core) + `useLiquidFlex` (`"tanh"` velocity-squish) into ONE gesture with
 * a consumer-wired single-commit `onSnap`. See the module header for the REUSE +
 * compositor-only + PRM rationale.
 *
 * @example
 * ```ts
 * const { dragging, stretch, detach } = useDragMorph({
 *   handle: indicatorRef,
 *   axis: () => (isVertical.value ? "y" : "x"),
 *   snapTargets: () => buttonRefs.value.map((b, i) => ({
 *     value: options.value[i].value,
 *     center: b.offsetLeft + b.offsetWidth / 2,
 *   })),
 *   maxStretch: () => readCap(),
 *   onSnap: (v) => { model.value = v },
 * })
 * ```
 */
export function useDragMorph<V = string>(
    params: UseDragMorphParams<V>,
): UseDragMorphReturn {
    const axisOf = (): DragMorphAxis =>
        typeof params.axis === "function" ? params.axis() : params.axis;
    const targetsOf = (): readonly DragMorphSnapTarget<V>[] =>
        typeof params.snapTargets === "function"
            ? params.snapTargets()
            : params.snapTargets;
    const respectPRM = params.respectReducedMotion !== false;
    const morph = useElementMorph(params.surface ?? params.handle, {
        source: "self",
        destination: "self",
        channels: { opacity: false },
        respectReducedMotion: false,
    });

    const dragging = ref(false);
    const position = ref(0);

    // The spring physics core uses the coordinated-travel `dock` row, read from
    // the table, never a new clock. `respectReducedMotion` snaps to
    // target with zero in-between frames under PRM (the instant-snap half).
    const { response } = springPreset("dock");
    // The gesture spring is LAZY — created on the first `reattach` that finds a real
    // element (the dock `ensureSpring` precedent). A `useDragMorph` host that never
    // mounts a draggable element (a `DockLayerGroup` with `draggable:false`/
    // `showSwitcher:false`) mints ZERO SpringProgress, so the gesture spring never counts
    // against the one-morph-engine-per-dock rule.
    // `ensureSpring` also arms the per-frame mirror (`subscribe`) + the rAF lifecycle
    // (`play`) — both deferred to first gesture-arm, NOT setup.
    let spring: SpringProgress | null = null;
    let unsubscribe: (() => void) | null = null;
    // From the press until the surface is seated the spring draws the surface, `held` px
    // off its base on the morph axis; `seat` runs each frame after the release.
    let following = false;
    let held = 0;
    let seatFrame = 0;
    // How long a base the commit has not moved yet holds the surface where it rests.
    const ANSWER_MS = 400;
    let answerBy = 0;
    let answered = false;

    function place(v: number): void {
        held = v - dragOrigin.value;
        if (axisOf() === "y") morph.offset(0, held);
        else morph.offset(held, 0);
    }

    // Fire the single commit once the released spring has settled, ONLY after a real
    // gesture (not the settled-on-mount emit). Called per frame and at the release: a
    // release already on its snap centre, or one snapped by PRM, has no frame after it.
    function commitIfSettled(s: SpringProgress): void {
        if (!hasGestured || dragging.value || !s.settled || committed) return;
        committed = true;
        hasGestured = false;
        answered = false;
        answerBy = performance.now() + ANSWER_MS;
        const value = nearestValue(s.value);
        if (value != null) params.onSnap(value);
    }

    // Where the surface's base is, without the gesture's offset. The surface stays where the
    // spring draws it whatever its base does under it: from the release until the seat, each
    // change to the surface's attributes (a model write re-rendering its base) is met here
    // before the frame paints (`watcher`), and again on every frame (`seat`).
    let watcher: MutationObserver | null = null;
    function rebase(): number | null {
        const el = (params.surface ?? params.handle).value;
        if (!el) return null;
        const drawn = el.style.transform;
        el.style.transform = "";
        const box = el.getBoundingClientRect();
        el.style.transform = drawn;
        const base = axisOf() === "y" ? box.top + box.height / 2 : box.left + box.width / 2;
        if (Math.abs(base - dragOrigin.value) >= 0.5) {
            dragOrigin.value = base;
            // A base that moves onto another target after the release and before the
            // commit is the owner's newer choice (a click or a write while the fling
            // flies): it wins, and the fling chooses nothing. A reflow moves the base and
            // every target together, so the base still sits on the start's target: no
            // choice.
            if (
                !committed &&
                hasGestured &&
                !dragging.value &&
                spring &&
                nearestValue(base) !== startValue
            ) {
                committed = true;
                hasGestured = false;
                spring.target = base;
            }
            answered = committed;
            if (spring) place(spring.value);
        }
        watcher?.takeRecords();
        return base;
    }

    // Once the commit is made, a base under the surface seats it, and the lock on the base's
    // own transition lifts a frame later. A base the commit has not moved holds the surface
    // for ANSWER_MS (an owner that writes the model after an async step); any other base (a
    // value the owner chose instead, or the old one after that wait) takes it on the spring.
    function seat(now: number): void {
        seatFrame = 0;
        const s = spring;
        const base = rebase();
        if (!s || base === null) return;
        if (committed && s.settled && Math.abs(s.value - base) < 0.5) {
            place(base);
            watcher?.disconnect();
            seatFrame = requestAnimationFrame(() => {
                seatFrame = 0;
                following = false;
                held = 0;
                morph.clear();
            });
            return;
        }
        const waiting = !answered && s.settled && now < answerBy;
        if (committed && !waiting && Math.abs(s.target - base) >= 0.5) s.target = base;
        seatFrame = requestAnimationFrame(seat);
    }

    function ensureSpring(): SpringProgress {
        if (spring) return spring;
        const s = new SpringProgress({
            response,
            dampingFraction: LANDING_DAMPING,
            // In px: a quarter of one, at a speed no eye follows, is landed.
            settleThreshold: 0.25,
            velocitySettleThreshold: 8,
            respectReducedMotion: respectPRM,
        });
        spring = s;
        unsubscribe = s.subscribe((v: number) => {
            position.value = v;
            if (following) place(v);
            // Drive the squish off the NORMALIZED live position (the "tanh" law).
            // PRM-gated — no deform.
            if (!(respectPRM && prefersReducedMotion())) {
                liquid.drive(normalizedPosition(v));
            }
            commitIfSettled(s);
        });
        // Arm the engine's managed rAF lifecycle (the no-op keeps the auto-resume
        // gate non-null — the useSpring precedent; state read through `subscribe`).
        s.play(() => {});
        return s;
    }

    // The squish — the SHARED `useLiquidFlex` `"tanh"` velocity register (the
    // metaball/morph-showcase law), capped LOW at the live getter. Driven via
    // `drive(t)` off the live NORMALIZED drag position so the |Δt| derivative is
    // the squish travel (a fast pull swells the plate, a slow drag barely moves
    // it). NOT the `squish(frac)` linear-fraction click path (the D2 fence).
    const liquid = useLiquidFlex({
        from: 0,
        to: 1,
        axis: "width",
        squishLaw: "tanh",
        maxStretch: params.maxStretch ?? (() => 1.08),
    });

    // The squish reads 1 under PRM (no deform) — the `useTabIndicator` PRM
    // early-return precedent transposed onto the live read.
    const stretch = computed(() =>
        respectPRM && prefersReducedMotion() ? 1 : liquid.stretch.value,
    );

    // The follow is an offset from the settled footprint. `useElementMorph` owns
    // the transform write; this gesture owns only pointer physics and snap value.
    // `dragOrigin` is the surface's settled centre at the press, `grabOffset` how far
    // from that centre the pointer came down.
    const dragOrigin = ref(0);
    let grabOffset = 0;

    // The normalized travel domain for the squish — the span across the first/last
    // snap centers. `drive(t)` wants 0→1, so map the live position onto that span.
    function normalizedPosition(p: number): number {
        const targets = targetsOf();
        if (targets.length < 2) return 0;
        const first = targets[0]!.center;
        const last = targets[targets.length - 1]!.center;
        const span = last - first;
        if (span === 0) return 0;
        const n = (p - first) / span;
        return n < 0 ? 0 : n > 1 ? 1 : n;
    }

    // The nearest snap target to a coordinate — the kf `handleUp` `nearestSnap`
    // math (closest center; ties → the first). The COMMIT-side resolver: it maps the
    // settled spring position back to the consumer's domain VALUE for the single
    // `onSnap` commit (the PHYSICS-side nearest-center snap is the engine's, kf 5.1.0
    // `DragOptions.snap`).
    function nearestTarget(coord: number): DragMorphSnapTarget<V> | null {
        const targets = targetsOf();
        if (targets.length === 0) return null;
        let best = targets[0]!;
        let bestDist = Math.abs(coord - best.center);
        for (let i = 1; i < targets.length; i++) {
            const t = targets[i]!;
            const d = Math.abs(coord - t.center);
            if (d < bestDist) {
                best = t;
                bestDist = d;
            }
        }
        return best;
    }
    const nearestValue = (coord: number): V | null =>
        nearestTarget(coord)?.value ?? null;

    // Single-commit guard — the spring can emit several near-settled frames; the
    // commit fires ONCE per gesture (the one-registry discipline forbids a
    // re-fired model write). `hasGestured` arms the commit ONLY after a real
    // pointerdown→release — without it the spring's settled-on-mount emit would
    // commit `onSnap` spuriously (the mount is settled + not dragging).
    let committed = false;
    let hasGestured = false;
    let startValue: V | null = null;

    // The kf Draggable — the pointer-capture follow + velocity-window + the C¹
    // fling + the NATIVE snap (kf 5.1.0 `DragOptions.snap`, see the header; no
    // re-fork of the pointer-velocity engine). We hand it OUR spring (the physics
    // core is the single source of truth) AND the snap centers (the engine projects
    // `decayRest` + re-seats toward the nearest on release — no glass-ui retarget
    // re-roll). The composable keeps only the COMMIT-side value resolution
    // (`nearestValue`, in the settle watcher).
    let draggable: Draggable | null = null;

    // (The per-frame mirror `subscribe` + the rAF `play` arm live in `ensureSpring`
    // above — deferred to the first gesture-arm, not setup.)

    let detachDrag: (() => void) | null = null;
    let handleEl: HTMLElement | null = null;

    // Re-attach the drag whenever the element appears (the indicator mounts after
    // the first paint). Re-resolve the axis on attach so an orientation flip
    // re-binds the correct pointer axis.
    function reattach(): void {
        handleEl?.removeEventListener("pointerdown", onPointerDownCapture, true);
        handleEl?.removeEventListener("click", onClickCapture, true);
        handleEl = null;
        detachDrag?.();
        detachDrag = null;
        draggable?.detach();
        const node = params.handle.value;
        if (!node) return;
        handleEl = node;
        node.addEventListener("pointerdown", onPointerDownCapture, true);
        node.addEventListener("click", onClickCapture, true);
        armDraggable(node);
    }

    // (Re)build the Draggable over OUR reused spring (the physics core stays the single
    // source of truth across rebuilds). A rebuild re-resolves the axis on an orientation
    // flip AND re-reads the snap centers: kf reads `snap` at construction.
    function armDraggable(node: HTMLElement): void {
        detachDrag?.();
        const centres = targetsOf().map((t) => t.center);
        [lo, hi] = centres.length
            ? [Math.min(...centres), Math.max(...centres)]
            : [-Infinity, Infinity];
        draggable = new Draggable({
            spring: ensureSpring(),
            axis: axisOf(),
            snap: centres,
            transform: (coord) => band(coord - grabOffset),
        });
        detachDrag = draggable.attach(node);
    }

    // A pull past the first or last snap centre moves the surface a few px, never more,
    // so it stays inside its strip.
    const BAND_PX = 4;
    let lo = -Infinity;
    let hi = Infinity;
    function band(c: number): number {
        const edge = c > hi ? hi : c < lo ? lo : c;
        return edge === c ? c : edge + BAND_PX * Math.tanh((c - edge) / BAND_PX);
    }

    // A press on a control inside the handle (a tab of a switcher whose whole list is the
    // handle) that travels less than TAP_PX by its release is a tap on that control.
    // Pointer capture sends the click it ends in to the handle, so the click goes on to the
    // control, and the spring chooses nothing. Each press forgets the last tap, so a tap
    // whose click never came sends nothing on.
    const TAP_PX = 8;
    let pressed: Element | null = null;
    let tapped: Element | null = null;
    let pressX = 0;
    let pressY = 0;
    const travelled = (e: PointerEvent): boolean =>
        Math.hypot(e.clientX - pressX, e.clientY - pressY) >= TAP_PX;

    function onClickCapture(click: MouseEvent): void {
        const control = tapped;
        tapped = null;
        if (!control || click.target !== click.currentTarget) return;
        click.stopPropagation();
        control.dispatchEvent(new MouseEvent("click", click));
    }

    // In the capture phase, so it runs before the Draggable's own listener seats the
    // spring through `transform`.
    function onPointerDownCapture(e: PointerEvent): void {
        tapped = null;
        // A second pointer does not re-seat a gesture in flight.
        if (dragging.value) return;
        const handle = e.currentTarget as HTMLElement;
        const el = (params.surface ?? params.handle).value;
        if (!el) return;
        if (seatFrame) cancelAnimationFrame(seatFrame);
        seatFrame = 0;
        watcher?.disconnect();
        dragging.value = true;
        committed = false;
        hasGestured = true;
        following = true;
        const control = e.target instanceof Element ? e.target.closest("button, [role]") : null;
        pressed = control !== handle && handle.contains(control) ? control : null;
        pressX = e.clientX;
        pressY = e.clientY;
        // Lock first, so a selection glide in flight resolves to the settled box. A surface
        // the last gesture still draws off its base is taken where it is drawn.
        const vertical = axisOf() === "y";
        if (vertical) morph.offset(0, held);
        else morph.offset(held, 0);
        const box = el.getBoundingClientRect();
        const center = vertical ? box.top + box.height / 2 : box.left + box.width / 2;
        dragOrigin.value = center - held;
        startValue = nearestValue(dragOrigin.value);
        grabOffset = (vertical ? e.clientY : e.clientX) - center;
        armDraggable(handle);
        // While dragging, the squish is live; on settle the watcher releases it
        // to 1 via the normalized-position drive (the travel decays to 0).
    }

    // While held the surface is under the pointer, frame for frame: the Draggable aims the
    // spring at each move, and the spring is seated there at once. The release alone hands
    // the spring a velocity, so nothing jumps when the hand lets go.
    function onFollow(e: PointerEvent): void {
        if (pressed && travelled(e)) pressed = null;
        if (dragging.value && draggable?.dragging) spring?.snap();
    }

    function onPointerUpCapture(event: PointerEvent): void {
        if (!dragging.value) return;
        // A cancelled drag chooses nothing: the surface returns to where it was taken.
        if (event.type === "pointercancel" && spring) spring.target = dragOrigin.value;
        tapped = event.type === "pointerup" && !travelled(event) ? pressed : null;
        pressed = null;
        if (tapped) {
            committed = true;
            hasGestured = false;
        }
        // The kf Draggable already re-seated the spring from `(value,
        // releaseVelocity)` AND snapped it toward the nearest declared target on its
        // own pointerup (the native `DragOptions.snap` fling). The settle watcher makes the
        // single COMMIT-side `onSnap` (off the value the spring settles at — the nearest
        // center the engine snapped to). Until the speed below is held, the drag stays on:
        // `reset` marks the spring settled where the hand let go and tells the watcher, which
        // would commit the target nearest the finger there and then.
        if (!spring) {
            dragging.value = false;
            return;
        }
        // A release on the snap centre it already sits on has no travel left. The
        // Draggable re-seats the spring there with the release velocity and aims it at
        // that same centre, which kf treats as an unchanged target: the spring is left
        // unsettled and never ticks, so the gesture would never finish. Settle it in place.
        if (!spring.settled && spring.value === spring.target) spring.snap();
        // The Draggable seeds the hand's whole velocity: held to what lands without passing.
        const { value, target, velocity } = spring;
        const capped = landingVelocity(velocity, target - value, response);
        if (capped !== velocity) {
            spring.reset(value, capped);
            spring.target = target;
        }
        dragging.value = false;
        const el = (params.surface ?? params.handle).value;
        if (el) {
            watcher ??= new MutationObserver(() => rebase());
            watcher.observe(el, { attributes: true, attributeFilter: ["style", "class"] });
        }
        commitIfSettled(spring);
        seatFrame ||= requestAnimationFrame(seat);
    }

    // The kf Draggable owns the per-gesture pointermove/up; we mirror dragging
    // state off pointerdown (captured above) + a window-level pointerup so the
    // flag clears even when the release lands outside the element (pointer
    // capture delivers it to the element, but a defensive window listener keeps
    // the flag honest).
    function bindWindowUp(): void {
        if (typeof window === "undefined") return;
        window.addEventListener("pointermove", onFollow);
        window.addEventListener("pointerup", onPointerUpCapture);
        window.addEventListener("pointercancel", onPointerUpCapture);
    }
    function unbindWindowUp(): void {
        if (typeof window === "undefined") return;
        window.removeEventListener("pointermove", onFollow);
        window.removeEventListener("pointerup", onPointerUpCapture);
        window.removeEventListener("pointercancel", onPointerUpCapture);
    }

    // Re-resolve the geometry on demand (the consumer's resize/option watcher) —
    // a no-op mid-gesture (the rebuild would detach the live pointer listeners);
    // the next settle picks up the fresh centers via reattach on the following
    // grab anyway.
    function refresh(): void {
        if (dragging.value) return;
        reattach();
    }

    reattach();
    bindWindowUp();

    function detach(): void {
        if (seatFrame) cancelAnimationFrame(seatFrame);
        seatFrame = 0;
        watcher?.disconnect();
        following = false;
        held = 0;
        handleEl?.removeEventListener("pointerdown", onPointerDownCapture, true);
        handleEl?.removeEventListener("click", onClickCapture, true);
        handleEl = null;
        detachDrag?.();
        detachDrag = null;
        unbindWindowUp();
        unsubscribe?.();
        unsubscribe = null;
        // Own the spring's teardown too — `unsubscribe` only drops OUR callback;
        // the rAF loop lives on until `dispose()` cancels it. `dispose()` guards on
        // an internal `disposed` flag (idempotent) and nulling `spring` makes a
        // second detach a no-op regardless.
        spring?.dispose();
        spring = null;
        draggable?.dispose();
        draggable = null;
        morph.cancel();
        morph.clear();
    }

    onScopeDispose(detach);

    return {
        dragging: readonly(dragging),
        position: readonly(position),
        stretch: readonly(stretch) as Readonly<Ref<number>>,
        refresh,
        detach,
    };
}
