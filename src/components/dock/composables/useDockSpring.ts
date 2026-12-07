import { SpringProgress } from "@mkbabb/keyframes.js";
import { motionTempo } from "../../../composables/motion/core/motionTempo";
import { frameStep } from "../../../composables/motion/spring/exitClock";

/**
 * the ONE `SpringProgress` owner for the dock band.
 *
 * The outer dock morph and controlled face crossfade share this one spring
 * factory instead of duplicating the interruptible-physics lifecycle. A consumer
 * supplies the `(response, ζ)` pair and per-frame writer; construction, velocity-
 * continuous re-base, and teardown live here — the sole `new SpringProgress` site.
 *
 * `SpringProgress` carries no static value.js edge, so this leaf never imports
 * `AnimationGroup`/`./engine`. The spring is ALWAYS PRM-aware: it is armed with
 * `respectReducedMotion: true`, which JUMPS the scalar 0→target in one frame under
 * `prefers-reduced-motion: reduce`, so a caller that must not cut fades instead (the
 * dock morph runs no spring there: `useDockMorph`). `DOCK_SPRING` stays byte-fenced in
 * `../constants`; the caller passes its `.response`/`.dampingFraction` through.
 *
 * THE CLOCK IS CAPPED AT ONE 30 HZ FRAME. The spring is ticked here, on each animation
 * frame, by the time since the frame before it, held to one 30 Hz frame (`frameStep`,
 * which the exit clock steps by too). A page painting at 30 Hz or faster runs the motion
 * on the wall clock. A lone long frame (the morph's arm restyles the dock in the task
 * before its first frame, and a loaded page stretches that task) covers at most 33 ms of
 * the spring and delays the rest by what it overran, rather than covering that stretch in
 * one step. A reversal's new episode carries the live one's state as of the
 * moment that state holds (its last frame, or its set-out if it has painted none), and its
 * clock runs on from that moment. The handle keeps one frame request: a reversal made
 * before the live episode's frame has run (from a page's own frame callback) hands that
 * request to the new episode, so the plate moves in that frame rather than standing still
 * for it.
 * [2026-11-28 · 11.1.2] The spring ran on keyframes.js's own loop (`.play(onFrame)`),
 * whose step is the whole time since the last frame (16.7 ms for the first). Under a
 * 4x CPU throttle the second frame of a morph came 24 to 92 ms after the first, and in
 * that one frame the leaving face went from 0.91 to 0 on 4 of 6 closes (Chromium).
 */

/** `prefers-reduced-motion: reduce`, the query `respectReducedMotion` reads. */
function prefersReducedMotion(): boolean {
    return (
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
}

export interface DockSpringConfig {
    /**
     * iOS `response` — pass `DOCK_SPRING.response` (the byte-fenced dock clock,
     * `springPreset("dock")`). Never a fresh literal — the spring register is
     * single-sourced.
     */
    response: number;
    /** iOS `dampingFraction` — pass `DOCK_SPRING.dampingFraction`. */
    dampingFraction: number;
}

export interface DockSpringPlayOptions {
    /**
     * The per-frame writer. `value` is the spring position; `velocity` is its
     * live analytic velocity (the F-ARM-1 weight channel — a squish reads
     * `|velocity|`). Called once per frame while the glide runs.
     */
    onFrame: (value: number, velocity: number) => void;
    /** Coordinate transform applied when carrying a live episode's velocity. */
    inheritVelocityScale?: number;
    /** Fired ONCE on settle, immediately BEFORE the self-dispose. */
    onSettle?: () => void;
}

/**
 * A single-spring handle. Every dock surface that morphs on the DOCK register
 * drives one of these — the factory that mints it is the band's sole
 * `new SpringProgress` site.
 */
export interface DockSpring {
    /**
     * Play a fresh episode `from`→`to`. A still-live prior episode is RE-BASED:
     * the new spring starts at `from` CARRYING the prior spring's velocity (the
     * iOS interruptible-physics continuity), targets `to`, and glides on the
     * DOCK clock writing `onFrame(value, velocity)` per frame. Self-disposes on
     * settle (after `onSettle`), so an at-rest dock parks ZERO springs.
     */
    playTo(from: number, to: number, options: DockSpringPlayOptions): void;
    /**
     * Re-target the LIVE spring to `to` from its CURRENT `(value, velocity)`
     * without recreating the loop (a mid-flight toggle — the interruptible
     * re-seat `SpringProgress.set target` performs continuously). A no-op when
     * no spring is live; call `playTo` to (re)start a parked handle.
     */
    retarget(to: number): void;
    /** True while a spring is running and not yet settled. */
    readonly live: boolean;
    /** The live analytic velocity (0 when no spring is live). */
    readonly velocity: number;
    /** Tear down any running spring (idempotent). */
    dispose(): void;
}

export function useDockSpring(config: DockSpringConfig): DockSpring {
    // The single live morph driver for this handle. `null` when parked.
    let spring: SpringProgress | null = null;
    // The handle's one frame request, and the live episode's step it runs.
    let frame = 0;
    let step: ((now: number) => void) | null = null;
    // The live episode's clock: the moment its value and velocity hold.
    let last = 0;

    const isLive = (): boolean => spring !== null && !spring.settled;

    const onAnimationFrame = (now: number): void => {
        frame = 0;
        step?.(now);
    };
    const requestFrame = (): void => {
        if (!frame) frame = requestAnimationFrame(onAnimationFrame);
    };

    /** End the live episode, keeping the frame request for the episode that replaces it. */
    function stop(): void {
        step = null;
        if (spring) {
            spring.dispose();
            spring = null;
        }
    }

    function dispose(): void {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        stop();
    }

    function playTo(from: number, to: number, options: DockSpringPlayOptions): void {
        // The interruptible re-base — a re-toggle mid-flight seeds the fresh
        // spring with the prior spring's live velocity so the trajectory stays
        // C¹ (the iOS interruptible-physics continuity).
        const inheritedVelocity = isLive()
            ? spring!.velocity * (options.inheritVelocityScale ?? 1)
            : 0;
        // A re-based episode carries the live one's state, so its clock runs on from the
        // moment that state holds; a fresh one sets out now.
        if (!isLive()) last = performance.now();
        stop();
        const active = new SpringProgress({
            // co-scale the DOCK response by the global `--motion-tempo`
            // axis so the JS morph shares one clock with the CSS `--spring-dock-
            // duration` reader (`settle * --motion-tempo`). Read from `:root`
            // because this factory is element-agnostic.
            response: config.response * motionTempo(),
            dampingFraction: config.dampingFraction,
            initial: from,
            respectReducedMotion: true,
        });
        spring = active;
        active.reset(from, inheritedVelocity);
        active.target = to;

        // One frame's write. False once the episode is over: settled, or disposed or
        // replaced inside `onFrame` (the morph lands itself there) or `onSettle`.
        const emit = (): boolean => {
            options.onFrame(active.value, active.velocity);
            if (spring !== active) return false;
            if (!active.settled) return true;
            options.onSettle?.();
            // Self-dispose the settled spring (guard a re-play inside
            // `onSettle` — only tear down if we are still the live handle).
            if (spring === active) dispose();
            return false;
        };

        // Under reduced motion the spring lands at once, and a spring with nowhere to go
        // is already settled: either writes its one frame now.
        if (prefersReducedMotion()) active.snap();
        if (active.settled) {
            emit();
            return;
        }

        // The first frame covers the time since the spring set out; a frame whose time
        // precedes that (one begun while the arming task still ran) paints the start.
        step = (now: number) => {
            if (spring !== active) return;
            active.tickDt(frameStep(now, last));
            last = Math.max(now, last);
            if (emit()) requestFrame();
        };
        requestFrame();
    }

    function retarget(to: number): void {
        // `set target` re-seats the closed form from the current `(value,
        // velocity)`, so the mid-flight retarget is continuous by construction.
        if (isLive()) spring!.target = to;
    }

    return {
        playTo,
        retarget,
        get live(): boolean {
            return isLive();
        },
        get velocity(): number {
            return isLive() ? spring!.velocity : 0;
        },
        dispose,
    };
}
