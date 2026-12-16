<script setup lang="ts">
import {
    computed,
    nextTick,
    onBeforeUnmount,
    onMounted,
    ref,
    useAttrs,
    useId,
    useTemplateRef,
    watch,
} from "vue";
import {
    SliderRoot,
    SliderThumb,
    SliderTrack,
    useForwardPropsEmits,
} from "reka-ui";
import { useDragVelocity } from "../../composables/dom/useDragVelocity";
import { useFrameCoalesce } from "../../composables/dom/useFrameCoalesce";
import { frameStep } from "../../composables/motion/spring/exitClock";
import { useOptionalDockContext } from "../dock/composables/dockContext";
import { useDockHold } from "../dock/composables/useDockHold";
import { resolveValueMarks } from "../_shared/field/valueDomain";
import { deepActive } from "../_shared/focus";
import { useHoldToken } from "../_shared/overlay";
import { useMotionAxis } from "../_shared/useMotionAxis";
import type { SliderProps, SliderSize, SliderVariant } from "./types";

const props = withDefaults(defineProps<SliderProps>(), {
    variant: "scrubber",
    size: "md",
    invalid: false,
    loupe: false,
});
const emits = defineEmits<{
    "update:modelValue": [value: number[] | undefined];
    valueCommit: [value: number[]];
    /** A pointer took the slider: from here to `release` the hand owns the value. */
    grab: [];
    /** The pointer let go; carries the value the hand left, already emitted. */
    release: [value: number[]];
}>();

const v = computed<SliderVariant>(() => props.variant);
const s = computed<SliderSize>(() => props.size);
const marks = computed(() =>
    resolveValueMarks(props.marks, props.min ?? 0, props.max ?? 100),
);

const delegatedProps = computed(() => {
    const {
        class: _,
        variant: __,
        size: ___,
        marks: ____,
        invalid: _____,
        motion: ______,
        valueText: _______,
        modelValue: ________,
        defaultValue: _________,
        loupe: __________,
        ...delegated
    } = props;
    // The containment law: reka's `contain` alignment clamps the thumb's value-follow
    // centre to the capsule so it can never overhang the rounded ends.
    return { ...delegated, thumbAlignment: "contain" as const };
});

const forwarded = useForwardPropsEmits(delegatedProps);

/* ── THE HAND AND THE MODEL ────────────────────────────────────────────────────────
   reka's root is driven by `own`, the value the slider paints, never by the prop
   directly. Outside a grab `own` follows `modelValue`. From the press to the release
   the hand owns it: a model written meanwhile (a playback clock) does not move the
   thumb, and the pointer's value wins. On release the slider follows the model again,
   from the value the hand left, so nothing jumps. A key step writes `own` and emits;
   the next render then returns `own` to the model, so a consumer who declines the
   step (leaves the model as it was) keeps the thumb where the model is.

   A drag streams `update:modelValue` at most once per frame, the latest value winning
   (`useFrameCoalesce`); the pending value is delivered before `valueCommit`, and
   `release` comes last. A key step (arrows, Page, Home, End) is not a drag and emits
   at once. The release listeners are bubble-phase so they run after reka's own
   pointerup (its slide end and commit); the grab is capture-phase so the press's own
   value already streams. */
const grabbed = ref(false);
const own = ref<number[]>(
    props.modelValue ?? props.defaultValue ?? [props.min ?? 0],
);
watch(
    () => props.modelValue,
    (next) => {
        if (!grabbed.value && next) own.value = next;
    },
    { deep: true },
);

const stream = useFrameCoalesce<number[]>((value) =>
    emits("update:modelValue", value),
);

/** Outside a grab, return `own` to the model the consumer holds once the render that
    carries it has run (the value just delivered, a declined step, or a clock's write). */
function followModel(): void {
    void nextTick(() => {
        if (!grabbed.value && props.modelValue) own.value = props.modelValue;
    });
}

function onRekaUpdate(next: number[] | undefined): void {
    if (!next) return;
    own.value = next;
    if (grabbed.value) {
        stream.push(next);
        return;
    }
    emits("update:modelValue", next);
    followModel();
}

function onRekaCommit(value: number[]): void {
    stream.flush();
    emits("valueCommit", value);
}

/** The pointer that took the grab. The grab ends at that pointer's release: another
 *  finger's, which the slider lets on to the page, is not its end. A grab or a release
 *  with no pointer id ends as before. */
let grabbedBy: number | null = null;

function onGrab(event: PointerEvent): void {
    if (props.disabled || event.button !== 0 || grabbed.value) return;
    grabbed.value = true;
    grabbedBy = typeof event.pointerId === "number" ? event.pointerId : null;
    emits("grab");
}

function onLetGo(event: PointerEvent): void {
    if (!grabbed.value) return;
    if (
        grabbedBy !== null &&
        typeof event.pointerId === "number" &&
        event.pointerId !== grabbedBy
    ) {
        return;
    }
    grabbedBy = null;
    stream.flush();
    grabbed.value = false;
    emits("release", [...own.value]);
    followModel();
}

/* The host-native drag hold — one owner, one acquire path. `useDockHold` attaches
   NATIVE `pointerdown`/`touchstart` on the RESOLVED host, and not because a template
   binding would be lost: reka's `<SliderRoot>` sets `inheritAttrs: false` and then
   re-merges `$attrs` by hand through `mergeProps` (SliderRoot.js:149), which CHAINS
   `onX` handlers, so a consumer `@pointerdown` does land. It lands LAST — after reka's
   own slide start — which is the one real limit: it cannot `preventDefault` ahead of
   the slide. The native listeners earn their place on three other counts:
   `pointerdown` AND `touchstart` fold onto ONE acquire, the release is window-scoped
   and survives reka's `setPointerCapture` retarget, and the acquire is
   capture-independent instant-on. `data-held` reflects THIS slider's own hand, never
   the dock's posture count. */
const sliderRootRef = useTemplateRef<{ $el: HTMLElement } | HTMLElement | null>(
    "sliderRootRef",
);

function getRootEl(): HTMLElement | null {
    const ref = sliderRootRef.value;
    if (!ref) return null;
    if (ref instanceof HTMLElement) return ref;
    return (ref.$el as HTMLElement | undefined) ?? null;
}

/* A FINGER SHOWS ITS AXIS BEFORE IT TAKES A VALUE. On a touch screen a press that lands
   on a slider is as often the start of a page scroll as a change of value. The root lets
   a scroll across the track through (`touch-action: pan-y` on a horizontal slider,
   `pan-x` on a vertical one, styles.css), and a touch or pen press is held here, before
   reka and the hold see it, until it shows its axis:
   - 10 px more along the track than across it starts the slide. The track is handed the
     press where the finger is, so the value there is set under it. A thumb is handed it
     where it landed, so it keeps its grab, and then glides to the finger (below);
   - 10 px across it first is the page's: the browser's pan cancels the pointer, and the
     slider takes nothing;
   - a release before either is a tap: reka is handed the press at the release point,
     which sets the value once, and the release then ends the slide and commits it.
   A second finger makes the touch the page's (a pinch, a two-finger scroll), not a
   choice of value. It is left to the page, and so is a press still held when it lands,
   so neither finger sets a value. A slide already under way keeps its own finger.
   A touch's target holds its pointer from the press on, so reka would slide on the
   moves of a press it never saw. The moves of a held press, and of every press left
   to the page, stop at the root, and so does the loss of its capture. The release or
   cancel that ends a press left to the page goes on to the page, which may be waiting
   for it, once the target has let the pointer go: reka ends a slide on a release only
   where its target holds the pointer, and the grab and the hand's hold each end only
   at their own pointer's release.
   While a press is held its finger is on the slider's dock, so the dock stays open
   (below, `pressHold`), and two resting fingers keep it open until the last lifts.
   A mouse press starts the slide at once, and so does a press made by script: a page's
   own touch lock holds the browser's press and hands on one of its own once it has read
   the touch (a tap's from inside its release), so that press is read already, and one
   handed on from here would be the lock's to hold again.
   The root's listeners are native, as the hold's are: Vue stamps an event at the first
   of its own listeners that sees it and skips any later one attached no earlier than
   that stamp, so a Vue capture listener here made the root's own release listeners miss
   a release that came in the millisecond the slider mounted. */
const INTENT_PX = 10;
let intent: { press: PointerEvent; target: Element; across: boolean; moved: boolean } | null =
    null;
/** The pointers left to the page. Each leaves the set when it loses its capture, after
 *  its release (at the release, if it holds none), or when it presses again. */
const stopped = new Set<number>();
/** Whether the latest press went to the page. The hold waits on it: a second finger's
 *  `touchstart` reaches the hold, which would show the hand for a page gesture. */
let leftToPage = false;
/** A finger on the slider is on its dock. While a press is held, the slider keeps its
 *  dock open with a posture hold, which does not show the hand: `data-held`, the veil
 *  and the lens wait for the slide, so a swipe opens nothing. The posture hold is
 *  given back when the press moves across or wanders, ends as a tap, or hands over
 *  to the hand's hold as the slide starts. A second finger leaves both fingers to
 *  the page, and the dock stays open under them until the last of them lifts. */
const dock = useOptionalDockContext();
const pressHold = useHoldToken(() => dock);
/** The two fingers of a press a second finger left to the page, until each lifts. */
const resting = new Set<number>();
let replaying = false;
let pressHost: HTMLElement | null = null;
const HELD_EVENTS = ["pointermove", "pointerup", "pointercancel", "lostpointercapture"] as const;

/* A finger's tap leaves the slider `:hover` in a browser that hovers, so the hover paint
   waits, keyed to the last pointer's type, until a mouse or pen moves over it again. */
const touched = ref(false);
function onMove(event: PointerEvent): void {
    if (event.pointerType !== "touch") touched.value = false;
}

function onPress(event: PointerEvent): void {
    // Only the main button takes a value, as for the grab: reka slides on any button, and
    // after a right press in WebKit no release ever comes to end that slide. On a Mac a
    // Control-click is the secondary click, and its context menu takes the release too.
    if (event.button > 0 || (event.ctrlKey && /Mac|iPhone|iPad|iPod/.test(navigator.platform))) {
        event.stopPropagation();
        return;
    }
    touched.value = event.pointerType === "touch";
    stopped.delete(event.pointerId);
    leftToPage = false;
    const finger = event.pointerType === "touch" || event.pointerType === "pen";
    if (replaying || !finger || props.disabled || !event.isTrusted) {
        onGrab(event);
        return;
    }
    // Nothing else below the root sees the press while it is held, the root's own
    // listeners included. reka prevents the default of each press it takes, but it takes
    // a copy of this one, so the browser's press is prevented here: its default is the
    // mouse events a touch sends after it, and the hover they leave on the slider.
    event.stopImmediatePropagation();
    event.preventDefault();
    if (!(event.target instanceof Element)) return;
    if (intent || grabbed.value) {
        leaveToPage(event.pointerId);
        return;
    }
    // A finger beside two resting ones is read on its own, and the dock's hold is its.
    resting.clear();
    intent = {
        press: event,
        target: nearestThumb(event) ?? event.target,
        across: false,
        moved: false,
    };
    listenForIntent(true);
    pressHold.acquire();
}

/** On a thumb's target, the thumb nearest the press along the track. Under a coarse
 *  pointer each thumb's target is the touch floor wide (styles.css), so two ends of a
 *  range set close share some of it, and the later end's target lies over the earlier
 *  end. The finger takes the end it is nearer. Anywhere else, nothing: the track's
 *  press stays the track's. */
function nearestThumb(event: PointerEvent): Element | null {
    const target = event.target;
    if (!(target instanceof Element) || !target.closest(".slider-thumb")) return null;
    const vertical = props.orientation === "vertical";
    const at = vertical ? event.clientY : event.clientX;
    let nearest: Element | null = null;
    let least = Infinity;
    for (const thumb of getRootEl()?.querySelectorAll(".slider-thumb") ?? []) {
        const box = thumb.getBoundingClientRect();
        const centre = vertical ? box.top + box.height / 2 : box.left + box.width / 2;
        const off = Math.abs(at - centre);
        if (off < least) {
            least = off;
            nearest = thumb;
        }
    }
    return nearest;
}

/** A second finger: it goes to the page, with the press it found still held. The two
 *  rest on the dock, and the window hears each one's end (`onIntentEnd`). */
function leaveToPage(pointerId: number): void {
    stopped.add(pointerId);
    leftToPage = true;
    if (!intent) return;
    stopped.add(intent.press.pointerId);
    resting.add(intent.press.pointerId).add(pointerId);
    intent = null;
}

function onHeldPointer(event: PointerEvent): void {
    if (replaying) return;
    const id = event.pointerId;
    const g = glide;
    if (g && id === g.pointerId) {
        if (event.type !== "pointermove") {
            stopGlide();
            return;
        }
        g.x = event.clientX;
        g.y = event.clientY;
        event.stopImmediatePropagation();
        return;
    }
    if (id !== intent?.press.pointerId && !stopped.has(id)) return;
    if (event.type === "pointerup" || event.type === "pointercancel") {
        // The page hears the end. With the capture let go, reka ends no slide on it;
        // with no capture to lose, the pointer leaves the set here.
        const target = event.target;
        if (target instanceof Element && target.hasPointerCapture(id)) {
            target.releasePointerCapture(id);
        } else {
            stopped.delete(id);
        }
        return;
    }
    event.stopImmediatePropagation();
    if (event.type === "lostpointercapture") stopped.delete(id);
}

/* THE THUMB GLIDES TO THE FINGER. When a thumb's slide starts, the finger is 10 px or
   more past the point it took the thumb at. The thumb closes that gap on the fast clock
   (`--duration-fast`), an even share each frame, rather than all of it in one: an even
   share is the least the thumb need move past the finger in any frame. Until the gap is
   closed the root stops the finger's own moves and hands reka one each frame, at the
   finger's point less the part of the gap still open. The finger's travel closes it as
   well, by the time the finger has gone three gaps on, so a quick slide does not leave
   the thumb behind. A release meanwhile ends the slide where the thumb is and commits
   the value it shows. The clock steps by `frameStep`, as glass's other clocks do. */
interface Glide {
    target: Element;
    pointerId: number;
    pointerType: string;
    isPrimary: boolean;
    /** The finger's latest point. */
    x: number;
    y: number;
    /** The gap at the slide's start: the finger's point less the press point. */
    gapX: number;
    gapY: number;
    /** The finger's place along the track at the start, and the travel that closes the gap. */
    from: number;
    reach: number;
    ms: number;
    elapsed: number;
    last: number;
    /** How much of the gap is closed, from 0 to 1. */
    k: number;
    frame: number;
}
let glide: Glide | null = null;

const msOf = (duration: string): number =>
    duration.trim().endsWith("ms") ? parseFloat(duration) : parseFloat(duration) * 1000;

function startGlide(target: Element, press: PointerEvent, at: PointerEvent): void {
    const vertical = props.orientation === "vertical";
    const gapX = at.clientX - press.clientX;
    const gapY = at.clientY - press.clientY;
    stopGlide();
    glide = {
        target,
        pointerId: press.pointerId,
        pointerType: press.pointerType,
        isPrimary: press.isPrimary,
        x: at.clientX,
        y: at.clientY,
        gapX,
        gapY,
        from: vertical ? at.clientY : at.clientX,
        reach: 3 * Math.abs(vertical ? gapY : gapX),
        ms: pressHost ? msOf(getComputedStyle(pressHost).getPropertyValue("--duration-fast")) : 0,
        elapsed: 0,
        last: performance.now(),
        k: 0,
        frame: requestAnimationFrame(glideFrame),
    };
}

function glideFrame(now: number): void {
    const g = glide;
    if (!g) return;
    g.elapsed += frameStep(now, g.last);
    g.last = Math.max(now, g.last);
    const travel = Math.abs((props.orientation === "vertical" ? g.y : g.x) - g.from);
    const byClock = g.ms > 0 ? g.elapsed / g.ms : 1;
    const byTravel = g.reach > 0 ? travel / g.reach : 1;
    g.k = Math.min(1, Math.max(g.k, byClock, byTravel));
    const open = 1 - g.k;
    replaying = true;
    try {
        g.target.dispatchEvent(
            new PointerEvent("pointermove", {
                bubbles: true,
                cancelable: true,
                composed: true,
                pointerId: g.pointerId,
                pointerType: g.pointerType,
                isPrimary: g.isPrimary,
                clientX: g.x - g.gapX * open,
                clientY: g.y - g.gapY * open,
                buttons: 1,
            }),
        );
    } finally {
        replaying = false;
    }
    if (g.k < 1) g.frame = requestAnimationFrame(glideFrame);
    else glide = null;
}

function stopGlide(): void {
    if (glide) cancelAnimationFrame(glide.frame);
    glide = null;
}

function listenForIntent(on: boolean): void {
    if (typeof window === "undefined") return;
    window.removeEventListener("pointermove", onIntentMove, true);
    window.removeEventListener("pointerup", onIntentEnd, true);
    window.removeEventListener("pointercancel", onIntentEnd, true);
    if (!on) return;
    window.addEventListener("pointermove", onIntentMove, true);
    window.addEventListener("pointerup", onIntentEnd, true);
    window.addEventListener("pointercancel", onIntentEnd, true);
}

/** Hands reka, the hold and the grab the held press, at `at`'s point. */
function takeHeldPress(at: PointerEvent): Element | null {
    const held = intent;
    intent = null;
    listenForIntent(false);
    if (!held) return null;
    const { press } = held;
    replaying = true;
    try {
        held.target.dispatchEvent(
            new PointerEvent("pointerdown", {
                bubbles: true,
                cancelable: true,
                composed: true,
                pointerId: press.pointerId,
                pointerType: press.pointerType,
                isPrimary: press.isPrimary,
                clientX: at.clientX,
                clientY: at.clientY,
                screenX: at.screenX,
                screenY: at.screenY,
                width: press.width,
                height: press.height,
                pressure: press.pressure,
                button: 0,
                buttons: 1,
            }),
        );
    } finally {
        replaying = false;
    }
    // After the hand's hold has taken the dock, so the dock is never left unheld.
    pressHold.release();
    return held.target;
}

function onIntentMove(event: PointerEvent): void {
    const held = intent;
    if (!held || event.pointerId !== held.press.pointerId || held.across) return;
    const dx = Math.abs(event.clientX - held.press.clientX);
    const dy = Math.abs(event.clientY - held.press.clientY);
    const [along, across] = props.orientation === "vertical" ? [dy, dx] : [dx, dy];
    if (along - across >= INTENT_PX) {
        const onThumb = held.target.closest(".slider-thumb") !== null;
        takeHeldPress(onThumb ? held.press : event);
        // Once reka has the press the thumb holds the pointer, and glides to the finger.
        if (onThumb && held.target.hasPointerCapture(event.pointerId)) {
            startGlide(held.target, held.press, event);
        }
        return;
    }
    if (across >= INTENT_PX) held.across = true;
    if (Math.max(dx, dy) >= INTENT_PX) held.moved = true;
}

function onIntentEnd(event: PointerEvent): void {
    if (resting.delete(event.pointerId)) {
        if (resting.size > 0) return;
        listenForIntent(false);
        pressHold.release();
        return;
    }
    const held = intent;
    if (!held || event.pointerId !== held.press.pointerId) return;
    if (event.type === "pointerup" && !held.moved) {
        const before = own.value.join();
        const target = takeHeldPress(event);
        // Where no target holds the pointer at the release, reka ends no slide, and the
        // release may never pass the root: an element above the slider that took the
        // pointer at the press is its target. So the tap commits and lets go here.
        if (target && !target.hasPointerCapture(event.pointerId)) {
            if (own.value.join() !== before) onRekaCommit([...own.value]);
            onLetGo(event);
        }
        return;
    }
    stopped.add(held.press.pointerId);
    intent = null;
    listenForIntent(false);
    pressHold.release();
}

onMounted(() => {
    pressHost = getRootEl();
    pressHost?.addEventListener("pointerdown", onPress, true);
    for (const type of HELD_EVENTS) pressHost?.addEventListener(type, onHeldPointer, true);
    // After the press's own listener, so a finger held for its axis marks nothing until
    // its press is handed on.
    pressHost?.addEventListener("pointerdown", onTravelPress, true);
    pressHost?.addEventListener("pointermove", onTravelMove, { capture: true, passive: true });
    pressHost?.addEventListener("transitionend", onTravelEnd);
    pressHost?.addEventListener("transitioncancel", onTravelEnd);
    window.addEventListener("pointerup", onTravelRelease, true);
    window.addEventListener("pointercancel", onTravelRelease, true);
});

onBeforeUnmount(() => {
    pressHost?.removeEventListener("pointerdown", onPress, true);
    for (const type of HELD_EVENTS) pressHost?.removeEventListener(type, onHeldPointer, true);
    pressHost?.removeEventListener("pointerdown", onTravelPress, true);
    pressHost?.removeEventListener("pointermove", onTravelMove, true);
    pressHost?.removeEventListener("transitionend", onTravelEnd);
    pressHost?.removeEventListener("transitioncancel", onTravelEnd);
    window.removeEventListener("pointerup", onTravelRelease, true);
    window.removeEventListener("pointercancel", onTravelRelease, true);
    pressHost = null;
    intent = null;
    listenForIntent(false);
    stopGlide();
    resting.clear();
    stopped.clear();
});

// A disabled slider takes no hold: a press on it changes nothing it shows or reports.
const { isHeld } = useDockHold(getRootEl, {
    enabled: () => !props.disabled && intent === null && !leftToPage,
});

/* A PRESS LEAVES NO RING. reka focuses a thumb from script on a press, and both engines
   match a script focus as `:focus-visible` unless a mouse focused something just before
   it, so a released mouse, pen or touch press left the keyboard ring on the track, and on
   each end of a range. A thumb a press focused is focused again with `focusVisible:
   false`: once reka's own `pointerdown` has run (`onPointerDown`, below), and whenever
   focus moves while the hand holds the slider, as when a range's two ends cross. The
   first key on that thumb asks for the ring again, since Chromium keeps a focus taken
   with `focusVisible: false` unringed through later keys. */
const KEYS_WITHOUT_RING = new Set(["Shift", "Control", "Alt", "Meta", "Tab"]);
let pressFocused: HTMLElement | null = null;
let refocusing = false;

function refocus(thumb: HTMLElement, focusVisible: boolean): void {
    refocusing = true;
    try {
        thumb.blur();
        thumb.focus({ preventScroll: true, focusVisible });
    } finally {
        refocusing = false;
    }
}

function quietPressFocus(target: EventTarget | null): void {
    if (refocusing || !(target instanceof HTMLElement)) return;
    if (!target.matches(".slider-thumb") || !getRootEl()?.contains(target)) return;
    if (!target.matches(":focus-visible")) return;
    pressFocused = target;
    refocus(target, false);
}

function onFocusIn(event: FocusEvent): void {
    if (grabbed.value) quietPressFocus(event.target);
}

function onKeyDownCapture(event: KeyboardEvent): void {
    if (STEP_KEYS.has(event.key)) markTravel();
    const thumb = pressFocused;
    if (!thumb || KEYS_WITHOUT_RING.has(event.key)) return;
    pressFocused = null;
    if (deepActive() === thumb && !thumb.matches(":focus-visible")) {
        refocus(thumb, true);
    }
}

/* THE GRAB IS TAKEN AT THE PRESS. With `contain` alignment reka 2.10 records
   the thumb's grab offset, `clientX − thumb.left`, on the FIRST `pointermove` of a
   thumb drag rather than at the press, so the offset carries that first move's travel
   and the thumb trails the pointer by it for the whole drag (4 px per 4 px step,
   measured). This handler runs after reka's own `pointerdown` (the merged `onX` chain
   lands last, above), once the thumb holds the pointer capture, and hands reka one
   `pointermove` at the press point: the offset is then the true grab, the value does
   not move, and every later move tracks the pointer 1:1 on the same frame. */
function onPointerDown(event: PointerEvent): void {
    quietPressFocus(deepActive());
    const thumb = (event.target as Element | null)?.closest?.<HTMLElement>(".slider-thumb");
    if (!thumb || !thumb.hasPointerCapture(event.pointerId)) return;
    thumb.dispatchEvent(
        new PointerEvent("pointermove", {
            bubbles: true,
            clientX: event.clientX,
            clientY: event.clientY,
            pointerId: event.pointerId,
            pointerType: event.pointerType,
            isPrimary: event.isPrimary,
        }),
    );
}

const loupeRef = useTemplateRef<HTMLElement>("loupeRef");

/* The velocity bridge. The loupe reads its registered velocity term `--flex-vel` to
   back off during a fast throw. It writes on the resolved host during the drag window
   only, and its rAF tears down on release. The loupe is mirrored because it is
   teleported out of the host's inheritance. */
const motionAxis = useMotionAxis(() => props.motion);
useDragVelocity({
    host: () => (motionAxis.armed.value ? getRootEl() : null),
    mirror: () => loupeRef.value,
    axis: () => (props.orientation === "vertical" ? "y" : "x"),
});

// ── The FOCUS VEIL mount (glass/focus-veil.css) ──────────────────────────────────
// With `loupe` set, while this slider is held the world behind it frosts and the
// slider stays crisp. Without it nothing outside the control changes on a grasp. The
// centre is VIEWPORT-space, so it is written whenever the control moves against the
// viewport — never per frame. A slider does not move under its OWN drag, so the drag
// loop stays layout-read-free; a PAGE SCROLL during a live hold does move it, and a
// centre taken once would leave the pool burning a hole where the control no longer
// is. The re-take rides a capture-phase `scroll` listener on `window` — `scroll` does
// not bubble from a scroller, capture still reaches it, so one listener covers every
// scroller.
//
// The veil and the lens open with the hold and stay through their own release fades,
// closing when those end (at once where motion is reduced and no fade runs). NOT ON
// THE SPECTRUM VARIANT: that recipe de-glasses its range on purpose, and its held read
// is its thumb halo.
const focusVeilRef = useTemplateRef<HTMLElement>("focusVeilRef");
const veiled = ref(false);
watch(isHeld, async (held) => {
    if (held) {
        if (props.loupe && v.value !== "spectrum") veiled.value = true;
        return;
    }
    if (!veiled.value) return;
    await nextTick();
    const fades = [focusVeilRef.value, loupeRef.value].flatMap(
        (el) => el?.getAnimations?.() ?? [],
    );
    await Promise.allSettled(fades.map((fade) => fade.finished));
    if (!isHeld.value) veiled.value = false;
});

function writeVeilCentre(): void {
    const host = getRootEl();
    const veil = focusVeilRef.value;
    if (!host || !veil) return;
    const rect = host.getBoundingClientRect();
    veil.style.setProperty(
        "--veil-x",
        `${((rect.left + rect.width / 2) / window.innerWidth) * 100}%`,
    );
    veil.style.setProperty(
        "--veil-y",
        `${((rect.top + rect.height / 2) / window.innerHeight) * 100}%`,
    );
    veil.style.setProperty("--glass-focus-veil-core-x", `${rect.width / 2}px`);
    veil.style.setProperty("--glass-focus-veil-core-y", `${rect.height / 2}px`);
}

// ── The LOUPE (slider/styles.css) ────────────────────────────────────────────────
// The lens organ over the scrub site. Its geometry is measured ONCE per grasp — the
// track's own box and the viewport point it hangs from — and the per-value write is
// two custom properties, no layout read. `--loupe-x` is the value point in TRACK
// coordinates, the thumb's centre on the lane (`d/2 + p·(track − d)`, styles.css THE
// LANE), and the lens fill ends at the thumb's trailing edge, as the real fill does
// (at `p·track` both would sit off the thumb): the clone is laid out at 3× and
// transformed down by k/3, so
// `LENS/2 − k·x` puts that point dead centre at every k (the two scales cancel).
// Horizontal only: a vertical scrubber's finger does not occlude its own value point.
// THE ONE PREDICATE. It opens only when the host sets `loupe`. Scrubber-only comes
// free, because `veiled` opens only for the scrubber, so the spectrum is excluded there
// and nowhere else; horizontal-only is the stated occlusion rule. Nothing downstream
// re-tests either.
const loupeTrackW = ref(0);
let loupeThumbD = 0;
const loupeShown = computed(
    () => veiled.value && props.orientation !== "vertical",
);

/** A value's place between min and max, from 0 to 1. */
function fractionOf(value: number): number {
    const min = props.min ?? 0;
    const max = props.max ?? 100;
    if (max === min) return 0;
    return Math.min(1, Math.max(0, (value - min) / (max - min)));
}

function valueFraction(): number {
    const values = own.value;
    return fractionOf(values[values.length - 1] ?? props.min ?? 0);
}

function writeLoupeGeometry(): void {
    const host = getRootEl();
    const lens = loupeRef.value;
    if (!host || !lens) return;
    const track = host.querySelector<HTMLElement>(".slider-track");
    if (!track) return;
    const rect = track.getBoundingClientRect();
    // The thumb's layout diameter: `offsetWidth`, so the held press scale never reaches it.
    loupeThumbD = host.querySelector<HTMLElement>(".slider-thumb")?.offsetWidth ?? 0;
    loupeTrackW.value = rect.width;
    lens.style.setProperty("--loupe-track-w", `${rect.width}px`);
    lens.style.setProperty("--loupe-left", `${rect.left + rect.width / 2}px`);
    lens.style.setProperty("--loupe-top", `${rect.top}px`);
}

function writeLoupeValue(): void {
    const lens = loupeRef.value;
    if (!lens || !loupeTrackW.value) return;
    const d = loupeThumbD;
    const x = d / 2 + valueFraction() * (loupeTrackW.value - d);
    lens.style.setProperty("--loupe-x", `${x}px`);
    lens.style.setProperty("--loupe-fill-w", `${(x + d / 2) * 3}px`);
}

function trackViewport(on: boolean): void {
    if (typeof window === "undefined") return;
    // Remove-then-add is idempotent: a re-grab mid-release must not leave two.
    window.removeEventListener("scroll", onViewportMove, true);
    if (on)
        window.addEventListener("scroll", onViewportMove, {
            passive: true,
            capture: true,
        });
}

function onViewportMove(): void {
    writeVeilCentre();
    writeLoupeGeometry();
}

watch(veiled, async (open) => {
    if (!open) {
        trackViewport(false);
        return;
    }
    await nextTick();
    writeVeilCentre();
    writeLoupeGeometry();
    writeLoupeValue();
    trackViewport(true);
});
watch(
    own,
    () => {
        if (veiled.value) writeLoupeValue();
    },
    { deep: true },
);
onBeforeUnmount(() => trackViewport(false));

// The ENGAGED RAISE, inline. The veil is a `<body>` child, so the crisp control has to
// clear it in the ROOT stacking context: the root takes `--z-overlay` for exactly as
// long as the plate is mounted, one rung over the plate's own
// `calc(var(--z-overlay) - 1)`. It is INLINE and not a `[data-focus-veil]` rule
// because a scoped attribute selector ties on specificity with any single-class
// descendant rule a host writes over its own children, and source order then decides
// the raise away silently. Inline has no tie to lose.
const hostStyle = computed<Record<string, string>>(() => {
    const values = own.value;
    const style: Record<string, string> = {
        ...(motionAxis.hostStyle.value ?? {}),
        "--slider-p": String(fractionOf(values[values.length - 1] ?? props.min ?? 0)),
        "--slider-p0": String(values.length > 1 ? fractionOf(values[0] ?? 0) : 0),
    };
    if (veiled.value) style.zIndex = "var(--z-overlay)";
    return style;
});

/* A STEP TRAVELS (styles.css). A key step, and a press on the track away from a thumb,
   mark the root before the value they make reaches the DOM; the mark belongs to that one
   value change and is dropped before any later value is written, when the travel ends,
   and when the press turns into a drag. A step that moves nothing (a key at an end)
   starts no travel, and its mark is dropped two frames on. So a playing scrubber, whose
   clock writes a value every frame, never rides the travel's clock. */
const STEP_KEYS = new Set([
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    "PageUp",
    "PageDown",
    "Home",
    "End",
]);
let travelOwed = 0;
let travelPressed = false;

function dropTravel(): void {
    travelOwed = 0;
    getRootEl()?.removeAttribute("data-travel");
}

function travelRunning(root: HTMLElement): boolean {
    return root
        .getAnimations({ subtree: true })
        .some((a) => (a as CSSTransition).transitionProperty === "translate");
}

function markTravel(): void {
    const root = getRootEl();
    if (!root || props.disabled) return;
    travelOwed = 1;
    root.setAttribute("data-travel", "");
    requestAnimationFrame(() =>
        requestAnimationFrame(() => {
            if (travelOwed === 0 && !travelRunning(root)) dropTravel();
        }),
    );
}

watch(
    () => own.value.join(),
    (next, prev) => {
        if (next === prev || !getRootEl()?.hasAttribute("data-travel")) return;
        if (travelOwed > 0) travelOwed -= 1;
        else dropTravel();
    },
    { flush: "sync" },
);

function onTravelPress(event: PointerEvent): void {
    travelPressed = true;
    if (event.button > 0) return;
    if ((event.target as Element | null)?.closest?.(".slider-thumb")) return;
    markTravel();
}

function onTravelMove(): void {
    if (travelPressed && travelOwed === 0) dropTravel();
}

function onTravelRelease(): void {
    travelPressed = false;
}

function onTravelEnd(event: TransitionEvent): void {
    if (event.propertyName === "translate" && travelOwed === 0) dropTravel();
}

/* EACH END OF A RANGE IS NAMED. reka names an unlabelled range's thumbs "Minimum" and
   "Maximum", and a labelled one's both after the group, so a drawer with two range
   sliders read "Minimum" twice and a screen reader could not say which control, or
   which end, it was on. A range's thumbs take the group's own name plus the end:
   "Funding years, from" and "Funding years, to". A group named by `aria-labelledby` is
   composed by reference, so the visible label stays the one source; one named by
   `aria-label` is composed as a string. A single thumb takes the group's name as given. */
const isRange = computed(() => own.value.length > 1);
const endId = useId();
function thumbLabel(index: number): string | undefined {
    const label = attrs["aria-label"] as string | undefined;
    if (label == null) return undefined;
    if (!isRange.value) return label;
    return `${label}, ${index === 0 ? "from" : "to"}`;
}
function thumbLabelledBy(index: number): string | undefined {
    const by = attrs["aria-labelledby"] as string | undefined;
    if (by == null) return undefined;
    return isRange.value ? `${by} ${endId}-${index}` : by;
}

/* The never-nameless floor's DX signal. reka's SliderThumbImpl names the thumb
   `$attrs['aria-label'] || getLabel(index, count)`, and getLabel returns UNDEFINED for
   a single-thumb slider. So a bare single-thumb <Slider> with no `aria-label` yields a
   role="slider" thumb that is nameless to a screen reader. Warn in a site's development
   build only, gated as Button's warning is — no runtime name is invented, because that
   would be a lie. */
const attrs = useAttrs();
const warnNameless = () => {
    const named = attrs["aria-label"] != null || attrs["aria-labelledby"] != null;
    const values = props.modelValue ?? props.defaultValue ?? [0];
    const singleThumb = values.length <= 1;
    if (!named && singleThumb) {
        console.warn(
            "[Slider] no accessible name: a single-thumb <Slider> has no `aria-label` " +
                'or `aria-labelledby`, so its role="slider" thumb is nameless to a screen ' +
                "reader (reka mints no fallback name for one thumb). Wrap it in " +
                "<LabeledField>, or pass an explicit `aria-label`.",
        );
    }
};
try {
    if (process.env.NODE_ENV !== "production") onMounted(warnNameless);
} catch {
    // No replacement: no warning.
}
</script>

<template>
    <SliderRoot
        v-slot="{ modelValue: values }"
        data-slot="slider"
        ref="sliderRootRef"
        class="glass-slider"
        :class="props.class"
        :data-variant="v"
        :data-range="isRange || undefined"
        :data-size="s"
        :data-invalid="props.invalid || undefined"
        :data-held="isHeld || undefined"
        :data-inverted="props.inverted || undefined"
        :data-focus-veil="veiled || undefined"
        :data-motion="motionAxis.dataMotion.value"
        :data-touch="touched || undefined"
        :style="hostStyle"
        v-bind="forwarded"
        :model-value="own"
        @update:model-value="onRekaUpdate"
        @value-commit="onRekaCommit"
        @pointerup="onLetGo"
        @pointercancel="onLetGo"
        @lostpointercapture="onLetGo"
        @pointerdown="onPointerDown"
        @pointermove="onMove"
        @focusin="onFocusIn"
        @keydown.capture="onKeyDownCapture"
    >
        <!--
            The focus veil — the world's half of the grasp, TELEPORTED to `<body>`.
            `position: fixed` resolves against the viewport only while no ancestor
            carries `backdrop-filter`/`transform`/`filter`/`contain: paint`, and a
            slider's ordinary home is a glass plate that carries exactly those — left
            nested, the plate collapses to that ancestor's box and frosts the slider's
            own siblings instead of the world.
        -->
        <Teleport to="body">
            <span
                v-if="veiled"
                ref="focusVeilRef"
                class="glass-focus-veil"
                :data-engaged="isHeld || undefined"
                aria-hidden="true"
            />
        </Teleport>
        <!--
            The loupe, teleported for the same reason and clipped by its own housing so
            the lens sits outside every glass stack. The clone is a SECOND RENDER of the
            track at `--s: 3`, laid out once; only its transform moves per value.
            Mounted only with `loupe` set, and SCRUBBER-ONLY: `loupeShown` reads `veiled`,
            which opens only for the scrubber, so a variant hook here would be a branch
            that never takes. The one place that decides is `loupeShown`.
        -->
        <Teleport to="body">
            <span
                v-if="loupeShown"
                ref="loupeRef"
                class="glass-loupe glass-plate"
                :data-engaged="isHeld || undefined"
                aria-hidden="true"
            >
                <span class="glass-loupe-clone">
                    <span class="glass-loupe-fill"></span>
                </span>
                <span class="glass-loupe-mark"></span>
            </span>
        </Teleport>
        <!-- The two ends' names, referenced by each thumb's `aria-labelledby` after the
             group's own label (hidden nodes still name: accname computes from the text of
             a referenced node whether or not it renders). -->
        <template v-if="isRange && $attrs['aria-labelledby']">
            <span :id="`${endId}-0`" hidden>from</span>
            <span :id="`${endId}-1`" hidden>to</span>
        </template>
        <SliderTrack class="slider-track track-well">
            <span
                v-if="marks.length"
                class="glass-value-marks"
                aria-hidden="true"
                :data-orientation="props.orientation === 'vertical' ? 'vertical' : undefined"
                :data-inverted="props.inverted || undefined"
            >
                <span
                    v-for="mark in marks"
                    :key="mark.value"
                    class="glass-value-mark"
                    :style="{ '--value-mark-position': `${mark.position * 100}%` }"
                />
            </span>
            <!--
                THE FILL CLASS IS CONDITIONAL. The spectrum range carries no glass at
                all rather than carrying it and cancelling it: the cancel was a
                `backdrop-filter: none` pair whose unprefixed half the build dropped,
                leaving the prefixed alias no target engine implements — so the ramp
                shipped `saturate(1.4)` over half its own colour and a hard seam at the
                handle. A class that is never applied cannot be un-applied wrongly.
            -->
            <!--
                THE LANE AND THE FILL (styles.css). The fill is a capsule as long as the
                track, moved inside the lane by the value's fraction so its end cap lands
                on the thumb's centre; with two thumbs the lane moves by the lower one's.
                A plain span: reka's range wrote two layout offsets on every value.
            -->
            <span class="slider-lane">
                <span
                    class="slider-range"
                    :class="v !== 'spectrum' && 'glass-liquid-fill'"
                />
            </span>
        </SliderTrack>
        <!--
            `aria-valuetext` is the ONE humane readout — reka mints none, so a screen
            reader otherwise hears the raw number for a slider whose scale is a curve, a
            colour, or a duration. It is authored per thumb because each thumb carries
            its own value.
        -->
        <SliderThumb
            v-for="(value, key) in values"
            :key="key"
            :aria-label="thumbLabel(key)"
            :aria-labelledby="thumbLabelledBy(key)"
            :aria-describedby="($attrs['aria-describedby'] as string) ?? undefined"
            :aria-errormessage="($attrs['aria-errormessage'] as string) ?? undefined"
            :aria-invalid="props.invalid || undefined"
            :aria-valuetext="props.valueText?.(value as number, key) ?? undefined"
            :style="{ '--slider-p': fractionOf(value as number) }"
            class="slider-thumb"
        />
    </SliderRoot>
</template>
