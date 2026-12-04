# m5-detents.py <tree>: M-5's detent half on release/11.2.0 with MB-08: the engine's spring
# legs, the scrim floor's spring and the engine-alone path step on frameStep. Each edit
# asserts its anchor once.
import sys, pathlib
tree = pathlib.Path(sys.argv[1])
use = tree / "src/components/sheet/detents/use.ts"
s = use.read_text()
def sub(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (old[:60], n)
    s = s.replace(old, new)

sub("""// on `--exit-curve`, as a sliding sheet does. The box holds where it stands while it
// fades out.

import { computed, nextTick, onScopeDispose, ref, watch, type Ref } from "vue";
import { SpringProgress } from "@mkbabb/keyframes.js";
import { motionTempo } from "../../../composables/motion/core/motionTempo";
import { readReducedMotion } from "../../../composables/motion/core/useReducedMotion";
import { readExitClock, runExitClock } from "../../../composables/motion/spring/exitClock";
""", """// on `--exit-curve`, as a sliding sheet does. The box holds where it stands while it
// fades out.
//
// THE FRAME CLOCK. What script moves on the page's frames (the spring's legs, the floor's
// spring, and the path the engine plays on its own) steps once per animation frame by the
// time since the last frame held to one 30 Hz frame (`frameStep`), as `useSpring` and the
// exit clock do. A long frame (a body that mounts, a table that renders) then covers at
// most 33 ms of the motion and delays the rest, instead of skipping a stretch of it. The
// slide the compositor plays keeps the compositor's clock.

import { computed, nextTick, onScopeDispose, ref, watch, type Ref } from "vue";
import { RAFPlayback, SpringProgress } from "@mkbabb/keyframes.js";
import { motionTempo } from "../../../composables/motion/core/motionTempo";
import { readReducedMotion } from "../../../composables/motion/core/useReducedMotion";
import {
    frameStep,
    readExitClock,
    runExitClock,
} from "../../../composables/motion/spring/exitClock";
""")

sub("""const LEG_PRESET = { travel: "bloom", rung: "dock" } as const;
type Leg = keyof typeof LEG_PRESET;
""", """const LEG_PRESET = { travel: "bloom", rung: "dock" } as const;
type Leg = keyof typeof LEG_PRESET;

/**
 * Steps the spring `live()` names once per animation frame, by the frame's interval held to
 * one 30 Hz frame (`frameStep`), and hands each value to `frame`, until it settles or the
 * loop stops. It reads the live spring on each frame, so a leg that re-seats it runs on
 * without a restart. keyframes.js's own `play` loop is never armed.
 */
function frameLoop(
    live: () => SpringProgress | null,
    frame: (value: number, spring: SpringProgress) => void,
) {
    const frames = new RAFPlayback();
    let last = 0;
    return {
        run() {
            const s = live();
            if (!s) return;
            if (s.settled) return frame(s.value, s);
            if (frames.running) return;
            last = performance.now();
            frames.loop((now) => {
                const s = live();
                if (!s) return false;
                frame(s.tickDt(frameStep(now, last)), s);
                last = Math.max(now, last);
                return !s.settled;
            });
        },
        stop: () => frames.stop(),
    };
}
""")

sub("""    function onFrame(value: number) {
        t.value = value;
    }
""", """    function onFrame(value: number) {
        t.value = value;
    }
    const steps = frameLoop(() => spring, onFrame);
""")

sub("""    let floorSpring: SpringProgress | null = null;
    // The floor's path over the running slide, by the ms since it started.
""", """    let floorSpring: SpringProgress | null = null;
    const floorSteps = frameLoop(
        () => floorSpring,
        (x, s) => (floor.value = Math.max(s.target, x)),
    );
    // The floor's path over the running slide, by the ms since it started.
""")

sub("""        const row = springPreset(LEG_PRESET.rung);
        const aim = floorAim;
        floorSpring = new SpringProgress({
            response: row.response * tempo,
            dampingFraction: row.dampingFraction,
            initial: value,
            initialVelocity: velocity,
            respectReducedMotion: true,
        });
        floorSpring.target = aim;
        floorSpring.play((x) => (floor.value = Math.max(aim, x)));
""", """        const row = springPreset(LEG_PRESET.rung);
        floorSpring = new SpringProgress({
            response: row.response * tempo,
            dampingFraction: row.dampingFraction,
            initial: value,
            initialVelocity: velocity,
            respectReducedMotion: true,
        });
        floorSpring.target = floorAim;
        floorSteps.run();
""")

# slide(): the spring's loop stops while a slide runs.
sub("""        stopSlide();
        spring?.stop();
        slideFloor = path;
""", """        stopSlide();
        steps.stop();
        slideFloor = path;
""")

sub("""        s.target = fraction;
        s.play(onFrame);
""", """        s.target = fraction;
        steps.run();
""")

sub("""    function gone() {
        stopSlide();
        spring?.dispose();
""", """    function gone() {
        stopSlide();
        steps.stop();
        spring?.dispose();
""")

sub("""        if (faded) {
            takeOver();
            spring?.stop();
            return;
        }
        const rate = now ? now.velocity : (spring?.velocity ?? 0);
        spring?.stop();
""", """        if (faded) {
            takeOver();
            steps.stop();
            return;
        }
        const rate = now ? now.velocity : (spring?.velocity ?? 0);
        steps.stop();
""")

sub("""        if (faded) spring?.stop();
        else settle(rung, "rung");""", """        if (faded) steps.stop();
        else settle(rung, "rung");""")

sub("""    function beginDrag(event: PointerEvent) {
        takeOver();
        spring?.stop();
""", """    function beginDrag(event: PointerEvent) {
        takeOver();
        steps.stop();
""")

sub("""                    stopSlide();
                    spring?.stop();
                    held.value = null;
                    t.value = rung;""", """                    stopSlide();
                    steps.stop();
                    held.value = null;
                    t.value = rung;""")

sub("""        stopFade();
        spring?.dispose();
        spring = null;
        floorSpring?.dispose();""", """        stopFade();
        steps.stop();
        floorSteps.stop();
        spring?.dispose();
        spring = null;
        floorSpring?.dispose();""")
assert "spring?.stop()" not in s and ".play(" not in s
use.write_text(s)

travel = tree / "src/components/sheet/detents/travel.ts"
s = travel.read_text()
sub("""import { SpringProgress } from "@mkbabb/keyframes.js";
import type { SidePlacement } from "../motion";
""", """import { SpringProgress } from "@mkbabb/keyframes.js";
import { frameStep } from "../../../composables/motion/spring/exitClock";
import type { SidePlacement } from "../motion";
""")
sub("""/**
 * Plays one leg on the page's frames where there is no box to hand the compositor (the
 * engine on its own): the same path, handed to `frame` as a progress on each frame, the
 * first frame's as `playTravel`'s. Calls `done` on the frame that reaches the end.
 */
export function playPath(leg: TravelLeg, frame: (q: number) => void, done: () => void): Travel {
    const path = samplePath(leg);
    const end = (path.q.length - 1) * STEP_MS;
    let origin = leg.from > 0 ? performance.now() : null;
    let ms = 0;
    let raf = 0;
    let stopped = false;
    let held = false;
    const tick = (time: number) => {
        raf = 0;
        if (stopped || held) return;
        origin ??= time - FIRST_FRAME_MS;
        ms = Math.min(end, Math.max(0, time - origin));
        frame(pathAt(path, ms, false).q);""", """/**
 * Plays one leg on the page's frames where there is no box to hand the compositor (the
 * engine on its own): the same path, handed to `frame` as a progress on each frame, the
 * first frame's as `playTravel`'s. Each later frame covers its interval held to one 30 Hz
 * frame (`frameStep`), as the engine's spring does. Calls `done` on the frame that reaches
 * the end.
 */
export function playPath(leg: TravelLeg, frame: (q: number) => void, done: () => void): Travel {
    const path = samplePath(leg);
    const end = (path.q.length - 1) * STEP_MS;
    // The last frame's time, or null before a leg from past the edge has painted its first.
    let last = leg.from > 0 ? performance.now() : null;
    let ms = 0;
    let raf = 0;
    let stopped = false;
    let held = false;
    const tick = (time: number) => {
        raf = 0;
        if (stopped || held) return;
        ms = Math.min(end, last === null ? FIRST_FRAME_MS : ms + frameStep(time, last));
        last = Math.max(time, last ?? time);
        frame(pathAt(path, ms, false).q);""")
sub("""            // Not before its first frame, as `playTravel`'s.
            if (stopped || held || origin === null) return false;""", """            // Not before its first frame, as `playTravel`'s.
            if (stopped || held || last === null) return false;""")
travel.write_text(s)
print("ok")
