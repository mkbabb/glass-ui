// The backend-AGNOSTIC canvas lifecycle core.
//
// Thin context wrappers share this demand-driven scheduling, offscreen parking,
// and reduced-motion freeze machinery. The only backend-specific concern is
// acquiring the drawing context + building the per-frame hooks; everything else — the
// three-reason suspend Set, the rAF tick/wake gate, the document-visibility owner, the
// content-visibility offscreen-park, and the live `prefers-reduced-motion` re-monitor
// is API-shaped and lives HERE once.
//
// `useWebGLCanvas` (WebGL2) is the thin wrapper: it builds its own context in
// `buildContext()` and hands the lifecycle core the frame hooks; the core owns the
// schedule. A parked rAF (offscreen, tab-hidden, PRM-reduce, paused) attaches ZERO
// frames.
//
// The suspend reasons are a `Set<reason>`: the loop runs IFF the set is empty, each
// reason cleared ONLY by its owner (so a tab-show can never lift an off-screen
// suspension). Under reduced-motion the loop draws ONE static frame then parks (the
// reschedule is gated, never the suspend set, so the on-screen reduced surface never
// blanks). This is the JS gate a CSS reset cannot reach.

// Offscreen parking combines two independent detectors writing
// DISTINCT reason keys, so the "one writer per reason" invariant is literally true:
//   - "off-screen"    — the substrate's `contentvisibilityautostatechange` path
//                       (content-visibility:auto, the headline lever).
//   - "off-screen-io" — the consumer's IntersectionObserver `rootMargin` fallback
//                       (the engine-without-content-visibility path).
// Both gate the same empty-`Set` `isRunning()` check, so the loop runs only when both
// agree the surface is visible.
// "validating" is the WebGPU substrate's own park across its pipeline probe, so the
// probe's play never lifts the owner's "manual" pause. No consumer handle takes it.
export type CanvasSuspendReason =
    | "tab-hidden"
    | "off-screen"
    | "off-screen-io"
    | "manual"
    | "validating";

// The backing-store sizer and its `BackingSize`/`DprPolicy` types live in the
// colocated `backingSize` leaf and ship from THERE — this module consumes the sizer and
// holds no re-export of it (BK #19 W-SHIM-PURGE). The sizer is pure CSS-geometry with
// ZERO closure state — the schedule + park + reveal machinery live in this file + the
// `visibility` leaf.
import { watch } from "vue";
import { useReducedMotion } from "../../motion/core/useReducedMotion";
import { sizeBacking, type BackingSize, type DprPolicy } from "./backingSize";
import { createCanvasVisibility } from "./visibility";
import { announceFieldPaint } from "../fieldPaint";
export type { BackingSize, DprPolicy };

/** The per-frame hooks a backend's `buildContext` returns to the lifecycle core. */
export interface CanvasFrameHooks {
    /** Draw one frame at `timeSec`. */
    frame: (timeSec: number) => void;
    /** Demand-gate: is there live motion to render next frame? `false` → park. */
    shouldContinue: () => boolean;
    /**
     * A change the surface is still easing in, such as a new config. While it is, the loop
     * keeps drawing, under reduced motion and over a pause as well, and parks when it lands.
     */
    settling?: () => boolean;
    /** Frame time from elapsed seconds — the consumer owns frozen/reduced-motion. */
    time?: (elapsedSec: number) => number;
    /**
     * The frame draws at the wall clock, not at the field's elapsed time, so the
     * field's eased pause cannot slow it: a pause parks it at once.
     */
    wallClock?: boolean;
    /** Release backend resources (program/buffers/pipelines). */
    teardown?: () => void;
}

export interface CanvasLifecycleOptions {
    canvas: HTMLCanvasElement;
    mode?: "live" | "capture";
    respectReducedMotion?: boolean;
    /**
     * Acquire the backend context + build the per-frame hooks. Called on `arm()` AND
     * on a backend context-restore. Throws on backend-unavailable, setup failure.
     */
    buildContext: () => CanvasFrameHooks;
    /**
     * Upload the backing geometry to the viewport/uniforms.
     *
     * The leaf measures and sizes the backing store via `sizeBacking` (the ONE sizer)
     * and passes the freshly-computed `BackingSize` here, so the consumer can never
     * re-derive a wrong one. The buffer is ALWAYS correct on entry — the consumer body
     * is UPLOAD-ONLY, shrinking to `gl.viewport(0,0,s.w,s.h)`/`uploadResolution` (a WGPU
     * swap-chain leg is a no-op — it auto-resizes to the backing the leaf set).
     */
    resize: (s: BackingSize) => void;
    /**
     * The consumer's DPR policy, handed to the leaf's `sizeBacking`. REQUIRED: the leaf
     * owns backing-store measurement and sizing, and the live `BackingSize` rides every
     * `resize` call. There is no self-measuring arm — a caller that cannot state a DPR
     * policy cannot state a backing size either.
     */
    dprPolicy: DprPolicy;
    /**
     * Bind/unbind backend-specific context-loss/restore listeners. `rebuild` re-runs
     * `buildContext` on a fresh context + resumes the loop (the self-heal); the backend
     * calls `markContextLost` on loss so the lifecycle NULLS its hooks + cancels the
     * rAF (the loop parks while the surface is blank — no frame attaches to a dead gl).
     */
    bindContextEvents?: (rebuild: () => void, markContextLost: () => void) => void;
    unbindContextEvents?: () => void;
    /** Project the lifecycle's existing loss/rebuild state without creating a second clock. */
    onContextStateChange?: (state: "lost" | "restored") => void;
    /** Surface a failed restore or a bounded context-loss storm to the owner. */
    onContextError?: (error: Error) => void;
    /**
     * Compose the IntersectionObserver park detector
     * at the leaf (DRY) so a consumer inherits the off-screen IO-park ORed with the
     * content-visibility park, with NO per-viz `useIntersectionPause` wiring. The leaf
     * wires a plain (scope-free, reactivity-free) IO observing the canvas, writing the
     * DISTINCT `"off-screen-io"` reason. On `isIntersecting → true` it ALSO re-measures
     * via `sizeBacking` (the reveal belt-and-braces, the load-bearing path on WebKit
     * where `contentvisibilityautostatechange` support is weaker).
     *
     * Default `false` — OPT-IN. Today several consumers (goo-blob, aurora)
     * already write `"off-screen-io"` from their OWN `useIntersectionPause`; a leaf IO
     * defaulting on would DOUBLE-WRITE that reason and breach the one-writer invariant.
     * The atomic retirement of those per-consumer calls (so the leaf IO becomes the sole
     * writer, default-on) lands in the viz lanes. Until then a viz with NO IO wiring
     * (concentric, fourier, dot-flow — the live PARK gap) opts IN to inherit the park.
     */
    composeIntersectionPark?: boolean;
    /** `rootMargin` for the leaf-composed IO park. Default `"256px"` for pre-warm. */
    intersectionRootMargin?: string;
    /**
     * the one-shot cold-first-VISIBLE entrance bloom. When set,
     * the leaf sets a one-shot `data-substrate-reveal` ATTRIBUTE on the canvas at the
     * moment it FIRST becomes visible (a dedicated one-shot IntersectionObserver — NOT
     * at `arm()`, which a content-skipped, below-fold viz would burn on an invisible
     * paint). The CANVAS-targeted CSS `@keyframes substrate-reveal-bloom` (`viz-reveal.css`)
     * then fades the canvas in from transparent, `opacity` alone on a monotone
     * `--ease-out` (the canvas rect stays `scale(1)`, no box-zoom gutter). The `revealFired` guard
     * keeps it ONE-SHOT: an IO/CV re-reveal of an already-seen viz is a silent re-attach
     * → ZERO second bloom on scroll-off-and-back. PRM → the leaf skips the attr AND the
     * CSS animation sits inside `@media (prefers-reduced-motion: no-preference)`, so the
     * field paints settled from frame 0 (zero ramp). Default `false` (opt-in per viz).
     */
    revealBloom?: boolean;
    /**
     * Draws a second once nobody has touched the page for IDLE_AFTER_MS and nothing is
     * settling. An input, a wake, a pause or a play brings the display's own rate back in
     * the next frame. The field's time runs on the wall clock, so its motion keeps its
     * speed. A function is read before each resting draw, for a field whose config decides.
     * Omitted, the field always draws at the display's rate.
     */
    idleHz?: number | (() => number);
}

export interface CanvasLifecycleHandle {
    arm: () => void;
    /**
     * Size the backing store and start the leaf RO
     * SYNCHRONOUSLY, decoupled from the (async) context acquire. The WebGPU backend
     * calls this BEFORE `armAsync`'s device request so the canvas is sharp from frame 0
     * while the device resolves behind it (the ≤6s blurry-flash close). Idempotent: a
     * no-op once `arm()` has run it.
     */
    presize: () => void;
    suspend: (reason?: CanvasSuspendReason) => void;
    resume: (reason?: CanvasSuspendReason) => void;
    wake: () => void;
    renderAt: (timeSec: number) => void;
    dispose: () => void;
    readonly armed: boolean;
    readonly disposed: boolean;
    readonly running: boolean;
    readonly reducedMotion: boolean;
    /**
     * the circuit-breaker has tripped: the surface lost-and-restored
     * its context more than N times within T ms (a real eviction storm), so the lifecycle
     * is HOLDING the parked state without re-arming (no throw). Resets once the loss window
     * passes quiet; a healthy single loss never trips it.
     */
    readonly contextHeld: boolean;
}

// ── Context-loss circuit breaker ───────────────────────────────────────
//
// The WebGL self-heal (re-run buildContext on `webglcontextrestored`) is correct for a
// single GPU-TDR loss but STORMS on WebKit when the per-page context cap is overrun: an
// eviction fires `webglcontextlost` → the heal re-creates a context → the new context
// evicts another → its loss fires → re-heal → … = the rapidly-flashing re-arm loop the
// user reports ("rapidly FLASHES the screen"). The breaker lives ONCE here (the shared
// leaf —  single-source) so all THREE backends inherit it: WebGL2 + Canvas2D
// + the WebGPU `device.lost` self-heal (a Metal TDR storm is bounded too).
//
// Two coordinated bounds:
//   - DEBOUNCE the restore: a `restored` does NOT rebuild synchronously inside the event;
//     it schedules ONE rebuild on a short window, coalescing a burst of lost/restored
//     cycles into a SINGLE rebuild per settle. A loss arriving inside the window CANCELS
//     the pending rebuild (the context is gone again — don't waste it).
//   - CIRCUIT-BREAK the retries: a sliding window counts lost→restored cycles; once the
//     surface loses-and-restores more than N=3 times within T=2000ms (a real eviction
//     storm, not a one-off TDR) the substrate STOPS re-arming and HOLDS the parked state
//     WITHOUT throwing (the aurora-swraster inert-handle precedent — a recognized
//     "this host can't hold a live context right now" decision, not a contract violation).
//     The breaker RESETS once the window passes quiet, so a later genuine single loss
//     self-heals normally.
//
// A genuine single loss STILL self-heals (the present correct behavior, KEPT) — the
// breaker fires ONLY on the pathological storm. These pinned numbers are SAFETY floors:
// a healthy single GPU-TDR loss re-heals on the first cycle and never trips the breaker.
export const N_RESTORE_STORM = 3;
export const T_RESTORE_STORM_MS = 2000;
export const RESTORE_DEBOUNCE_MS = 100;

// How long a pause takes to ease the field's clock to a stop, and a play to ease it back
// to full speed.
const RATE_EASE_MS = 400;
// The slowest loop a pause still eases on: frames 50 ms apart (20 Hz). On a slower loop
// an ease would draw in steps, and each frame is likely a long task.
const EASE_FRAME_MS = 50;

// How long the page goes untouched before a field drops to its `idleHz`.
const IDLE_AFTER_MS = 2000;
// A resting field waits on a timer and then asks for one frame, so the display's other
// refreshes cost the page nothing. The timer ends this long before the frame is due, to
// ask ahead of the refresh that draws it.
const IDLE_LEAD_MS = 5;
const INPUT_EVENTS = [
    "pointermove",
    "pointerdown",
    "pointerup",
    "wheel",
    "scroll",
    "keydown",
    "input",
] as const;

export function createCanvasLifecycle(
    options: CanvasLifecycleOptions,
): CanvasLifecycleHandle {
    const { canvas, buildContext } = options;
    const respectReducedMotion =
        options.respectReducedMotion ?? options.mode !== "capture";
    const dprPolicy = options.dprPolicy;
    const composeIntersectionPark = options.composeIntersectionPark ?? false;

    // Leaf-owned sizing, ALWAYS: the leaf MEASURES + sizes the backing (the ONE sizer)
    // and hands the live `BackingSize` to the consumer's upload-only `resize(s)`. ONE
    // function, every call-site (presize, RO, CV-reveal, IO-reveal, wake) routes through
    // it so the backing can NEVER drift to the 300×150 default behind a stuck consumer
    // closure.
    // The last layout box the ResizeObserver delivered. Once there is one, every size
    // is taken from it, so a re-measure reads no layout and never takes a transformed
    // rect; until then the sizer measures the canvas.
    let observedBox: { w: number; h: number } | undefined;
    function sizeAndUpload(observed?: { w: number; h: number }): void {
        if (observed) observedBox = observed;
        const size = sizeBacking(canvas, dprPolicy, observedBox);
        options.resize(size);
        // A new backing size clears the buffer. A running loop paints it on its next
        // frame; a parked or paused surface is repainted here.
        if (size.changed && armed && hooks) wake();
    }
    const resize = sizeAndUpload;

    // ── demand-driven scheduling ────────────────────────────────────────────
    const suspended = new Set<CanvasSuspendReason>();
    if (options.mode === "capture") suspended.add("manual");
    const isRunning = (): boolean => suspended.size === 0;

    let raf = 0;
    let idleTimer: ReturnType<typeof setTimeout> | 0 = 0;
    let lastActiveMs = 0;
    let hooks: CanvasFrameHooks | null = null;
    let armed = false;
    let disposed = false;

    // ── reduced-motion (live-monitored — gates the RESCHEDULE not the suspend set).
    const reducedPreference = respectReducedMotion ? useReducedMotion() : null;
    let reducedMotion = reducedPreference?.value ?? false;

    // ── The field's clock. A frame draws at the field's own elapsed time, which
    // advances by each frame's real interval times `rate` and stands still while the
    // loop is parked, so a tab return, a scroll back, a wake or a play continues from
    // the frame the park left. A pause eases `rate` to 0 before the loop parks, and a
    // play eases it back to 1, each over RATE_EASE_MS.
    let clockSec = 0;
    let lastTickMs = 0; // the wall time of the last frame; 0 once the loop has parked
    const intervals: number[] = []; // the last three frame intervals since the last park
    let rate = 1;
    let rateFrom = 1;
    let rateTo = 1;
    let rateEaseStart = 0;

    function easeRate(to: number, now: number): void {
        rateFrom = rate;
        rateTo = to;
        rateEaseStart = now;
    }
    function holdRate(value: number): void {
        rate = rateFrom = rateTo = value;
    }
    function advance(now: number): number {
        if (lastTickMs) {
            const frameMs = Math.max(0, now - lastTickMs);
            intervals.push(frameMs);
            if (intervals.length > 3) intervals.shift();
            const k = Math.min(1, (now - rateEaseStart) / RATE_EASE_MS);
            const next = rateFrom + (rateTo - rateFrom) * k * k * (3 - 2 * k);
            clockSec += ((rate + next) / 2) * (frameMs / 1000);
            rate = next;
        }
        lastTickMs = now;
        return clockSec;
    }
    // ── The rate at rest. `raf` or `idleTimer` holds the loop's next frame, never both.
    const { idleHz } = options;
    let idleDueMs = 0; // when the resting loop's next draw is due
    let refreshMs = 0; // the loop's pace when it last drew at the display's rate
    function scheduleNext(): void {
        const now = performance.now();
        const resting =
            idleHz && now - lastActiveMs >= IDLE_AFTER_MS && !hooks?.settling?.();
        if (!resting) {
            refreshMs = loopFrameMs();
            raf = requestAnimationFrame(tick);
            return;
        }
        // Due a period after the last draw was due, so a late or an early frame does not
        // shift the ones after it; a loop that has fallen a period behind counts from now.
        const idleMs = 1000 / (typeof idleHz === "function" ? idleHz() : idleHz);
        // A display no faster than the resting rate has no refresh to skip, and a late timer
        // would cost it one. The tenth allows for the jitter in the pace.
        // The pace is read again here, so a field that went to rest over slow frames finds the
        // display's own once they pass, and rests then.
        if (idleMs <= refreshMs * 1.1) {
            refreshMs = loopFrameMs();
            raf = requestAnimationFrame(tick);
            return;
        }
        idleDueMs = (now - idleDueMs < idleMs ? idleDueMs : now) + idleMs;
        idleTimer = setTimeout(() => {
            idleTimer = 0;
            raf = requestAnimationFrame(tick);
        }, idleDueMs - IDLE_LEAD_MS - now);
    }
    // Something happened: a resting loop draws in the next frame, and at full rate after it.
    function rouse(): void {
        if (!idleHz) return;
        lastActiveMs = performance.now();
        if (!idleTimer) return;
        clearTimeout(idleTimer);
        idleTimer = 0;
        raf = requestAnimationFrame(tick);
    }
    function cancelNext(): void {
        cancelAnimationFrame(raf);
        clearTimeout(idleTimer);
        idleTimer = 0;
    }

    // A parked loop measures no interval, and one its owner has paused holds at rest.
    function park(): void {
        raf = 0;
        lastTickMs = 0;
        intervals.length = 0;
        if (suspended.has("manual")) holdRate(0);
    }
    // A pause that parks the loop while a change is still landing hands that change to
    // held frames, which draw until it lands.
    function parkHolding(): void {
        park();
        if (hooks?.settling?.()) paintPaused();
    }
    // The loop's pace: the middle of its last three intervals (of two, the longer), so
    // one late or early frame cannot decide for it. 0 until two frames have drawn.
    function loopFrameMs(): number {
        const sorted = [...intervals].sort((a, b) => a - b);
        return sorted[sorted.length >> 1] ?? 0;
    }
    // A pause eases a moving field to a stop when its frames draw at the field's clock
    // and the loop's pace is within EASE_FRAME_MS. A frame drawn at the wall clock
    // (Canvas2D's `render(ctx, now)`) cannot slow, and a slower loop would draw the ease
    // in long steps, so those pauses park at once, as does a field that has not moved
    // since its last park.
    const easesPause = (): boolean => {
        const pace = loopFrameMs();
        return (
            raf !== 0 &&
            rate > 0 &&
            !reducedMotion &&
            !hooks?.wallClock &&
            pace > 0 &&
            pace <= EASE_FRAME_MS
        );
    };
    // A pause still easing the field to a stop keeps the loop running until it lands.
    const settling = (): boolean =>
        rateTo === 0 && rate > 0 && suspended.size === 1 && suspended.has("manual");

    function tick(): void {
        const easingOut = settling();
        if ((!isRunning() && !easingOut) || !hooks) return parkHolding();
        const elapsed = advance(performance.now());
        const t = hooks.time ? hooks.time(elapsed) : elapsed;
        hooks.frame(t);
        painted();
        // A pause whose ease has landed parks the loop, and held frames draw on whatever
        // change is still landing.
        const next = easingOut
            ? rate > 0
            : (!reducedMotion && hooks.shouldContinue()) || (hooks.settling?.() ?? false);
        if (next) scheduleNext();
        else parkHolding();
    }

    function wake(): void {
        rouse();
        if (!armed || raf || !hooks) return;
        if (!isRunning()) {
            owesFrame = true;
            return paintPaused();
        }
        if (reducedMotion) tick();
        else raf = requestAnimationFrame(tick);
    }

    // A surface its owner paused still answers a change (a colour, a size, a restored
    // context): a wake paints one frame at the time the pause held, on the next
    // animation frame, and schedules nothing after it. It reads no layout. A change
    // that lands while the surface is also parked off screen or in a hidden tab is
    // kept, and painted when the surface returns (`resume`). The first frame is owed
    // from the start.
    let owesFrame = true;
    // The frame a field paint last landed in, by the document timeline's frame time, so
    // a resume in a frame a held paint has drawn (a colour change, then a consumer's
    // resume and pause) does not draw it again.
    let paintedFrame: number | null = null;
    function painted(): void {
        announceFieldPaint(canvas);
        paintedFrame = frameTime();
        owesFrame = false;
    }
    const frameTime = (): number | null => {
        const t = typeof document !== "undefined" ? document.timeline?.currentTime : null;
        return typeof t === "number" ? t : null;
    };
    const paintedThisFrame = (): boolean => {
        const t = frameTime();
        return t !== null && t === paintedFrame;
    };
    let pausedPaint = 0;
    const onlyPaused = (): boolean =>
        suspended.size === 1 && suspended.has("manual") && options.mode !== "capture";
    function paintPaused(): void {
        if (pausedPaint || !onlyPaused()) return;
        pausedPaint = requestAnimationFrame(() => {
            pausedPaint = 0;
            if (!armed || disposed || raf || !hooks || !onlyPaused()) return;
            hooks.frame(hooks.time ? hooks.time(clockSec) : clockSec);
            painted();
            if (hooks.settling?.()) paintPaused();
        });
    }

    function onReducedMotionChange(next: boolean): void {
        if (next === reducedMotion) return;
        reducedMotion = next;
        if (next) {
            cancelNext();
            // A pause still easing when the preference turns hands its change to held frames.
            parkHolding();
            if (!suspended.has("manual")) holdRate(1);
            if (armed && isRunning() && hooks) tick();
        } else {
            if (armed && isRunning() && hooks?.shouldContinue()) wake();
        }
    }
    const stopReducedMotionWatch = reducedPreference
        ? watch(reducedPreference, onReducedMotionChange, { flush: "sync" })
        : () => {};

    function suspend(reason: CanvasSuspendReason = "manual"): void {
        if (suspended.has(reason)) return;
        rouse();
        const wasRunning = isRunning();
        const wasSettling = settling();
        const eases = reason === "manual" && wasRunning && easesPause();
        suspended.add(reason);
        // An eased pause keeps its loop; `tick` parks it once `rate` reaches 0.
        if (eases) easeRate(0, performance.now());
        else if (wasRunning || wasSettling) {
            cancelAnimationFrame(raf);
            parkHolding();
        } else if (reason === "manual") holdRate(0);
    }

    function resume(reason: CanvasSuspendReason = "manual"): void {
        rouse();
        const wasSuspended = !isRunning();
        suspended.delete(reason);
        // A play eases the field back to full speed; one made while the surface is
        // still parked for another reason is at full speed by the time it returns.
        if (reason === "manual") {
            if (reducedMotion) holdRate(1);
            else easeRate(1, performance.now());
        }
        if (!armed || !hooks) return;
        if (wasSuspended && isRunning()) {
            // A pause still easing out keeps its loop: the field eases back up on it.
            if (raf) return;
            // No measure here, so a resume reads no layout: the ResizeObserver tracks
            // the box while the loop is parked, and a content-skipped or off-screen
            // surface is re-measured by its own reveal listener.
            // A frame already painted in this animation frame stands for this one.
            if (paintedThisFrame()) raf = requestAnimationFrame(tick);
            else tick();
        } else if (owesFrame || hooks.settling?.()) paintPaused();
    }

    // ── Visibility, parking, and reveal observers ─────────────────────
    // The DOM-observer plumbing (the tab-visibility owner, the content-visibility
    // offscreen-park, the leaf ResizeObserver + presize, the IntersectionObserver park,
    // and the one-shot first-visible reveal bloom) lives in the colocated `visibility`
    // leaf and drives THIS scheduler ONLY through the injected suspend/resume/resize/wake
    // callbacks (the schedule lives ONCE here, the DOM observers ONCE there). Constructing
    // it binds the tab-visibility owner + seeds the initial `document.hidden` suspend.
    const visibility = createCanvasVisibility({
        canvas,
        suspend,
        resume,
        resize,
        // The reveal paths wake a running loop. A paused surface paints on its return
        // only a change it owes (`resume`).
        wake: () => {
            if (isRunning()) wake();
        },
        isArmed: () => armed,
        hasHooks: () => hooks !== null,
        isDisposed: () => disposed,
        isReducedMotion: () => reducedMotion,
        composeIntersectionPark,
        intersectionRootMargin: options.intersectionRootMargin,
        revealBloom: options.revealBloom ?? false,
    });

    function build(): void {
        hooks = buildContext();
        resize();
    }

    // ── Circuit-breaker state. The sliding
    // window of loss timestamps + the debounce timer + the tripped flag. A `markContextLost`
    // records a loss; a `rebuild` (the restore) is debounced + breaker-gated. Once tripped
    // the surface holds parked (no throw) until the window passes quiet.
    let lossTimestamps: number[] = [];
    let restoreTimer: ReturnType<typeof setTimeout> | 0 = 0;
    let breakerTripped = false;
    const nowMs = (): number =>
        typeof performance !== "undefined" ? performance.now() : Date.now();

    function clearRestoreTimer(): void {
        if (restoreTimer) {
            clearTimeout(restoreTimer);
            restoreTimer = 0;
        }
    }

    function arm(): void {
        if (armed || disposed) return;
        options.bindContextEvents?.(
            // rebuild (the self-heal on context restore): DEBOUNCED + breaker-gated. A
            // `restored` schedules ONE rebuild on a short window (coalescing a burst into a
            // single rebuild per settle); a loss arriving inside the window cancels it. Once
            // the breaker has tripped (N losses in T) the rebuild is SUPPRESSED — the surface
            // holds the parked state WITHOUT throwing (a recognized "can't hold a live
            // context" hold, not a contract violation).
            () => {
                if (disposed || breakerTripped) return;
                clearRestoreTimer();
                restoreTimer = setTimeout(() => {
                    restoreTimer = 0;
                    if (disposed || breakerTripped) return;
                    try {
                        build();
                        options.onContextStateChange?.("restored");
                        // A restored context is blank: the wake repaints it, and a paused
                        // surface paints its one held frame.
                        wake();
                    } catch (error) {
                        hooks = null;
                        options.onContextError?.(
                            error instanceof Error ? error : new Error(String(error)),
                        );
                    }
                }, RESTORE_DEBOUNCE_MS);
            },
            // markContextLost: the surface is blank — NULL the hooks + cancel the rAF so the
            // loop parks (no frame attaches to a dead context) until the restore rebuilds. The
            // backend has already released its gl. The loss is COUNTED in the sliding window:
            // if more than N losses land within T ms, the breaker trips (stop re-arming, hold
            // parked, no throw); a pending debounced rebuild is cancelled (the context is gone
            // again — don't waste it). The window self-prunes, so a later quiet single loss
            // re-heals normally.
            () => {
                hooks = null;
                cancelNext();
                park();
                options.onContextStateChange?.("lost");
                clearRestoreTimer();
                const t = nowMs();
                lossTimestamps.push(t);
                lossTimestamps = lossTimestamps.filter(
                    (ts) => t - ts <= T_RESTORE_STORM_MS,
                );
                // The window passed quiet (every prior loss aged past T — only this fresh
                // loss survives the prune): a later genuine single loss must self-heal, so
                // the breaker RESETS. A real storm keeps the window full and re-trips.
                if (lossTimestamps.length <= 1) breakerTripped = false;
                if (lossTimestamps.length > N_RESTORE_STORM && !breakerTripped) {
                    breakerTripped = true;
                    options.onContextError?.(
                        new Error(
                            "[Canvas] repeated context loss; rendering is parked",
                        ),
                    );
                }
            },
        );
        // Size synchronously before building the context (idempotent if presize
        // already ran on the WebGPU pre-acquire path). The leaf RO is live from here.
        visibility.presize();
        build();
        // Bind the content-visibility + IO park observers at the leaf (every consumer
        // inherits the park without per-scene wiring).
        visibility.bindPark();
        rouse();
        if (idleHz && typeof document !== "undefined") {
            for (const type of INPUT_EVENTS)
                document.addEventListener(type, rouse, { capture: true, passive: true });
        }
        armed = true;
        // arm the one-shot entrance bloom (fires at FIRST-VISIBLE
        // via a dedicated IO, NEVER here at arm; no-op when `revealBloom` is off, under PRM).
        visibility.armRevealBloom();
        // Under reduced-motion paint ONE static frame SYNCHRONOUSLY at arm (call
        // `tick()` in-line: it paints once and parks because `!reducedMotion` gates
        // the reschedule), so an arm under `reduce` never schedules a deferred tick
        // that flashes one frame later. The full-motion path schedules the live loop.
        //: this is the one symmetric leaf refinement the Canvas2D
        // de-fork needs — the WebGL backend is byte-behaviour-identical (a static
        // frame under `reduce` is a static frame either way; the WebGL contract test
        // + the aurora PRM suite assert the interaction math, never the arm-tick
        // timing), and the Canvas2D substrate's one-static-frame-at-arm contract is
        // preserved exactly through the shared lifecycle.
        if (isRunning()) {
            if (reducedMotion) tick();
            else raf = requestAnimationFrame(tick);
        } else paintPaused();
    }

    function renderAt(timeSec: number): void {
        if (!armed) arm();
        if (!hooks) return;
        hooks.frame(timeSec);
        announceFieldPaint(canvas);
    }

    function dispose(): void {
        disposed = true;
        cancelNext();
        if (idleHz && typeof document !== "undefined") {
            for (const type of INPUT_EVENTS) document.removeEventListener(type, rouse, true);
        }
        cancelAnimationFrame(pausedPaint);
        raf = 0;
        pausedPaint = 0;
        clearRestoreTimer();
        stopReducedMotionWatch();
        // Detach every DOM observer/listener owned by the visibility leaf (the
        // tab-visibility owner, the content-visibility listener, the leaf RO, the IO
        // park, the one-shot reveal IO).
        visibility.dispose();
        options.unbindContextEvents?.();
        hooks?.teardown?.();
        hooks = null;
        suspended.clear();
    }

    if (options.mode === "capture") arm();

    return {
        arm,
        presize: visibility.presize,
        suspend,
        resume,
        wake,
        renderAt,
        dispose,
        get armed() {
            return armed;
        },
        get disposed() {
            return disposed;
        },
        get running() {
            return isRunning();
        },
        get reducedMotion() {
            return reducedMotion;
        },
        get contextHeld() {
            return breakerTripped;
        },
    };
}
