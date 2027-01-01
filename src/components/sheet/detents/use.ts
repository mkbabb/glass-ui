// The sheet's detent engine — one spring, one scalar, one writer.
//
// A detent is a SIZE, not a translate. The scalar `t` is the fraction of the anchored
// axis the sheet occupies (0 = dismissed, 1 = the whole viewport), the stylesheet reads
// it as `block-size: calc(var(--detent-t) * 100dvh)`, and everything else falls out:
// the actions sit on the visible edge at every rung, `0` is a legal rung so a
// drag-to-dismiss has somewhere to land, the frost samples a stationary box, and the
// span a drag maps against is the VIEWPORT — a constant, so the gesture needs no
// `getBoundingClientRect` on any path at all.
//
// THE OPEN AND THE CLOSE ARE A SLIDE, not a resize. The box takes the size it will rest
// at (`size`) and slides in from past its edge, or out past it at the size it stands at,
// by a transform the compositor runs (`travel.ts`), with its head and its actions where
// they rest; the scrim fades on the same clock. Script moves the box only while a finger
// holds it, and on a rung change, where the box takes a new size. The engine on its own,
// with no box handed to it, runs the same path through the scalar on the page's frames.
//
// A SHEET THAT GROWS out of what was pressed (`SheetSlide.grows`) has neither slide. The box
// stands at its stop from the first frame and `_shared/overlay/grow-away.ts` uncovers it and
// takes it back; the rungs, the drag and a release past the last of them stay the engine's.
//
// THE SCRIM'S FLOOR. Below it the scrim scales with the scalar down to 0, so it fades
// in as the sheet comes in and out as it leaves. Coming in it is the lowest rung, until
// the box first reaches it; leaving it is the lower of that rung and where the box
// stood; between the two it is 0 and the scrim is the law. A host can set a lower rung
// while the sheet comes in (a body that lays out late fits the ladder to its height):
// the floor never takes it in one frame, or the dim would step, but lowers to it on the
// rung leg's spring. A slide carries the floor's path in its own keyframes, and a box
// the script takes from a slide (a finger, a rung write) takes the floor where the
// slide had it.
//
// A PRESS holds a slide where it stands until the press ends or becomes the drag, then
// the open runs on from there: a control the slide carries is where the click that
// follows the press finds it, and a drag starts from the point pressed. A rung written under the press waits for it to end, and
// the open then runs on toward that rung.
//
// THE HOST CLOSES. A release toward the edge asks the host to close, and the sheet leaves
// when the dialog's open state turns false. A host that keeps it open in its answer sees
// it spring back to the rung it left, at once; a close that comes later leaves from there.
//
// The scalar is a Vue ref bound through the render, not an inline style written onto a
// live-resolved element. That is not a preference: the shipped engine wrote onto a root
// it re-resolved every frame precisely because reka forwards its content through a
// `<Presence>` swap, and the whole model↔paint sever class exists downstream of that
// choice. Bound through the render there is no element to lose.
//
// REGISTERS, read from the canon at construction and never as a literal: open and close
// are room-sized growth (`bloom`), rung-to-rung travel is coordinated travel (`dock`).
// A leg change starts from the live `(value, velocity)`, so the trajectory stays
// continuous across the register change, a slide's included.
//
// REDUCED MOTION: the box lands on its rung at once, and the sheet fades in and out
// instead, over the travel row's exit clock held to at most 150 ms, on `--exit-curve`,
// as a sliding sheet does. The box holds where it stands while it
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
    type ExitClock,
} from "../../../composables/motion/spring/exitClock";
import { LANDING_DAMPING, landingVelocity } from "../../../composables/motion/spring/landing";
import { springPreset } from "../../../composables/motion/spring/springPresets";
import { nearestRung, resolveRelease } from "./projection";
import {
    canTravel,
    peakOf,
    playPath,
    playTravel,
    trackOf,
    type Track,
    type Travel,
    type TravelParts,
} from "./travel";
import type { SidePlacement } from "../motion";

/** The two legs, each naming the canon row it rides. */
const LEG_PRESET = { travel: "bloom", rung: "dock" } as const;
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

export interface UseSheetDetentsOptions {
    /** The reka root's open state. */
    open: Readonly<Ref<boolean>>;
    /** The anchored edge — decides the drag axis and its toward-open sign. */
    side: () => SidePlacement;
    /** The ascending, non-empty detent ladder. */
    ladder: () => readonly number[];
    /** The active rung (`v-model:detent`); the engine writes the settled rung back. */
    detent: Ref<number | null>;
    /** Ask the host to close (routes through the consumer's `v-model:open`). */
    requestClose: () => void;
}

export interface UseSheetDetentsReturn {
    /** The live size fraction. Bound as `--detent-t`; also the scrim's input. While the
     *  sheet slides in or out it is the size the box rests at, and the slide is the
     *  transform's; on its own, with no box to slide, it is how much of that box is in. */
    t: Readonly<Ref<number>>;
    /** The fraction the box is sized at: the size it holds while it slides, else `t`. */
    size: Readonly<Ref<number>>;
    /** The sheet's opacity while it fades in or out under reduced motion; null otherwise. */
    opacity: Readonly<Ref<number | null>>;
    /** Mount hold — true until the close has run: the slide out past the edge, or the
     *  fade out under reduced motion. */
    present: Readonly<Ref<boolean>>;
    /** True while a pointer drag is in flight. */
    dragging: Readonly<Ref<boolean>>;
    /** Settle to the nearest rung (the keyboard + external-write seam). */
    snapTo(fraction: number): void;
    /** Bind on the sheet root; decides for itself whether the press is a drag. */
    onPointerdown(event: PointerEvent): void;
}

/** What the sheet hands the engine beside its options: the elements the open and the
 *  close slide (null where nothing slides; without them a leg lands at once), and the
 *  scrim's opacity at a scalar and a floor, for the slide's fade. Not part of the
 *  package's surface: `SheetContent` imports it from this module. */
export interface SheetSlide {
    parts: () => TravelParts | null;
    scrim: (t: number, floor: number) => number;
    /** A node in the tree the sheet is drawn in, where the fade's clock is read. */
    within?: () => Node | null;
    /** The sheet opens out of what was pressed and closes into it, by its caller. */
    grows?: () => boolean;
    /** A sheet that grows, asked for again while it slid out, is back at its stop. */
    arrived?: () => void;
}

/** The engine with the sheet's slide, and the scrim's floor: below it the scrim scales
 *  with `t` down to 0; 0 once the sheet is up. While a slide runs, its keyframes carry
 *  the floor. */
export interface SheetSlideReturn extends UseSheetDetentsReturn {
    floor: Readonly<Ref<number>>;
    /** Whether this close, or this open, is the engine's own in a sheet that grows: a release
     *  toward the edge, or a slide that is running. */
    slides(): boolean;
    /** A sheet that grows is back in what was pressed: let the box go. */
    drop(): void;
}

/** Controls own their gestures; a drag never starts on one. A slider is a control
 *  with a drag of its own (it takes the press itself, and reka captures the pointer
 *  on it), so a press anywhere on it belongs to the slider: without these
 *  the sheet took pointer capture from it and a handle could not be dragged. An option
 *  is picked by its click, and capture retargets the pointerup and the click to the
 *  sheet, so an option row inside the sheet selected nothing under a pointer. A control in
 *  the header is the control's too: a button there (a Clear, a close) pressed nothing. */
const INTERACTIVE =
    'button, a[href], input, select, textarea, [contenteditable=true], [role="slider"], [data-slot="slider"], [role="option"]';
/** The grip: a slider, and the one control a press on which drags the sheet. */
const GRIP = '[data-slot="sheet-detent-handle"]';
/** The two surfaces that drag at any scroll: the grip, and the header off its controls. */
const DRAG_HANDLES = `${GRIP}, [data-slot="dialog-header"]`;

/** Whether a press is on a control other than the grip, looked for along the event's
 *  composed path up to the sheet: at the sheet, a press on a control inside a component's
 *  open shadow root has the component for its target, not the control. */
function onControl(event: Event, sheet: EventTarget): boolean {
    let control = false;
    for (const node of event.composedPath()) {
        if (node === sheet) break;
        if (!(node instanceof Element)) continue;
        if (node.matches(GRIP)) return false;
        if (node.matches(INTERACTIVE)) control = true;
    }
    return control;
}

/** Whether a press is on a native select, looked for as `onControl` looks. */
function onSelect(event: Event, sheet: EventTarget | null): boolean {
    for (const node of event.composedPath()) {
        if (node === sheet) break;
        if (node instanceof HTMLSelectElement) return true;
    }
    return false;
}

/** How far a press moves along the sheet's axis before it is the sheet's drag, in px. Short
 *  of it the press is a tap: the sheet holds its rung and takes no pointer capture, so the
 *  click reaches what was pressed (a label, a row, a cell) under a mouse, a pen or a finger. */
const DRAG_SLOP_PX = 6;
/** A release this long after the finger's last move is one from still, ms. */
const HELD_MS = 80;

/** Toward-open is a sign on one axis; a `bottom` sheet opens as the pointer rises. */
function axisCoord(side: SidePlacement, event: PointerEvent): number {
    switch (side) {
        case "bottom":
            return -event.clientY;
        case "top":
            return event.clientY;
        case "left":
            return event.clientX;
        case "right":
            return -event.clientX;
    }
}

/**
 * One fraction of travel in pixels. `t` is a fraction OF THE VIEWPORT, so the span is
 * the viewport — constant for the gesture, identical at every rung, and never measured
 * off a box that the gesture is itself resizing.
 */
function dragSpan(side: SidePlacement): number {
    if (typeof window === "undefined") return 1;
    const px = side === "left" || side === "right" ? window.innerWidth : window.innerHeight;
    return px || 1;
}

/**
 * Whether a press inside the body may drag the sheet. It may when the body is already
 * at its leading edge — the iOS contract: pull a settled list and the sheet follows,
 * pull a scrolled one and the list scrolls.
 */
function scrollIsAtLeadingEdge(from: EventTarget | null, root: HTMLElement): boolean {
    let node = from instanceof Element ? from : null;
    while (node && node !== root) {
        if (node.scrollHeight > node.clientHeight && node.scrollTop > 0) return false;
        node = node.parentElement;
    }
    return true;
}

export function useSheetDetents(
    options: UseSheetDetentsOptions,
): UseSheetDetentsReturn {
    const { t, size, opacity, present, dragging, snapTo, onPointerdown } =
        useSheetSlide(options, null);
    return { t, size, opacity, present, dragging, snapTo, onPointerdown };
}

/** The engine as the sheet runs it: `useSheetDetents` with the slide, and the floor. */
export function useSheetSlide(
    options: UseSheetDetentsOptions,
    sheet: SheetSlide | null,
): SheetSlideReturn {
    const { open, side, ladder, detent, requestClose } = options;

    const t = ref(0);
    // The size the box holds while it slides, or null when the box is the scalar.
    const held = ref<number | null>(null);
    const size = computed(() => held.value ?? t.value);
    const present = ref(open.value);
    const dragging = ref(false);
    const opacity = ref<number | null>(null);
    // Where the running fade heads, or null when none runs.
    let fadeTo: 0 | 1 | null = null;
    let stopFade = () => {};

    /** Under reduced motion, fades the sheet to `to` from the opacity it shows, then calls
     *  `done`. The clock is read in the sheet's tree. A sheet not drawn yet whose tree does
     *  not resolve it (one mounted open in the render that makes the layer it is drawn in)
     *  waits at `from` for its first frame and reads it there. False where motion is not
     *  reduced or no stylesheet resolves the clock. */
    function fade(to: 0 | 1, done: () => void): boolean {
        if (!readReducedMotion() || typeof requestAnimationFrame !== "function") return false;
        const read = () => readExitClock(LEG_PRESET.travel, true, 1, sheet?.within?.());
        const clock = read();
        if (!clock && !(sheet && !sheet.parts())) return false;
        stopFade();
        const from = opacity.value ?? 1 - to;
        fadeTo = to;
        opacity.value = from;
        const end = () => {
            fadeTo = null;
            done();
        };
        const run = (at: ExitClock) =>
            (stopFade = runExitClock(at, (k) => (opacity.value = from + (to - from) * k), end));
        if (clock) {
            run(clock);
            return true;
        }
        let first = requestAnimationFrame(() => {
            first = 0;
            const late = read();
            if (late) return void run(late);
            opacity.value = to;
            end();
        });
        stopFade = () => {
            if (first) cancelAnimationFrame(first);
            first = 0;
        };
        return true;
    }

    function clearFade() {
        stopFade();
        fadeTo = null;
        opacity.value = null;
    }

    let spring: SpringProgress | null = null;
    let leg: Leg | null = null;
    let tempo = 1;

    /** The register a leg rides, tempo-scaled at construction (the CSS↔JS one clock). A
     *  speed toward `aim` is held to what lands there. A speed away from it is a turn
     *  mid-way, by the model or a refused close, and carries on through; a release drops
     *  its own before it gets here. */
    function seatSpring(
        next: Leg,
        value: number,
        velocity: number,
        aim: number,
    ): SpringProgress {
        const response = springPreset(LEG_PRESET[next]).response * tempo;
        spring?.dispose();
        spring = new SpringProgress({
            response,
            dampingFraction: LANDING_DAMPING,
            initial: value,
            initialVelocity:
                velocity * (aim - value) < 0
                    ? velocity
                    : landingVelocity(velocity, aim - value, response),
            respectReducedMotion: true,
        });
        leg = next;
        return spring;
    }

    function onFrame(value: number, { settled }: SpringProgress) {
        t.value = value;
        if (settled) arrive();
    }
    const steps = frameLoop(() => spring, onFrame);

    /** The ladder's lowest rung above 0. */
    const lowest = () => Math.min(1, ...ladder().filter((rung) => rung > 0));

    // ── the scrim's floor ─────────────────────────────────────────────────────
    const floor = ref(0);
    // Where the floor heads; it only ever lowers while the sheet comes in.
    let floorAim = 0;
    let floorSpring: SpringProgress | null = null;
    const floorSteps = frameLoop(
        () => floorSpring,
        (x, s) => (floor.value = Math.max(s.target, x)),
    );
    // The floor's path over the running slide, by the ms since it started.
    let slideFloor: Track | null = null;

    function seatFloor(value: number) {
        floorSpring?.dispose();
        floorSpring = null;
        slideFloor = null;
        floor.value = value;
        floorAim = value;
    }

    /** The floor and its rate now: the slide's path, else the spring's, else its value. */
    function floorNow(): { value: number; velocity: number } {
        if (slideFloor) return slideFloor(travel ? travel.now().ms : 0);
        if (floorSpring) return { value: floor.value, velocity: floorSpring.velocity };
        return { value: floor.value, velocity: 0 };
    }

    /** The floor's path from where it stands toward its aim, on the rung leg's spring. */
    function trackFloor(): Track {
        const { value, velocity } = floorNow();
        floorSpring?.dispose();
        floorSpring = null;
        const row = springPreset(LEG_PRESET.rung);
        return trackOf(
            value,
            velocity,
            floorAim,
            row.response * tempo,
            row.dampingFraction,
        );
    }

    /** Lowers the floor's aim to a lower lowest rung while the sheet comes in; true when
     *  it moved. */
    function aimFloor(): boolean {
        const rung = lowest();
        if (!open.value || floorAim <= 0 || rung >= floorAim) return false;
        floorAim = rung;
        return true;
    }

    /** The floor goes on toward its aim from where it stands, on the script's clock. */
    function playFloor() {
        const { value, velocity } = floorNow();
        slideFloor = null;
        floorSpring?.dispose();
        floorSpring = null;
        floor.value = value;
        if (Math.abs(value - floorAim) < 1e-4) {
            floor.value = floorAim;
            return;
        }
        const row = springPreset(LEG_PRESET.rung);
        floorSpring = new SpringProgress({
            response: row.response * tempo,
            dampingFraction: row.dampingFraction,
            initial: value,
            initialVelocity: velocity,
            respectReducedMotion: true,
        });
        floorSpring.target = floorAim;
        floorSteps.run();
    }

    // ── the slide ─────────────────────────────────────────────────────────────
    // The running slide, or the open waiting for its box to be in the document.
    let travel: Travel | null = null;
    let pending: { from: number; velocity: number } | null = null;

    /** Where a slide stands, as the scalar and its rate per second, or null when none
     *  runs. */
    function sliding(): { value: number; velocity: number } | null {
        const at = held.value ?? 0;
        if (travel) {
            const { q, velocity } = travel.now();
            return { value: q * at, velocity: velocity * at };
        }
        if (pending) return { value: pending.from * at, velocity: pending.velocity * at };
        return null;
    }

    function stopSlide() {
        releaseHold();
        pending = null;
        travel?.stop();
        travel = null;
        slideFloor = null;
    }

    /** Ends any slide where it stands and hands the box back to the scalar, and the scrim's
     *  floor to the script; returns the scalar's rate per second, or null when no slide
     *  ran. */
    function takeOver(): number | null {
        const now = sliding();
        if (slideFloor) playFloor();
        stopSlide();
        if (!now) return null;
        held.value = null;
        t.value = now.value;
        return now.velocity;
    }

    /**
     * Slides the box, at the size `at` it rests at, from `from` (0 past the edge, 1 at
     * rest) to `to`, leaving at `velocity` (progress per second). An open waits for the
     * render that puts the box in the document, which comes before the frame is painted.
     */
    function slide(to: 0 | 1, from: number, velocity: number, at: number) {
        const resized = Math.abs(at - size.value) > 1e-6;
        if (to === 1) aimFloor();
        const path = trackFloor();
        stopSlide();
        steps.stop();
        slideFloor = path;
        held.value = at;
        // The scalar is the size the box rests at, or, on its own, how much of it is in.
        t.value = sheet ? at : from * at;
        const row = springPreset(LEG_PRESET.travel);
        const leg = {
            side: side(),
            from,
            to,
            velocity,
            response: row.response * tempo,
            dampingFraction: row.dampingFraction,
            scrim: (q: number, ms: number) =>
                sheet ? sheet.scrim(q * at, path(ms).value) : 0,
        };
        const mine = { from, velocity };
        const start = (again: boolean) => {
            if (!sheet && typeof requestAnimationFrame === "function") {
                // The engine on its own has no box to slide: the path runs the scalar.
                pending = null;
                travel = playPath(leg, (q) => (t.value = q * at), () => land(to, at));
                return;
            }
            const parts = sheet?.parts() ?? null;
            if (!canTravel(parts)) {
                // The box can come in on the next frame; it is not painted before then.
                if (again && typeof requestAnimationFrame === "function") {
                    requestAnimationFrame(() => pending === mine && start(false));
                    return;
                }
                pending = null;
                land(to, at);
                return;
            }
            pending = null;
            travel = playTravel(parts, leg, () => land(to, at));
        };
        // A close from a box that keeps its size starts now. An open, and a close whose box
        // takes a new size, wait for the render that lays the box out.
        if (to === 0 && !resized) {
            start(false);
            return;
        }
        pending = mine;
        void nextTick(() => pending === mine && start(true));
    }

    /** A slide has landed: an open rests at its size, and goes on to the model's rung if
     *  it came back at another; a close lets the box go. */
    function land(to: 0 | 1, at: number) {
        if (to === 1) {
            playFloor();
            travel = null;
            held.value = null;
            t.value = at;
            const rung = seatedRung();
            if (Math.abs(rung - at) > 1e-3) settle(rung, "rung");
            else arrive();
            return;
        }
        // The close's keyframes hold their last frame until they are lifted. The plate and
        // its sampler go with the box, but a root that keeps its content mounted keeps the
        // scrim, and a fade left on it would write its 0 over every later open's dim. So
        // the close is lifted once the render that lets the box go has run. The floor is
        // seated where the next open starts it, so the scrim's own opacity is 0 too.
        const close = travel;
        travel = null;
        seatFloor(lowest());
        held.value = null;
        t.value = 0;
        present.value = false;
        if (close) void nextTick(() => close.stop());
    }

    // The floor goes once the box, the script's, first reaches it and the lowest rung.
    watch([t, floor, held], () => {
        if (!open.value || held.value !== null || floor.value <= 0) return;
        if (t.value >= Math.max(floor.value, lowest()) - 1e-3) seatFloor(0);
    });

    // ── a press that is not a drag ────────────────────────────────────────────
    // The slide a press holds, or null; the pointers whose presses hold it; the frame that
    // runs the open on once the last of them has ended; and whether a rung was written
    // while it held.
    let holding: Travel | null = null;
    const pressing = new Set<number>();
    let resume = 0;
    let heldWrite = false;

    /** Holds a slide where it stands under a press that is not the sheet's drag, until the
     *  press ends; then the open runs on from there, from rest, toward the rung the model
     *  holds then. The click that follows the press comes before the next frame. A press
     *  that finds the slide held joins the hold, a second finger or the same pointer
     *  pressing again before the open has run on, and the open runs on once the last
     *  press has ended. A press ends on its release or on its click, whichever the page
     *  sees first. A context menu or a native drag keeps both from the page, so either
     *  ends every press of the hold, unless the page cancels it: then neither opens, and
     *  the release and the click still come. A mouse's or a pen's press on a native
     *  select is not held: its menu opens on the press and keeps the release, and the
     *  choice is made in the menu, not in the box. */
    function holdSlide(event: PointerEvent, sheet: EventTarget | null) {
        const mine = travel;
        if (!mine || mine.to !== 1 || typeof window === "undefined") return;
        if (event.pointerType !== "touch" && onSelect(event, sheet)) return;
        if (holding !== mine) {
            releaseHold();
            if (!mine.hold()) return;
            holding = mine;
            addEventListener("pointerup", endPress, true);
            addEventListener("pointercancel", endPress, true);
            addEventListener("click", endPress, true);
            addEventListener("contextmenu", endPresses, true);
            addEventListener("dragstart", endPresses, true);
        }
        pressing.add(event.pointerId);
        if (resume) cancelAnimationFrame(resume);
        resume = 0;
    }

    /** A press has ended: its release, or its click, which names its pointer (a click
     *  that names none ends nothing). */
    function endPress(event: MouseEvent) {
        const id = (event as Partial<PointerEvent>).pointerId;
        if (id === undefined || !pressing.delete(id) || pressing.size > 0) return;
        resume = requestAnimationFrame(runOn);
    }

    /** A context menu or a native drag has opened: the page sees neither the release nor
     *  the click of the press it came from, and an engine may name no pointer on it, so
     *  every press ends. A page that cancels the event keeps the menu or the drag from
     *  opening, and the press's release still comes, so the event is read once its
     *  dispatch is over, after the page's own handlers. */
    function endPresses(event: Event) {
        const mine = holding;
        setTimeout(() => {
            if (event.defaultPrevented || !mine || holding !== mine) return;
            pressing.clear();
            if (!resume) resume = requestAnimationFrame(runOn);
        }, 0);
    }

    /** The last press has ended: the open goes on from where it held. */
    function runOn() {
        resume = 0;
        const mine = holding;
        const wrote = heldWrite;
        releaseHold();
        const at = held.value;
        if (!mine || travel !== mine || !at) return;
        const value = mine.now().q * at;
        if (wrote) openOn(value, 0);
        else slide(1, value / at, 0, at);
    }

    function releaseHold() {
        holding = null;
        heldWrite = false;
        pressing.clear();
        if (resume) cancelAnimationFrame(resume);
        resume = 0;
        if (typeof window === "undefined") return;
        removeEventListener("pointerup", endPress, true);
        removeEventListener("pointercancel", endPress, true);
        removeEventListener("click", endPress, true);
        removeEventListener("contextmenu", endPresses, true);
        removeEventListener("dragstart", endPresses, true);
    }

    /** The open goes on from `value`, moving at `velocity` (per second), toward the rung
     *  the model holds: a slide at that rung's size while the box is below it, so the part
     *  on screen holds and the rest of the box takes the new size past the edge; past it,
     *  the rung leg from where the box stands. */
    function openOn(value: number, velocity: number) {
        const rung = seatedRung();
        if (rung > 0 && value < rung) slide(1, value / rung, velocity / rung, rung);
        else settle(rung, "rung");
    }

    /**
     * Settle toward `fraction` on the rung leg, from the live (value, velocity): a slide
     * that is running hands its own over.
     */
    function settle(fraction: number, nextLeg: Leg) {
        const handed = takeOver();
        const live = t.value;
        const velocity = handed ?? spring?.velocity ?? 0;
        const s =
            spring && leg === nextLeg && handed === null
                ? spring
                : seatSpring(nextLeg, live, velocity, fraction);
        s.target = fraction;
        steps.run();
        if (fraction > 0) detent.value = fraction;
    }

    function snapTo(fraction: number) {
        settle(nearestRung(fraction, ladder()), "rung");
    }

    /** Whether the sheet is on its way out already. */
    function closing(): boolean {
        return fadeTo === 0 || (travel !== null && travel.to === 0);
    }

    // A release toward the edge has asked the host to close.
    let flung = false;
    const moving = () => travel !== null || pending !== null || fadeTo !== null;
    const slides = () => flung || moving();
    const grows = () => sheet?.grows?.() ?? false;

    // It is on its way back to a stop, by the slide, by the rung leg or by the fade.
    let arriving = false;
    function arrive() {
        if (!arriving || dragging.value || moving()) return;
        arriving = false;
        sheet?.arrived?.();
    }
    const shown = () => {
        opacity.value = null;
        arrive();
    };

    /** A sheet that grows stands at its stop at once; one turned round on its way back goes on
     *  to its stop from where it stands. */
    function stand(rung: number) {
        clearFade();
        stopSlide();
        seatFloor(0);
        held.value = null;
        if (t.value > 1e-4 && Math.abs(t.value - rung) > 1e-3) settle(rung, "rung");
        else t.value = rung;
    }

    /** It holds where it stands while it goes back into what was pressed. */
    function hold() {
        steps.stop();
        spring?.dispose();
        spring = null;
        leg = null;
    }

    function drop() {
        gone();
        seatFloor(lowest());
    }

    /** The end of a faded close: the scalar goes to 0 and the mount is released. */
    function gone() {
        stopSlide();
        steps.stop();
        spring?.dispose();
        spring = null;
        leg = null;
        held.value = null;
        t.value = 0;
        present.value = false;
    }

    /**
     * The close. Under reduced motion the box stays where it stands and the sheet fades
     * out, then the scalar goes to 0 and the mount is released; otherwise the box slides
     * out past its edge from where it is, at the scalar's rate per second: a running
     * leg's, else the spring's, which a release toward the edge seats at the finger's
     * speed. The box keeps the size it stands at, or, while it still grows, takes the size
     * the close's path reaches at its peak, so the rest of the growth plays as the slide's
     * rise and the box turns on the frame it stops rising.
     */
    function leave() {
        if (closing()) return;
        const now = sliding();
        const value = now ? now.value : t.value;
        // A sheet that has been up fades its scrim out from what it shows; one still coming
        // in keeps its floor.
        if (floorNow().value <= 0) seatFloor(Math.min(lowest(), Math.max(0, value)));
        const faded = fade(0, gone);
        if (faded) {
            takeOver();
            steps.stop();
            return;
        }
        const rate = now ? now.velocity : (spring?.velocity ?? 0);
        steps.stop();
        const row = springPreset(LEG_PRESET.travel);
        const peak = peakOf(value, rate, row.response * tempo, row.dampingFraction);
        const at = Math.min(1, Math.max(now ? (held.value ?? 0) : value, peak));
        if (at <= 1e-4) {
            stopSlide();
            land(0, 0);
            return;
        }
        slide(0, value / at, rate / at, at);
    }

    /**
     * A close the host refused: the sheet goes back to the rung it was seated at. Under
     * reduced motion it fades out where the finger left it and back in on that rung, as
     * it fades in and out on its open and close.
     */
    function springBack() {
        flung = false;
        const rung = seatedRung();
        const faded = fade(0, () => {
            if (!open.value) return gone();
            if (dragging.value) return clearFade();
            settle(rung, "rung");
            if (!fade(1, shown)) clearFade();
        });
        if (faded) steps.stop();
        else settle(rung, "rung");
    }

    /** The rung an open sheet seats at: the model's, else the ladder's fullest. */
    function seatedRung(): number {
        const rungs = ladder();
        const raw = detent.value;
        if (typeof raw === "number" && Number.isFinite(raw))
            return nearestRung(raw, rungs);
        return rungs[rungs.length - 1]!;
    }

    // ── the drag ──────────────────────────────────────────────────────────────
    let pointerId: number | null = null;
    let root: HTMLElement | null = null;
    let startCoord = 0;
    let startT = 0;
    let lastCoord = 0;
    let lastTime = 0;
    let velocity = 0; // fraction/s, toward-open positive
    let span = 1;
    let pressCoord = 0;
    let pressTime = 0;

    function onPointerdown(event: PointerEvent) {
        startDrag(event);
        // A press holds a slide where it stands: one that is not the sheet's drag until it
        // ends, and an armed one until it ends or becomes the drag.
        if (event.button === 0) holdSlide(event, event.currentTarget);
    }

    function startDrag(event: PointerEvent) {
        if (event.button !== 0 || pointerId !== null) return;
        const host = event.currentTarget as HTMLElement | null;
        if (!host) return;
        const from = event.target instanceof Element ? event.target : null;
        if (!from) return;
        if (onControl(event, host)) return;
        if (!from.closest(DRAG_HANDLES) && !scrollIsAtLeadingEdge(from, host)) return;

        // Armed, not yet a drag: the document hears the press out wherever it goes.
        root = host;
        pointerId = event.pointerId;
        pressCoord = axisCoord(side(), event);
        pressTime = event.timeStamp;
        const doc = host.ownerDocument;
        doc.addEventListener("pointermove", onPointermove, true);
        doc.addEventListener("pointerup", onPointerup, true);
        doc.addEventListener("pointercancel", onPointerup, true);
        if (event.pointerType === "touch") return;
        doc.addEventListener("contextmenu", onLost, true);
        doc.addEventListener("dragstart", onLost, true);
    }

    /** A context menu or a native drag keeps a mouse's or a pen's release from the page, so
     *  one the page leaves uncancelled ends the press as its release would, read once its
     *  dispatch is over, as the hold reads it. A finger's press that a menu or a drag takes
     *  ends on its `pointercancel`, and one a long press's menu leaves keeps its release. */
    function onLost(event: Event) {
        const id = pointerId;
        setTimeout(() => {
            if (event.defaultPrevented || id === null || pointerId !== id) return;
            velocity = 0;
            onPointerup({ pointerId: id } as PointerEvent);
        }, 0);
    }

    /** The press has moved past the slop: from here it is the sheet's drag, measured from
     *  the press, so the point pressed stays under the finger. */
    function beginDrag(event: PointerEvent) {
        flung = false;
        takeOver();
        steps.stop();
        dragging.value = true;
        span = dragSpan(side());
        startCoord = pressCoord;
        lastCoord = pressCoord;
        lastTime = pressTime;
        startT = t.value;
        velocity = 0;
        root?.setPointerCapture?.(event.pointerId);
    }

    function onPointermove(event: PointerEvent) {
        if (event.pointerId !== pointerId) return;
        if (!dragging.value) {
            if (Math.abs(axisCoord(side(), event) - pressCoord) < DRAG_SLOP_PX) return;
            // The move that crosses the slop is the drag's first: the sheet goes the whole way
            // from the press with it.
            beginDrag(event);
        }
        const coord = axisCoord(side(), event);
        const dt = (event.timeStamp - lastTime) / 1000;
        if (dt > 0) velocity = (coord - lastCoord) / dt / span;
        lastCoord = coord;
        lastTime = event.timeStamp;
        // The clamp floors at ZERO, not at the first rung. A drag that cannot reach the
        // dismissed position is a drag whose dismiss branch is unreachable.
        const rungs = ladder();
        const max = rungs[rungs.length - 1]!;
        t.value = Math.min(max, Math.max(0, startT + (coord - startCoord) / span));
    }

    function onPointerup(event: PointerEvent) {
        if (event.pointerId !== pointerId) return;
        const dragged = dragging.value;
        releaseDrag();
        // A press that never moved past the slop was a tap: the sheet stays where it was.
        if (!dragged) return;
        // A finger that stopped and was held there throws nothing: its last move's speed is old.
        if (event.timeStamp - lastTime > HELD_MS) velocity = 0;
        // The throw coasts on the register that will catch it, tempo-scaled with it —
        // so a consumer who slows the library slows the fling by the same factor.
        const row = springPreset(LEG_PRESET.rung);
        const target = resolveRelease(t.value, velocity, ladder(), {
            response: row.response * tempo,
            dampingFraction: row.dampingFraction,
            settleBand: row.settleBand,
        });
        // The drag wrote the scalar past the spring, so the spring is seated where the
        // finger left the sheet, moving as the finger moved: the settle, or the close,
        // runs on from there instead of from the rung the drag started at. A sheet let go at
        // its last stop, or past the rung that takes it, carries none of that speed on.
        const thrown = landingVelocity(velocity, target - t.value, row.response * tempo);
        seatSpring(target === 0 ? "travel" : "rung", t.value, thrown, target);
        if (target === 0) {
            // The host answers the close: kept, the open edge runs the leave; refused, the
            // sheet springs back from where the finger left it to the rung it left.
            flung = true;
            requestClose();
            if (open.value)
                void nextTick(() => {
                    if (open.value && !dragging.value) springBack();
                });
            return;
        }
        settle(target, "rung");
    }

    function releaseDrag() {
        if (pointerId === null || !root) return;
        if (root.hasPointerCapture?.(pointerId)) root.releasePointerCapture(pointerId);
        const doc = root.ownerDocument;
        doc.removeEventListener("pointermove", onPointermove, true);
        doc.removeEventListener("pointerup", onPointerup, true);
        doc.removeEventListener("pointercancel", onPointerup, true);
        doc.removeEventListener("contextmenu", onLost, true);
        doc.removeEventListener("dragstart", onLost, true);
        pointerId = null;
        dragging.value = false;
        root = null;
    }

    // ── the open/close edges ──────────────────────────────────────────────────
    watch(
        open,
        (isOpen) => {
            if (isOpen) {
                present.value = true;
                tempo = motionTempo();
                const rung = seatedRung();
                if (rung > 0) detent.value = rung;
                flung = false;
                if (grows() && !moving()) return stand(rung);
                arriving = grows();
                // A reopen during the close turns from where the box is, at its size, and
                // keeps the close's floor; a sheet that comes in from its edge takes the
                // lowest rung for its floor.
                const now = sliding();
                if (!now && t.value <= 1e-4) seatFloor(lowest());
                const at = now ? (held.value ?? rung) : rung;
                if (fade(1, shown) || at <= 0) {
                    stopSlide();
                    steps.stop();
                    held.value = null;
                    t.value = rung;
                    return;
                }
                clearFade();
                slide(1, now ? now.value / at : 0, now ? now.velocity / at : 0, at);
                return;
            }
            arriving = false;
            if (!present.value) return;
            releaseDrag();
            if (grows() && !slides()) return hold();
            if (t.value === 0 && !travel && !pending && fadeTo === null) {
                stopSlide();
                clearFade();
                seatFloor(0);
                t.value = 0;
                held.value = null;
                present.value = false;
                return;
            }
            leave();
        },
        { immediate: true, flush: "sync" },
    );

    // An external `v-model:detent` write on an open sheet re-snaps it — the engine owns
    // the rung math, so the model and the paint round-trip through one authority.
    watch(detent, (raw) => {
        if (!open.value || dragging.value) return;
        if (typeof raw !== "number" || !Number.isFinite(raw)) return;
        const rung = nearestRung(raw, ladder());
        const opening = (travel !== null && travel.to === 1) || pending !== null;
        const heading = travel?.to === 0 ? 0 : opening ? (held.value ?? 0) : spring?.target;
        if (heading !== undefined && Math.abs(heading - rung) <= 1e-3) return;
        // A rung written while the sheet slides in (a host that fits its rung to the body
        // as the body lays out) aims the open at it from where the box stands (`openOn`).
        // Under a press that holds the slide it waits for the press to end, so the box
        // stays where the press found it.
        const aimed = aimFloor();
        if (holding) {
            heldWrite = true;
            return;
        }
        const now = opening ? sliding() : null;
        if (now) openOn(now.value, now.velocity);
        else {
            settle(rung, "rung");
            if (aimed) playFloor();
        }
    });

    // A lower rung set while the sheet comes in, with no rung written: a slide that brings
    // it in plays again from where it stands with the floor's new path (once the press
    // ends, under a press that holds it), and under the script the floor turns to it.
    watch(lowest, () => {
        if (!aimFloor() || holding) return;
        const now = travel?.to === 1 || pending ? sliding() : null;
        const at = held.value;
        if (now && at) slide(1, now.value / at, now.velocity / at, at);
        else if (!travel) playFloor();
    });

    onScopeDispose(() => {
        releaseDrag();
        stopSlide();
        stopFade();
        steps.stop();
        floorSteps.stop();
        spring?.dispose();
        spring = null;
        floorSpring?.dispose();
        floorSpring = null;
    });

    return { t, size, opacity, floor, present, dragging, snapTo, onPointerdown, slides, drop };
}
