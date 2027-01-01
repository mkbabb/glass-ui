<script lang="ts">
/* The page's last input, a key or a pointer: one pair of listeners for every Slider, so a
   focus a script hands over after a press (a dialog's first control, a window coming
   forward) is not taken for Tab. */
let lastInputWasKey = false;
let inputWatchers = 0;
const onAnyKey = (): void => void (lastInputWasKey = true);
const onAnyPointer = (): void => void (lastInputWasKey = false);
function watchInput(on: boolean): void {
    if (typeof document === "undefined") return;
    inputWatchers += on ? 1 : -1;
    if (on && inputWatchers === 1) {
        document.addEventListener("keydown", onAnyKey, true);
        document.addEventListener("pointerdown", onAnyPointer, true);
    } else if (!on && inputWatchers === 0) {
        document.removeEventListener("keydown", onAnyKey, true);
        document.removeEventListener("pointerdown", onAnyPointer, true);
    }
}

/** Each Slider's anchor name, unique on the page: its floating body is anchored to its root. */
let anchors = 0;
</script>

<script setup lang="ts">
import {
    computed,
    mergeProps,
    nextTick,
    onBeforeUnmount,
    onDeactivated,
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
import { useDirection } from "../../composables/dom/useDirection";
import { useFrameCoalesce } from "../../composables/dom/useFrameCoalesce";
import { heldMark } from "../../composables/motion/engage/engageMarks";
import { frameStep } from "../../composables/motion/spring/exitClock";
import { useOptionalDockContext } from "../dock/composables/dockContext";
import { useDockHold } from "../dock/composables/useDockHold";
import { useFieldsetDisabled, useFormParticipation, useGivenValue } from "../_shared/field/participation";
import { resolveValueMarks } from "../_shared/field/valueDomain";
import { deepActive } from "../_shared/focus";
import { HitArea } from "../_shared/hit/HitArea";
import { useHoldToken } from "../_shared/overlay";
import { useMotionAxis } from "../_shared/useMotionAxis";
import { fitWords, resolveStops, wordPitch, type SliderStop } from "./stops";
import type { SliderProps, SliderSize, SliderVariant } from "./types";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<SliderProps>(), {
    variant: "scrubber",
    size: "md",
    invalid: false,
    knob: undefined,
    expand: true,
    stops: false,
});
const emits = defineEmits<{
    "update:modelValue": [value: number[] | undefined];
    valueCommit: [value: number[]];
    /** A pointer took the slider: from here to `release` the hand owns the value. */
    grab: [];
    /** The pointer let go; carries the value the hand left, already emitted. */
    release: [value: number[]];
}>();

const slots = defineSlots<{
    /** A mark in a stop's seat, in place of its dot. Drawn in `currentColor`, it turns as a dot does. */
    stop?(props: { value: number; index: number; passed: boolean; current: boolean }): unknown;
    /** The word under a stop. */
    word?(props: { value: number; index: number; current: boolean }): unknown;
    /**
     * What stands over the band of a horizontal scrubber: a distribution's bars. Its left and
     * right edges are the centres of the knobs at the track's two ends, and its height is
     * `--slider-plot-height` (2.5rem). Draw the least value at the left: glass mirrors it
     * with the track. `values` are the Slider's own, on every frame of a drag.
     */
    plot?(props: { values: readonly number[] }): unknown;
}>();

const attrs = useAttrs();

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
        knob: __________,
        expand: ___________,
        stops: ____________,
        ...delegated
    } = props;
    // The containment law: reka's `contain` alignment clamps the thumb's value-follow
    // centre to the capsule so it can never overhang the rounded ends.
    return { ...delegated, thumbAlignment: "contain" as const };
});

const forwarded = useForwardPropsEmits(delegatedProps);
const direction = useDirection();

/* THE GROUP'S NAME IS THE THUMB'S. The attributes that name or describe the slider go to
   the element with the role (the thumb binds them below). On the root, a `span` with no
   role, they name nothing and `aria-label` is not allowed; a site that gives the root a
   role keeps them there too. */
const THUMB_ATTRS = new Set(["aria-label", "aria-labelledby", "aria-describedby", "aria-errormessage"]);
const rootAttrs = computed(() =>
    attrs.role != null
        ? attrs
        : Object.fromEntries(Object.entries(attrs).filter(([name]) => !THUMB_ATTRS.has(name))),
);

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
// `own` holds a copy, so a page that changes its array in place still writes a value.
const own = ref<number[]>([
    ...(props.modelValue ?? props.defaultValue ?? [props.min ?? 0]),
]);
// What a reset gives back: the value the site last wrote, never an echo of the hand's.
const { given, change } = useGivenValue<number[] | undefined>(
    () => (props.modelValue ? [...props.modelValue] : undefined),
    (a, b) => a?.join() === b?.join(),
);
const first = [...own.value];
watch(
    () => props.modelValue,
    (next) => {
        if (grabbed.value || !next) return;
        // A value written from outside, not the echo of the slider's own: it glides.
        if (next.join() !== own.value.join()) paceWrite();
        own.value = [...next];
    },
    { deep: true },
);

const send = (value: number[]): void =>
    change(value, () => emits("update:modelValue", value));
const stream = useFrameCoalesce<number[]>(send);

/** Outside a grab, return `own` to the model the consumer holds once the render that
    carries it has run (the value just delivered, a declined step, or a clock's write). */
function followModel(): void {
    void nextTick(() => {
        if (!grabbed.value && props.modelValue) own.value = [...props.modelValue];
    });
}

function onRekaUpdate(next: number[] | undefined): void {
    if (!next) return;
    // A dragged value lands on its frame; between two stops that frame is a whole stop.
    if (grabbed.value && stopList.value.length) markTravel();
    own.value = next;
    if (grabbed.value) {
        stream.push(next);
        return;
    }
    send(next);
    followModel();
}

/* The form's own word: its reset, and a disabled `<fieldset>` round the slider, which the
   platform does not apply to a part built from spans. */
const fieldsetDisabled = useFieldsetDisabled(getRootEl);
const isDisabled = computed(() => props.disabled || fieldsetDisabled.value);
useFormParticipation<number[]>({
    host: getRootEl,
    name: () => props.name,
    value: () => own.value,
    initial: () => [...(props.defaultValue ?? given() ?? first)],
    reset: (value) => {
        // It glides, as any value set from outside the hand does.
        if (value.join() !== own.value.join()) paceWrite();
        own.value = value;
        emits("update:modelValue", value);
        followModel();
    },
});

function onRekaCommit(value: number[]): void {
    stream.flush();
    emits("valueCommit", value);
}

/** The pointer that took the grab. The grab ends at that pointer's release: another
 *  finger's, which the slider lets on to the page, is not its end. A grab or a release
 *  with no pointer id ends as before. */
let grabbedBy: number | null = null;

function onGrab(event: PointerEvent): void {
    if (isDisabled.value || event.button !== 0 || grabbed.value) return;
    // The hand's value lands under the finger, whatever a write from outside left gliding.
    pace.value = null;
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
     which sets the value once, and the release then ends the slide and commits it. With
     stops a tap is always the track's, since a thumb's 44px target lies over the dots
     beside it and a thumb takes no value from a tap.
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
 *  dock open with a posture hold, which does not show the hand: `data-held` waits for
 *  the slide, so a swipe shows no press. The posture hold is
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
    // The floating margin takes a press only where the root is the page's topmost element
    // beside it, so a layer of the page over the slider keeps its own presses (THE
    // EXPANDED VIEW, below).
    if (!replaying && event.target === shellRef.value && !rootTopmost(event)) {
        getRootEl()?.setAttribute("data-reach-off", "");
        event.stopImmediatePropagation();
        event.preventDefault();
        return;
    }
    // Chromium hands a finger's press near a knob to the knob. One on the plot sets nothing, and
    // neither does its slide, which that knob still hears.
    if (!replaying && onPlot(event)) {
        if (event.pointerType !== "mouse") stopped.add(event.pointerId);
        leftToPage = true;
        event.stopImmediatePropagation();
        event.preventDefault();
        return;
    }
    touched.value = event.pointerType === "touch";
    stopped.delete(event.pointerId);
    leftToPage = false;
    const finger = event.pointerType === "touch" || event.pointerType === "pen";
    if (replaying || !finger || isDisabled.value || !event.isTrusted) {
        // A press that reached the root under a floating thumb is that thumb's, and one on a
        // thumb's reach, where it lies over the other end of a close range, is the nearer
        // end's. Either is handed to its thumb, which is grabbed where it is.
        const pressed = (event.target as Element).closest(".slider-thumb");
        const thumb = replaying || isDisabled.value ? null : nearestThumb(event, pressed);
        const taker = (thumb && stopTrack(event, thumb)) ?? thumb;
        if (taker && taker !== pressed) {
            event.stopImmediatePropagation();
            event.preventDefault();
            replayPress(taker, event, event);
            return;
        }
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
    fingerDown.value = true;
    fingerId = event.pointerId;
}

/** Whether a press is on the plot, whatever element it was given to. */
function onPlot(event: PointerEvent): boolean {
    const plot = getRootEl()?.querySelector(".slider-plot")?.getBoundingClientRect();
    const { clientX: x, clientY: y } = event;
    return !!plot && x >= plot.left && x <= plot.right && y >= plot.top && y < plot.bottom;
}

/** Whether an element is an open popover. An element with no `showPopover` never is, and is
 *  not asked: a DOM with no popover can throw on `:popover-open`, as jsdom 26's does. */
function popoverOpen(el: Element | null): boolean {
    return !!el && "showPopover" in el && el.matches(":popover-open");
}

/** On a thumb's target, the thumb nearest the press along the track. Each thumb's target
 *  runs past its disc, to 24 px under a mouse and to the touch floor under a finger
 *  (styles.css), so two ends of a range set close share some of it, and the later end's
 *  target lies over the earlier end. The press takes the end it is nearer, and between two
 *  as near, `pressed`. Anywhere else, nothing: the track's press stays the track's. A
 *  floating body takes no pointer, so a press under one of its thumbs reaches the root, and
 *  the thumb is found under the press point. */
function nearestThumb(event: PointerEvent, pressed: Element | null = null): Element | null {
    const target = event.target;
    if (!(target instanceof Element)) return null;
    const body = bodyRef.value;
    const under =
        target.closest(".slider-thumb") ??
        (body && popoverOpen(body) && !body.contains(target)
            ? thumbUnder(event.clientX, event.clientY)
            : null);
    if (!under) return null;
    const vertical = props.orientation === "vertical";
    const at = vertical ? event.clientY : event.clientX;
    let nearest: Element | null = null;
    let least = Infinity;
    for (const thumb of getRootEl()?.querySelectorAll(".slider-thumb") ?? []) {
        const box = thumb.getBoundingClientRect();
        const centre = vertical ? box.top + box.height / 2 : box.left + box.width / 2;
        const off = Math.abs(at - centre);
        if (off < least || (off === least && thumb === pressed)) {
            least = off;
            nearest = thumb;
        }
    }
    return nearest;
}

/** With stops, the track: a press past the cap's own edge is on another stop's side, though
 *  the thumb's target reaches it. A tap, which gives no `thumb`, is the track's anywhere. */
function stopTrack(event: PointerEvent, thumb?: Element): Element | null {
    if (!stopList.value.length) return null;
    if (thumb) {
        const box = thumb.getBoundingClientRect();
        const on =
            props.orientation === "vertical"
                ? event.clientY >= box.top && event.clientY <= box.bottom
                : event.clientX >= box.left && event.clientX <= box.right;
        if (on) return null;
    }
    return getRootEl()?.querySelector(".slider-track") ?? null;
}

/** A second finger: it goes to the page, with the press it found still held. The two
 *  rest on the dock, and the window hears each one's end (`onIntentEnd`). */
function leaveToPage(pointerId: number): void {
    fingerDown.value = false;
    stopped.add(pointerId);
    leftToPage = true;
    if (!intent) return;
    stopped.add(intent.press.pointerId);
    resting.add(intent.press.pointerId).add(pointerId);
    intent = null;
}

function heldByThumb(id: number): boolean {
    const thumbs = getRootEl()?.querySelectorAll(".slider-thumb") ?? [];
    return [...thumbs].some((thumb) => thumb.hasPointerCapture(id));
}

function onHeldPointer(event: PointerEvent): void {
    if (replaying) return;
    const id = event.pointerId;
    // A thumb that takes a finger from the element it landed on (the root, where the body
    // floats, or the other end of a range) costs that element the capture. The slider
    // still holds the finger, so this is no release.
    if (event.type === "lostpointercapture" && heldByThumb(id)) {
        event.stopImmediatePropagation();
        return;
    }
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

/** Hands reka, the hold and the grab the held press, at `at`'s point; `to` takes it in
 *  place of the element it landed on. */
function takeHeldPress(at: PointerEvent, to?: Element | null): Element | null {
    const held = intent;
    intent = null;
    listenForIntent(false);
    if (!held) return null;
    const target = to ?? held.target;
    replayPress(target, held.press, at);
    // After the hand's hold has taken the dock, so the dock is never left unheld.
    pressHold.release();
    return target;
}

/** Hands `press` on to `target` at `at`'s point. */
function replayPress(target: Element, press: PointerEvent, at: PointerEvent): void {
    replaying = true;
    try {
        target.dispatchEvent(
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
    if (across >= INTENT_PX) {
        held.across = true;
        fingerDown.value = false;
    }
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
    if (event.type !== "pointerup" || held.moved) fingerDown.value = false;
    if (event.type === "pointerup" && !held.moved) {
        const before = own.value.join();
        const track = stopTrack(event);
        const target = takeHeldPress(event, track);
        // reka ends a slide only on a release whose own target holds the pointer. Where it
        // does not, the release may never pass the root (an element above the slider that
        // took the pointer at the press is its target), or it is the root's (WebKit sends a
        // finger's release to what lies under it, and the floating body takes no pointer).
        // So the tap commits and lets go here.
        const ends = event.target instanceof Element && event.target.hasPointerCapture(event.pointerId);
        // The stops' track is handed the press at the release, too late to hold the pointer: the
        // thumb the finger landed on holds it still, and its release ends the slide for both.
        const heard = track
            ? !!pressHost?.contains(event.target as Node | null)
            : target?.hasPointerCapture(event.pointerId);
        if (target && (!heard || !ends)) {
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
    enabled: () => !isDisabled.value && intent === null && !leftToPage,
});

/* THE EXPANDED VIEW (styles.css). While the slider is in use, its body (the track and the
   thumbs) floats in the top layer over the root's content box, and its ground grows there.
   In use means: held, a finger down on it before its axis shows (the ground grows on the
   press, and a swipe across folds it), Tab on it, or a mouse resting on it (the sheet
   waits 120 ms). Each is a mark on the root.
   - WHERE IT FLOATS. Where the engine anchors (`anchor()`), the body is anchored to the
     root, so the engine itself keeps it there through a scroll, on the thread that
     scrolls. A frame loop reads the root's rectangle while the body floats and writes the
     rest as the body's `translate` and `scale`: the root's border and padding, since the
     body rests in the content box and floats there, and the scale an ancestor's
     transform gives it. The loop writes the whole place, from the root's box as the page
     draws it, where the engine does not anchor, while an ancestor's transform animates
     (`moving`), and under a transformed ancestor where the engine's anchor is the box
     before transforms (`anchorReadsTransforms`, read once). It never reads the body's own
     rectangle, which an anchored layer reports a frame behind a scroll. It reads every
     frame and writes only on a frame where something changed. A turned or skewed group
     keeps the slider in the page.
   - WHAT IT CARRIES. Out of the page the body composites through none of its ancestors,
     so it carries what they did: the product of their opacity, their filters innermost
     first, and their masks, each mask mapped from the masked element's box onto the
     body's, so a feather feathers and a pass-through passes. A mask paints only inside
     its element's border box, so a masked body takes a clear border as room for its
     ground and its readout (styles.css). Past the masked box a layer that does not change
     along an axis, and spans the box on it, carries on along that axis; along a fade it
     ends with the box. A blend mixes with what lies under its group in the page, which a
     layer in the top layer cannot reach, so a slider inside a blended group does not
     float.
   - WHERE IT IS CUT. The page clips the slider to each scroll port and clipping group it
     sits in, and the body carries that clip (`portClip`), let out by its growth and its
     readout while the root is inside the port, and closing as the root passes the
     port's edge, so a slider scrolled out of its panel shows nothing outside it.
   - WHO TAKES A PRESS. The floating body takes no pointer, so the page's own hit test
     answers at the root's box, which keeps its place in the page: a layer of the page
     over the slider (a sticky bar, a toast) takes its own presses. A press that reaches
     the root under a floating thumb is handed to that thumb (`nearestThumb`). The grown
     margin past the root takes a press and a drag while in use, and only where the root
     is the page's topmost element beside it.
   - Its two paths, the ring Reduce Motion shows (the ground with the band cut out) and
     the margin's reach (the ground with the root's box cut out), are cut as it floats
     and again on any frame its size changed.
   - It returns to the page when its ground has folded: when the shell's last transition
     ends, or at once where nothing is running (a mouse that left inside the dwell), and at
     once when a `KeepAlive` puts the slider away.
   - A finger's tap leaves no hover mark: the mark is a mouse's `pointerenter`, never
     `:hover`.
   - Tab is the mark only when the last input before the focus was a key, or once a step
     key is pressed. */
const expandOn = computed(() => props.expand);
const hovered = ref(false);
const focusKey = ref(false);
const fingerDown = ref(false);
let fingerId: number | null = null;
const inUse = computed(
    () =>
        expandOn.value &&
        !isDisabled.value &&
        (isHeld.value || fingerDown.value || focusKey.value || hovered.value),
);
const bodyRef = useTemplateRef<HTMLElement>("bodyRef");
const shellRef = useTemplateRef<HTMLElement>("shellRef");

/* THE PRESS'S COUNT. A press starts the ground's growth and the press sign in the fill's
   ink; a knob's growth is one more, and the readout's appearance another. A slider whose
   press runs more than two says how many on its root (`data-motion-count`). */
const pressMotions = computed(
    () =>
        (expandOn.value ? 1 : 0) +
        1 +
        (expandOn.value && knobbed.value ? 1 : 0) +
        (readoutOn.value ? 1 : 0),
);

/** A rounded box's outline as path commands, its corner `r` (at most half its short side). */
function rounded(x: number, y: number, w: number, h: number, r: number): string {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    const arc = `A${r},${r} 0 0 1`;
    return `M${x + r},${y} H${x + w - r} ${arc} ${x + w},${y + r} V${y + h - r} ${arc} ${x + w - r},${y + h} H${x + r} ${arc} ${x},${y + h - r} V${y + r} ${arc} ${x + r},${y} Z`;
}

/** The element the page composites an element through: its slot, its parent, or its
    shadow root's host. */
function flatParent(el: Element): Element | null {
    if (el.assignedSlot) return el.assignedSlot;
    if (el.parentElement) return el.parentElement;
    const node = el.getRootNode();
    return node instanceof ShadowRoot ? node.host : null;
}

const px = (value: string): number => parseFloat(value) || 0;

/** A list split at `sep` outside brackets: a property's layers, or a layer's words. */
function split(value: string, sep: string): string[] {
    const out: string[] = [];
    let depth = 0;
    let from = 0;
    for (let i = 0; i < value.length; i++) {
        const c = value[i];
        if (c === "(") depth++;
        else if (c === ")") depth--;
        else if (c === sep && depth === 0) {
            out.push(value.slice(from, i).trim());
            from = i + 1;
        }
    }
    out.push(value.slice(from).trim());
    return out.filter(Boolean);
}

const KEYWORDS: Record<string, number> = { left: 0, top: 0, center: 50, right: 100, bottom: 100 };

/** A computed length or percentage of `base`: `12px`, `50%`, a keyword, `calc(100% - 12px)`. */
function lengthOf(token: string, base: number): number {
    if (token in KEYWORDS) return (base * KEYWORDS[token]) / 100;
    let sum = 0;
    let sign = 1;
    for (const part of token.replace(/calc\(|\)/g, " ").split(/\s+/)) {
        if (part === "-" || part === "+") sign = part === "-" ? -1 : 1;
        else if (part) sum += sign * (part.endsWith("%") ? (base * px(part)) / 100 : px(part));
    }
    return sum;
}

/** The axes a gradient does not change along: a vertical one is the same across x. */
function flatAxes(image: string): [boolean, boolean] {
    const args = /^(?:repeating-)?linear-gradient\((.*)\)$/.exec(image)?.[1];
    if (args === undefined) return [false, false];
    const first = split(args, ",")[0] ?? "";
    const turn = /^(-?[\d.]+)deg$/.exec(first);
    const deg = turn ? ((Number(turn[1]) % 360) + 360) % 360 : NaN;
    if (/^to (top|bottom)$/.test(first) || deg % 180 === 0) return [true, false];
    if (/^to (left|right)$/.test(first) || deg % 180 === 90) return [false, true];
    return !/^to |deg$|turn$|rad$/.test(first) ? [true, false] : [false, false];
}

const SIDES = ["top", "right", "bottom", "left"] as const;
const insetsOf = (style: CSSStyleDeclaration, padding: boolean): number[] =>
    SIDES.map(
        (side) =>
            px(style.getPropertyValue(`border-${side}-width`)) +
            (padding ? px(style.getPropertyValue(`padding-${side}`)) : 0),
    );

type Layer = { image: string; size: string; at: string; repeat: string; mode: string; op: string; empty: boolean };

/** An ancestor's mask layers, mapped onto the floating body, whose top left is at (x, y)
    in the viewport under `scale`. A layer with no area paints nothing and is dropped where
    every layer only adds. */
function maskLayers(el: Element, style: CSSStyleDeclaration, x: number, y: number, scale: number): Layer[] {
    const read = (name: string): string[] =>
        split(style.getPropertyValue(`mask-${name}`) || style.getPropertyValue(`-webkit-mask-${name}`), ",");
    const images = read("image");
    const [sizes, places, repeats, modes, ops, origins] = ["size", "position", "repeat", "mode", "composite", "origin"].map(read);
    const box = el.getBoundingClientRect();
    const w = el instanceof HTMLElement ? el.offsetWidth : box.width;
    const h = el instanceof HTMLElement ? el.offsetHeight : box.height;
    const k = w > 0 ? box.width / w : 1;
    const layers: Layer[] = images.map((image, i) => {
        const pick = (list: string[]): string => list[i % list.length] ?? "";
        const origin = pick(origins);
        const [t, r, b, l] = origin === "border-box" || !origin ? [0, 0, 0, 0] : insetsOf(style, origin === "content-box");
        const aw = w - l - r;
        const ah = h - t - b;
        // A gradient has no size of its own: `auto`, `cover` and `contain` fill the area.
        const [sx, sy] = split(pick(sizes), " ");
        const fills = sx === "cover" || sx === "contain";
        const sw = fills || !sx || sx === "auto" ? aw : lengthOf(sx, aw);
        const sh = fills || !sy || sy === "auto" ? ah : lengthOf(sy, ah);
        const place = split(pick(places), " ");
        const [ox, oy] =
            place.length === 4
                ? [0, 2].map((j, n) => {
                      const span = n ? ah - sh : aw - sw;
                      const off = lengthOf(place[j + 1], span);
                      return /right|bottom/.test(place[j]) ? span - off : off;
                  })
                : [lengthOf(place[0] ?? "0%", aw - sw), lengthOf(place[1] ?? "50%", ah - sh)];
        const words = split(pick(repeats) || "repeat", " ");
        const rep =
            words[0] === "repeat-x" ? ["repeat", "no-repeat"] : words[0] === "repeat-y" ? ["no-repeat", "repeat"] : [words[0], words[1] ?? words[0]];
        // A tile that spans the area on an axis is the whole mask there: past the box it
        // repeats only where it does not change, and along a fade it ends with the box.
        const flat = flatAxes(image);
        const spans = [Math.abs(sw - aw) < 0.5 && Math.abs(ox) < 0.5, Math.abs(sh - ah) < 0.5 && Math.abs(oy) < 0.5];
        for (const n of [0, 1]) if (spans[n]) rep[n] = flat[n] ? "repeat" : "no-repeat";
        const s = k / scale;
        return {
            image,
            size: `${sw * s}px ${sh * s}px`,
            at: `${(box.left + (l + ox) * k - x) / scale}px ${(box.top + (t + oy) * k - y) / scale}px`,
            repeat: rep.join(" "),
            mode: pick(modes) || "match-source",
            op: pick(ops) || "add",
            empty: sw <= 0 || sh <= 0,
        };
    });
    const live = layers.every((layer) => layer.op === "add") ? layers.filter((layer) => !layer.empty) : layers;
    // Nothing left to paint is a mask that hides the group: the body carries that too.
    return live.length
        ? live
        : [{ image: "linear-gradient(#0000, #0000)", size: "1px 1px", at: "0px 0px", repeat: "no-repeat", mode: "alpha", op: "add", empty: false }];
}

/** The root and its ancestors (the flat tree) with their computed styles, read as the body
    floats; the root's own is first. */
let lineage: [Element, CSSStyleDeclaration][] = [];
/** The body's last size, place and paint, so a frame where nothing changed writes nothing. */
let sized = "";
let placed = "";
let painted = "";
let clipped = "";
let roomed = "";
let following = 0;
/** A masked body's clear border, in px (styles.css): the room its mask paints in. */
let room = 0;
/** Whether the engine anchors: the sheet then anchors the body to the root (styles.css). */
const anchorName = `--glass-slider-${++anchors}`;
const anchored = typeof CSS !== "undefined" && CSS.supports?.("anchor-name: --a") === true;
const BOX_MOVES = new Set(["transform", "translate", "scale", "rotate"]);
const movesBox = new WeakMap<Animation, boolean>();
const moved = (style: CSSStyleDeclaration): boolean =>
    [...BOX_MOVES].some((name) => !["", "none"].includes(style.getPropertyValue(name)));

/** Whether the engine's anchor is the box as the page draws it, an ancestor's transform
    included (Chromium from 144, Safari), or the box before transforms (Firefox, Chromium
    125 to 143). Read once on the page, from a probe anchored to a box under a translated
    parent, the first time a floating slider has a transformed ancestor. */
let anchorSeesTransforms: boolean | null = null;
function anchorReadsTransforms(): boolean {
    if (anchorSeesTransforms !== null) return anchorSeesTransforms;
    const name = "--glass-slider-probe";
    const hidden = "opacity:0;pointer-events:none;margin:0;padding:0;border:0;inline-size:1px;block-size:1px";
    const parent = document.createElement("div");
    const anchor = document.createElement("div");
    const probe = document.createElement("div");
    parent.style.cssText = `position:fixed;left:0;top:0;translate:40px 40px;${hidden}`;
    anchor.style.cssText = `anchor-name:${name};${hidden}`;
    probe.style.cssText = `position:fixed;position-anchor:${name};inset:anchor(top) auto auto anchor(left);position-visibility:always;${hidden}`;
    probe.popover = "manual";
    parent.append(anchor);
    document.body.append(parent, probe);
    try {
        probe.showPopover();
        const at = probe.getBoundingClientRect();
        const to = anchor.getBoundingClientRect();
        anchorSeesTransforms = Math.abs(at.left - to.left) < 1 && Math.abs(at.top - to.top) < 1;
    } catch {
        anchorSeesTransforms = false;
    } finally {
        parent.remove();
        probe.remove();
    }
    return anchorSeesTransforms;
}

/** Whether an element of the lineage runs an animation of its transform. WebKit leaves an
    anchored layer where such an animation started until it ends, so the body is placed by
    script while one runs. */
function moving(): boolean {
    // Each element is asked for its own: a page-wide list sorts every animation on the page.
    // A page with no Web Animations (a site's unit test) runs nothing to wait on.
    for (const animation of lineage.flatMap(([el]) => el.getAnimations?.() ?? [])) {
        const effect = animation.effect as KeyframeEffect | null;
        if (animation.playState !== "running" || !effect) continue;
        let moves = movesBox.get(animation);
        if (moves === undefined) {
            const props =
                animation instanceof CSSTransition
                    ? [animation.transitionProperty]
                    : effect.getKeyframes().flatMap((frame) => Object.keys(frame));
            moves = props.some((prop) => BOX_MOVES.has(prop));
            movesBox.set(animation, moves);
        }
        if (moves) return true;
    }
    return false;
}

/** The box an out-of-flow element is placed in: the nearest ancestor that holds it. Only
    that ancestor's clip, and those above it, cut it in the page. */
const holdsFixed = (style: CSSStyleDeclaration): boolean =>
    moved(style) ||
    ["filter", "perspective"].some((name) => !["", "none"].includes(style.getPropertyValue(name))) ||
    /paint|layout|strict|content/.test(style.getPropertyValue("contain")) ||
    !["", "normal"].includes(style.getPropertyValue("container-type")) ||
    /transform|filter|perspective/.test(style.getPropertyValue("will-change"));
const outOfFlow = (style: CSSStyleDeclaration): string =>
    style.position === "fixed" || style.position === "absolute" ? style.position : "";

/** Where the page clips the slider: each scroll port or clipping group it is drawn in, as
    one box in the viewport. Each side is let out by as far as the body reaches past the
    root there (`reach`: the grown ground, the readout), and closes as the root passes that
    side, so a slider that has left a port shows nothing outside it. The viewport is the
    top layer's own clip, so the page's root boxes are not read. */
function portClip(box: DOMRect, reach: number[]): number[] | null {
    const page = document.documentElement;
    const pageVisible = lineage.at(-1)?.[1].overflow === "visible";
    const clip = [-Infinity, Infinity, Infinity, -Infinity];
    let wants = outOfFlow(lineage[0][1]);
    for (const [el, style] of lineage.slice(1)) {
        if (wants === "top") break;
        const holds = wants === "" || (wants === "absolute" && style.position !== "static") || holdsFixed(style);
        if (!holds) continue;
        wants = outOfFlow(style);
        // A layer in the top layer is placed in the viewport: nothing above it clips it.
        if (popoverOpen(el) || el.matches(":modal")) wants = "top";
        if (el === page || (el === document.body && pageVisible) || !(el instanceof HTMLElement)) continue;
        // An element with no box of its own, or an inline box, clips nothing: the page
        // ignores its overflow, and its box reads empty or is a line's.
        if (style.display === "contents" || style.display === "inline") continue;
        const paint = /paint|strict|content/.test(style.getPropertyValue("contain"));
        const [cx, cy] = [paint || style.overflowX !== "visible", paint || style.overflowY !== "visible"];
        if (!cx && !cy) continue;
        const r = el.getBoundingClientRect();
        const k = el.offsetWidth > 0 ? r.width / el.offsetWidth : 1;
        const port = [r.top + el.clientTop * k, 0, 0, r.left + el.clientLeft * k];
        port[1] = port[3] + el.clientWidth * k;
        port[2] = port[0] + el.clientHeight * k;
        // How far the root has passed each side, and how much of it is still inside. The
        // side closes as the root passes it, by the time the root has left; a reach longer
        // than the root (a wide readout) closes in step with it, so the root inside the port
        // lets out the whole reach.
        const past = [port[0] - box.top, box.right - port[1], box.bottom - port[2], port[3] - box.left];
        const size = [box.height, box.width, box.height, box.width];
        for (let side = 0; side < 4; side++) {
            if (!(side % 2 ? cx : cy)) continue;
            const pace = Math.max(1, reach[side] / Math.max(size[side], 1e-3));
            const out = Math.min(reach[side], Math.max(0, reach[side] - past[side] * pace));
            const edge = port[side] + (side === 0 || side === 3 ? -out : out);
            clip[side] = side === 0 || side === 3 ? Math.max(clip[side], edge) : Math.min(clip[side], edge);
        }
    }
    return clip.some(Number.isFinite) ? clip : null;
}

const blends = (style: CSSStyleDeclaration): boolean => !["", "normal"].includes(style.mixBlendMode);
const masked = (style: CSSStyleDeclaration): boolean =>
    !["", "none"].includes(style.getPropertyValue("mask-image") || style.getPropertyValue("-webkit-mask-image"));
const MASK_PROPS = ["image", "size", "position", "repeat", "mode", "composite", "origin", "clip"];

function placeBody(): void {
    const root = getRootEl();
    const body = bodyRef.value;
    const own = lineage[0]?.[1];
    if (!root || !body || !own) return;
    const box = root.getBoundingClientRect();
    const w = root.offsetWidth;
    const h = root.offsetHeight;
    const scale = w > 0 ? box.width / w : 1;
    const [t, r, b, l] = insetsOf(own, true);
    // The content box, where the body rests.
    const size = [Math.max(0, w - l - r), Math.max(0, h - t - b)];
    const x = box.left + l * scale;
    const y = box.top + t * scale;
    if (size.join() !== sized) {
        sized = size.join();
        body.style.setProperty("--slider-body-w", `${size[0]}px`);
        body.style.setProperty("--slider-body-h", `${size[1]}px`);
        cutPaths(l, t, r, b);
    }
    let opacity = 1;
    let transformed = false;
    const filters: string[] = [];
    const layers: Layer[][] = [];
    for (const [el, style] of lineage) {
        opacity *= Number(style.opacity) || 0;
        if (style.filter && style.filter !== "none") filters.push(style.filter);
        if (masked(style)) layers.push(maskLayers(el, style, x, y, scale));
        transformed ||= moved(style);
    }
    // One group's layers composite among themselves; each further group meets the rest by
    // `intersect`. The group with most layers goes at the bottom, so every other one has a
    // single layer wherever the page has at most one masked group of several.
    layers.sort((m, n) => m.length - n.length);
    const flat = layers.flatMap((group, g) =>
        group.map((layer, i) => (g < layers.length - 1 && i === group.length - 1 ? { ...layer, op: "intersect" } : layer)),
    );
    const paint = [opacity, filters.join(" ") || "none", JSON.stringify(flat)].join("|");
    if (paint !== painted) {
        painted = paint;
        body.style.setProperty("--slider-body-opacity", String(opacity));
        body.style.setProperty("--slider-body-filter", filters.join(" ") || "none");
        const pick = (key: keyof Layer): string => flat.map((layer) => layer[key]).join(", ");
        const values = [pick("image"), pick("size"), pick("at"), pick("repeat"), pick("mode"), pick("op"), "content-box", "border-box"];
        MASK_PROPS.forEach((name, i) =>
            flat.length ? body.style.setProperty(`mask-${name}`, values[i]) : body.style.removeProperty(`mask-${name}`),
        );
        if (body.hasAttribute("data-masked") !== flat.length > 0) {
            body.toggleAttribute("data-masked", flat.length > 0);
            room = flat.length ? px(getComputedStyle(body).borderTopWidth) : 0;
        }
    }
    // Anchored, the sheet puts the body's border box on the root's as the page shows it, and
    // the shift is the root's border and padding; otherwise the shift is the whole place,
    // the root's box as the page draws it. The script places it where the engine does not
    // anchor, where its anchor leaves out an ancestor's transform, and while one animates.
    // A masked body's own clear border (`room`) is taken off either way.
    const byScript = !anchored || moving() || (transformed && !anchorReadsTransforms());
    const shift = byScript ? [x - room * scale, y - room * scale] : [(l - room) * scale, (t - room) * scale];
    const place = [...shift, scale, byScript].join("|");
    if (place !== placed) {
        placed = place;
        body.toggleAttribute("data-placed", byScript);
        body.style.setProperty("--slider-body-x", `${shift[0]}px`);
        body.style.setProperty("--slider-body-y", `${shift[1]}px`);
        body.style.setProperty("--slider-body-scale", String(scale));
    }
    // How far the body reaches past the root's box on each side (its children's own boxes),
    // and the page's clip, written in the body's own space.
    const reach = [0, 0, 0, 0];
    const across = own.getPropertyValue("--slider-axis-x").trim() !== "0";
    let readout = 0;
    let over = 0;
    for (const child of body.children) {
        if (!(child instanceof HTMLElement) || !child.offsetParent) continue;
        const [cl, ct] = [child.offsetLeft, child.offsetTop];
        reach[0] = Math.max(reach[0], (-ct - t) * scale);
        reach[1] = Math.max(reach[1], (cl + child.offsetWidth - size[0] - r) * scale);
        reach[2] = Math.max(reach[2], (ct + child.offsetHeight - size[1] - b) * scale);
        reach[3] = Math.max(reach[3], (-cl - l) * scale);
        if (child.classList.contains("slider-readout")) {
            readout = (across ? child.offsetWidth : child.offsetHeight) * scale;
            over = across ? child.offsetWidth - size[0] : child.offsetHeight - size[1];
        }
    }
    const near = (v: number): number => Math.round(Math.min(Math.max(v, -1e5), 1e5) * 100) / 100;
    // The room beside the band, for a readout wider than it: from each end of the content
    // box to the slider's row, inside the viewport, along the axis. The row is the nearest
    // ancestor longer than the slider on its axis whose part on the screen holds the readout
    // (a wrapper of the slider's own size, or a card narrower than the readout, gives no
    // room); with none, the screen. Where the screen's edge cuts the slider, the room on
    // that side is less than none, so the readout stands back on the screen; the row's part
    // on the screen holds the readout, so the sheet's clamp never takes a floor past its
    // ceiling. The readout starts at the left (the top) where the sign is 1, at the right
    // (the bottom) where it is -1.
    const view = document.documentElement;
    const length = (r: DOMRect): number => (across ? r.width : r.height);
    const shown = (r: DOMRect): number =>
        across
            ? Math.min(r.right, view.clientWidth) - Math.max(r.left, 0)
            : Math.min(r.bottom, view.clientHeight) - Math.max(r.top, 0);
    let rowBox: DOMRect | undefined;
    for (const [el, style] of lineage.slice(1)) {
        if (!(el instanceof HTMLElement) || style.display === "contents") continue;
        const r = el.getBoundingClientRect();
        if (length(r) > length(box) + 1 && shown(r) >= readout) {
            rowBox = r;
            break;
        }
    }
    const [lo, hi] = across
        ? [Math.max(rowBox?.left ?? 0, 0), Math.min(rowBox?.right ?? view.clientWidth, view.clientWidth)]
        : [Math.max(rowBox?.top ?? 0, 0), Math.min(rowBox?.bottom ?? view.clientHeight, view.clientHeight)];
    const [start, end] = across ? [x, x + size[0] * scale] : [y, y + size[1] * scale];
    const before = near((start - lo) / scale);
    const after = near((hi - end) / scale);
    const rooms = Number(own.getPropertyValue("--slider-sign")) < 0 ? [after, before] : [before, after];
    if (rooms.join() !== roomed) {
        roomed = rooms.join();
        body.style.setProperty("--slider-room-start", `${rooms[0]}px`);
        body.style.setProperty("--slider-room-end", `${rooms[1]}px`);
    }
    // A readout rides along the band by `translate` and can stand past either end: as far
    // as it is wider than the band, and further by the room a cut side lacks, toward the
    // other side.
    if (readout) {
        const [a, z] = across ? [3, 1] : [0, 2];
        reach[a] = Math.max(reach[a], (over + Math.max(0, -after) - (across ? l : t)) * scale);
        reach[z] = Math.max(reach[z], (over + Math.max(0, -before) - (across ? r : b)) * scale);
    }
    const port = portClip(box, reach);
    const [ox, oy] = [x - room * scale, y - room * scale];
    const cut = port
        ? (() => {
              const [top, right, bottom, left] = [(port[0] - oy) / scale, (port[1] - ox) / scale, (port[2] - oy) / scale, (port[3] - ox) / scale].map(near);
              return `polygon(${left}px ${top}px, ${right}px ${top}px, ${right}px ${bottom}px, ${left}px ${bottom}px)`;
          })()
        : "none";
    if (cut !== clipped) {
        clipped = cut;
        body.style.setProperty("--slider-body-clip", cut);
    }
}

/** Before the body floats: whether the ground is an image, which stays on the band's box. */
function readGround(): void {
    const root = getRootEl();
    const track = root?.querySelector<HTMLElement>(".slider-track");
    if (!root || !track) return;
    root.toggleAttribute("data-image-ground", getComputedStyle(track).backgroundImage !== "none");
}

/** The body's two paths, cut on the grown ground's own box: the ring Reduce Motion shows
    (the ground with the band cut out), and the margin's reach (the ground with the root's
    box cut out). g is read from that box, g out from the band on every side, so no
    registered property is needed (a shadow root's sheet does not register one). */
function cutPaths(l: number, t: number, r: number, b: number): void {
    const body = bodyRef.value;
    const track = body?.querySelector<HTMLElement>(".slider-track");
    const shell = shellRef.value;
    if (!body || !track || !shell) return;
    const tw = track.offsetWidth;
    const th = track.offsetHeight;
    const sw = shell.offsetWidth;
    const sh = shell.offsetHeight;
    const g = Math.max(0, (sw - tw) / 2);
    // Each corner is the sheet's own: the band's and the ground's.
    const band = px(getComputedStyle(track).borderTopLeftRadius);
    const ground = px(getComputedStyle(shell).borderTopLeftRadius);
    const clamp = (v: number, max: number): number => Math.min(Math.max(v, 0), max);
    // The root's border box, from the shell's corner.
    const x0 = clamp(-l - shell.offsetLeft, sw);
    const y0 = clamp(-t - shell.offsetTop, sh);
    const x1 = clamp(body.clientWidth + r - shell.offsetLeft, sw);
    const y1 = clamp(body.clientHeight + b - shell.offsetTop, sh);
    shell.style.setProperty(
        "--slider-ring",
        `path(evenodd, "${rounded(0, 0, sw, sh, ground)} ${rounded(g, g, tw, th, band)}")`,
    );
    shell.style.setProperty(
        "--slider-reach",
        `path(evenodd, "${rounded(0, 0, sw, sh, ground)} M${x0},${y0} H${x1} V${y1} H${x0} Z")`,
    );
}

/** Whether the root is the page's topmost element beside the point of a press or a move on
    the margin: the point is moved onto the root's box, where the page answers. */
function rootTopmost(event: PointerEvent): boolean {
    const root = getRootEl();
    if (!root) return false;
    const box = root.getBoundingClientRect();
    const x = Math.min(Math.max(event.clientX, box.left + 1), box.right - 1);
    const y = Math.min(Math.max(event.clientY, box.top + 1), box.bottom - 1);
    const hit = (root.getRootNode() as Document | ShadowRoot).elementFromPoint(x, y);
    return !!hit && root.contains(hit);
}

/** The floating thumb under a point, by the engine's own hit test, with the thumbs taking
    the pointer for that one read. */
function thumbUnder(x: number, y: number): Element | null {
    const body = bodyRef.value;
    const root = getRootEl();
    if (!body || !root) return null;
    body.setAttribute("data-probe", "");
    try {
        return (root.getRootNode() as Document | ShadowRoot).elementFromPoint(x, y)?.closest(".slider-thumb") ?? null;
    } finally {
        body.removeAttribute("data-probe");
    }
}

/** A move on the margin where the root is not topmost turns the margin off, so the layer
    over the slider takes the next press; a move on the root's own box turns it on. */
function onReachMove(event: PointerEvent): void {
    const root = getRootEl();
    if (!root || !popoverOpen(bodyRef.value)) return;
    if (event.target === shellRef.value) {
        if (!rootTopmost(event)) root.setAttribute("data-reach-off", "");
    } else if (event.target === root || (event.target as Element).localName === "glass-hit") {
        root.removeAttribute("data-reach-off");
    }
}

function followRoot(on: boolean): void {
    if (typeof window === "undefined") return;
    cancelAnimationFrame(following);
    following = 0;
    if (!on) return;
    const frame = (): void => {
        placeBody();
        following = requestAnimationFrame(frame);
    };
    following = requestAnimationFrame(frame);
}

function floatBody(): void {
    const body = bodyRef.value;
    const root = getRootEl();
    if (!root || !body?.showPopover || popoverOpen(body)) return;
    lineage = [];
    for (let el: Element | null = root; el; el = flatParent(el)) {
        lineage.push([el, getComputedStyle(el)]);
    }
    // The body follows a move and an even scale. Under a turned or skewed group the root's
    // drawn box is no longer its own shape, so the slider stays in the page there.
    const box = root.getBoundingClientRect();
    const even = Math.abs(box.width * root.offsetHeight - box.height * root.offsetWidth) <= box.width * root.offsetHeight * 0.01;
    if (!even || lineage.some(([, style]) => blends(style))) {
        lineage = [];
        return;
    }
    readGround();
    sized = placed = painted = clipped = roomed = "";
    // Named only while the body floats: inside a `<fieldset>`, Chromium (149 to 159) draws
    // nothing of a size container whose child names an anchor from the first layout on.
    root.style.setProperty("anchor-name", anchorName);
    body.style.setProperty("position-anchor", anchorName);
    body.showPopover();
    placeBody();
    followRoot(true);
}

function landBody(): void {
    const body = bodyRef.value;
    followRoot(false);
    lineage = [];
    getRootEl()?.removeAttribute("data-reach-off");
    if (body && popoverOpen(body)) body.hidePopover();
    getRootEl()?.style.removeProperty("anchor-name");
    body?.style.removeProperty("position-anchor");
    for (const name of MASK_PROPS) body?.style.removeProperty(`mask-${name}`);
    body?.removeAttribute("data-masked");
    room = 0;
}

function landWhenFolded(): void {
    requestAnimationFrame(() => {
        if (inUse.value) return;
        if (!shellRef.value?.getAnimations?.().length) landBody();
    });
}

/* A transition the next one replaces (a hover leaving as the press ends) is cancelled
   with the fold still to run, so the body lands only once none is left running. */
function onShellEnd(event: TransitionEvent): void {
    const shell = shellRef.value;
    if (event.target !== shell || inUse.value) return;
    if (event.propertyName !== "clip-path" && event.propertyName !== "opacity") return;
    if (!shell?.getAnimations?.().length) landBody();
}

watch(
    inUse,
    (on) => {
        if (on) floatBody();
        else landWhenFolded();
    },
    { flush: "post" },
);

function onRootEnter(event: PointerEvent): void {
    if (event.pointerType === "mouse") hovered.value = true;
}

function onRootLeave(): void {
    hovered.value = false;
}

function onRootFocusIn(event: FocusEvent): void {
    const thumb = (event.target as Element | null)?.closest?.(".slider-thumb");
    const index = thumb ? [...(getRootEl()?.querySelectorAll(".slider-thumb") ?? [])].indexOf(thumb) : -1;
    if (index >= 0) activeIndex.value = index;
    if (lastInputWasKey && !travelPressed) focusKey.value = true;
}

/* The readout's text, for the thumb being changed (the one focused last), and its width,
   the widest text it has had to show, the ends' included. */
const activeIndex = ref(0);
const readoutText = computed(() => {
    const values = own.value;
    const index = Math.min(activeIndex.value, values.length - 1);
    const value = values[index];
    return value === undefined ? "" : (props.valueText?.(value, index) ?? "");
});
/** The value is said over the slider while it is held, but not where every word is drawn. */
const readoutOn = computed(
    () => expandOn.value && !!props.valueText && (!worded.value || unfit.value.size > 0),
);
const readoutCh = ref(0);
watch(
    [readoutText, () => props.min, () => props.max, () => props.valueText],
    () => {
        const texts = [
            readoutText.value,
            props.valueText?.(props.min ?? 0, 0) ?? "",
            props.valueText?.(props.max ?? 100, 0) ?? "",
        ];
        const widest = Math.max(...texts.map((text) => [...text].length));
        if (widest > readoutCh.value) readoutCh.value = widest;
    },
    { immediate: true },
);
const readoutStyle = computed(() => ({
    "--slider-readout-ch": String(readoutCh.value),
    "--slider-pa": String(fractionOf(own.value[Math.min(activeIndex.value, own.value.length - 1)] ?? 0)),
}));

function onRootFocusOut(event: FocusEvent): void {
    if (!getRootEl()?.contains(event.relatedTarget as Node | null)) focusKey.value = false;
}

function onRootPress(): void {
    focusKey.value = false;
}

onMounted(() => {
    watchInput(true);
    const root = getRootEl();
    root?.addEventListener("pointermove", onReachMove, { passive: true });
    root?.addEventListener("pointerenter", onRootEnter);
    root?.addEventListener("pointerleave", onRootLeave);
    root?.addEventListener("focusin", onRootFocusIn);
    root?.addEventListener("focusout", onRootFocusOut);
    root?.addEventListener("pointerdown", onRootPress, true);
});

/* Put away by `KeepAlive` while in use: the slider leaves the page with no `pointerleave`
   and, in WebKit, no `focusout`, so its marks are cleared and its body lands here. */
onDeactivated(() => {
    hovered.value = false;
    focusKey.value = false;
    fingerDown.value = false;
    fingerId = null;
    pace.value = null;
    landBody();
});

onBeforeUnmount(() => {
    watchInput(false);
    const root = getRootEl();
    root?.removeEventListener("pointermove", onReachMove);
    root?.removeEventListener("pointerenter", onRootEnter);
    root?.removeEventListener("pointerleave", onRootLeave);
    root?.removeEventListener("focusin", onRootFocusIn);
    root?.removeEventListener("focusout", onRootFocusOut);
    root?.removeEventListener("pointerdown", onRootPress, true);
    landBody();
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
    if (STEP_KEYS.has(event.key)) {
        if (!isDisabled.value) markTravel();
        focusKey.value = true;
    }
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
   not move, and every later move tracks the pointer 1:1 on the same frame. A press on the
   track is read once the value it set has rendered. */
function onPointerDown(event: PointerEvent): void {
    quietPressFocus(deepActive());
    const target = event.target as Element | null;
    const thumb = target?.closest?.(".slider-thumb");
    if (thumb) takeOffset(thumb, event);
    else if (target) void nextTick(() => takeOffset(target, event, true));
}

let readingOffset = false;
/** Hands reka a move at the press point, which it reads the grab's offset from. After a
 *  press on the track the thumb is still travelling there, so its travel is read at its end
 *  and put back: an offset read on the way sends a quick drag back toward the old value. */
function takeOffset(target: Element, event: PointerEvent, arrived = false): void {
    if (!target.hasPointerCapture(event.pointerId)) return;
    const thumbs = arrived ? [...(getRootEl()?.querySelectorAll(".slider-thumb") ?? [])] : [];
    // A slider gone since the press, or one with no layout (a site's unit test), has no thumb to read.
    if (arrived && !thumbs[0]?.getBoundingClientRect().width) return;
    const travels = thumbs.flatMap((thumb) =>
        (thumb.getAnimations?.() ?? []).map((a) => ({ a, at: a.currentTime })),
    );
    for (const { a } of travels) {
        // Short of the end, so the travel is not finished by the read.
        const end = Number(a.effect?.getComputedTiming().endTime);
        if (Number.isFinite(end)) a.currentTime = end - 0.01;
    }
    readingOffset = true;
    target.dispatchEvent(
        new PointerEvent("pointermove", {
            bubbles: true,
            clientX: event.clientX,
            clientY: event.clientY,
            pointerId: event.pointerId,
            pointerType: event.pointerType,
            isPrimary: event.isPrimary,
        }),
    );
    readingOffset = false;
    for (const { a, at } of travels) if (at !== null) a.currentTime = at;
}

const motionAxis = useMotionAxis(() => props.motion);

/** A value's place between min and max, from 0 to 1. */
function fractionOf(value: number): number {
    const min = props.min ?? 0;
    const max = props.max ?? 100;
    if (max === min) return 0;
    return Math.min(1, Math.max(0, (value - min) / (max - min)));
}

const hostStyle = computed<Record<string, string>>(() => {
    const values = own.value;
    return {
        ...(motionAxis.hostStyle.value ?? {}),
        "--slider-p": String(fractionOf(values[values.length - 1] ?? props.min ?? 0)),
        "--slider-p0": String(values.length > 1 ? fractionOf(values[0] ?? 0) : 0),
        ...(stopList.value.length ? { "--slider-cuts": String(stopList.value.length - 1) } : {}),
        ...(wordRoom.value ? { "--slider-word-pitch": `${wordRoom.value}px` } : {}),
        ...(recut.value === null ? {} : { "--slider-recut-from": `${recut.value}px` }),
        ...(pace.value
            ? { "--slider-step-duration": `${pace.value.ms}ms`, "--slider-step-curve": pace.value.curve }
            : {}),
    };
});

/* THE STOPS (styles.css). A dot, or the site's mark, at each value the Slider can rest on,
   over the fill. A stop is passed where the fill lies under it, its cap's own included. */
const stopList = computed<SliderStop[]>(() =>
    v.value === "spectrum"
        ? []
        : resolveStops(props.stops, props.min ?? 0, props.max ?? 100, props.step ?? 1),
);
const worded = computed(
    () => stopList.value.length > 0 && !!slots.word && props.orientation !== "vertical",
);
/** A plot is a horizontal scrubber's. Asked at each render, since a slot can come and go. */
const plotted = (): boolean => !!slots.plot && v.value !== "spectrum" && props.orientation !== "vertical";
/** The end of the band a word stands flush with: the first and the last word's. */
function edgeOf(stop: SliderStop): "start" | "end" | undefined {
    if (stop.position > 0 && stop.position < 1) return undefined;
    return stop.position === 0 === !props.inverted ? "start" : "end";
}
const NEAR = 1e-6;
const isCurrent = (stop: SliderStop): boolean =>
    own.value.some((value) => Math.abs(fractionOf(value) - stop.position) < NEAR);
function isPassed(stop: SliderStop): boolean {
    const ends = own.value.map(fractionOf);
    const from = isRange.value ? Math.min(...ends) : 0;
    return stop.position > from - NEAR && stop.position < Math.max(...ends) + NEAR;
}

/* NO TWO WORDS MEET. The stops stand as far apart as the words need (`wordPitch`), and
   where the row is too narrow for that the words that would meet are left out
   (`fitWords`), evenly, the two ends' kept. Both are read from the words' own boxes: once
   as the Slider mounts, before anything is drawn, and again whenever the row or a word
   changes size, before that frame is drawn. */
/** What the stops are spaced for, wide enough that two words do not read as one phrase, and
 *  the least a narrower row may close it to before a word is left out. */
const WORD_GAP = 12;
const LEAST_GAP = 8;
const wordsRef = useTemplateRef<HTMLElement>("wordsRef");
const wordRoom = ref(0);
const unfit = ref<ReadonlySet<number>>(new Set());
const fitted = ref(false);
let wordSizes: ResizeObserver | null = null;
let roomFrame = 0;

function layWords(): void {
    const root = getRootEl();
    const track = root?.querySelector<HTMLElement>(".slider-track");
    const row = wordsRef.value;
    // Hidden, it has no boxes to read, and is read when it shows.
    if (!root || !track || !row?.offsetWidth) return;
    const words = [...row.children].flatMap((word, index) => {
        const box = word.firstElementChild!.getBoundingClientRect();
        const stop = stopList.value[index];
        return stop && box.width > 0 ? [{ index, at: stop.position, start: box.left, end: box.right }] : [];
    });
    const scale = row.getBoundingClientRect().width / row.offsetWidth || 1;
    const out = fitWords(words, LEAST_GAP * scale);
    if ([...out].join() !== [...unfit.value].join()) unfit.value = out;
    const room = wordPitch(
        words.map(({ at, start, end }) => ({ at, width: (end - start) / scale })),
        stopList.value.length - 1,
        track.offsetHeight,
        WORD_GAP,
    );
    if (room !== wordRoom.value) {
        // Not in the observer's own frame, whose loop a changed root would run again.
        if (fitted.value) {
            cancelAnimationFrame(roomFrame);
            roomFrame = requestAnimationFrame(() => (wordRoom.value = room));
        } else wordRoom.value = room;
    }
    fitted.value = true;
}

function watchWords(): void {
    wordSizes?.disconnect();
    const root = getRootEl();
    const row = wordsRef.value;
    if (!root || !row) return;
    layWords();
    if (typeof ResizeObserver === "undefined") return;
    wordSizes = new ResizeObserver(layWords);
    wordSizes.observe(root);
    for (const word of row.children) wordSizes.observe(word.firstElementChild!);
}
onMounted(watchWords);
watch([stopList, worded], watchWords, { flush: "post" });
onBeforeUnmount(() => {
    wordSizes?.disconnect();
    cancelAnimationFrame(roomFrame);
});

/* When the site changes the count the box takes its new length at once, and the painted
   band rides from the length it had. The stops that go fade meanwhile. */
const recut = ref<number | null>(null);
const leaving = ref<SliderStop[]>([]);
let recutTimer: ReturnType<typeof setTimeout> | undefined;
watch(stopList, (next, last) => {
    // The list is made again with any prop it reads; the same count, or none, measures nothing.
    if (!next.length || !last.length || next.length === last.length) return;
    if (props.stops === "fill" || props.orientation === "vertical") return;
    const root = getRootEl();
    const track = root?.querySelector<HTMLElement>(".slider-track");
    if (!root || !track?.offsetWidth) return;
    recut.value = track.offsetWidth;
    // Past the new end by the same pitch, so each fades where it stood.
    leaving.value = last
        .slice(next.length)
        .map((stop) => ({ ...stop, position: stop.index / (next.length - 1) }));
    clearTimeout(recutTimer);
    recutTimer = setTimeout(() => {
        recut.value = null;
        leaving.value = [];
    }, msOf(getComputedStyle(root).getPropertyValue("--duration-fast")) || 0);
});
onBeforeUnmount(() => clearTimeout(recutTimer));

/* A STEP TRAVELS (styles.css). A key step, and a press on the track away from a thumb,
   mark the root before the value they make reaches the DOM; the mark belongs to that one
   value change and is dropped before any later value is written, when the travel ends,
   and when the press turns into a drag. A step that moves nothing (a key at an end)
   starts no travel, and its mark is dropped two frames on. A value written from outside
   after a moment's quiet travels the same way (below). */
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
    // A page with no Web Animations (a site's unit test in happy-dom or jsdom) runs no
    // transition to wait for.
    if (typeof root.getAnimations !== "function") return false;
    return root
        .getAnimations({ subtree: true })
        .some((a) => (a as CSSTransition).transitionProperty === "translate");
}

function markTravel(): void {
    pace.value = null;
    const root = getRootEl();
    if (!root) return;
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
    if (event.button > 0 || isDisabled.value) return;
    if ((event.target as Element | null)?.closest?.(".slider-thumb")) return;
    markTravel();
}

function onTravelMove(): void {
    // Each stop a drag crosses is a travel of its own, which ends itself, and the move that
    // reads a press's offset is no drag.
    if (stopList.value.length || readingOffset) return;
    if (travelPressed && travelOwed === 0) dropTravel();
}

function onTravelRelease(event: PointerEvent): void {
    travelPressed = false;
    if (event.pointerId === fingerId) {
        fingerDown.value = false;
        fingerId = null;
    }
}

/** A glide's end, or its cancel: once no part's glide still runs, the root rests with no
 *  pace and no mark. An earlier glide's end that comes as a new one is marked finds the
 *  new one running (reading the animations brings the style up to date first). */
function onTravelEnd(event: TransitionEvent): void {
    if (event.propertyName !== "translate") return;
    const root = getRootEl();
    if (!root || (!pace.value && !root.hasAttribute("data-travel"))) return;
    if (travelLeft(root) > 0) return;
    pace.value = null;
    if (travelOwed === 0) dropTravel();
}

/* A VALUE WRITTEN FROM OUTSIDE GLIDES. Glass tells a set value from a stream by the time
   since the previous value written from outside, never by its source. A travel's length
   (`setMs`) is the present spring's 200 ms at the default tempo and the short clock
   under Reduce Motion, as the sheet resolves it.
   - After a quiet of two travels' length or more, so the thumb has rested at least a
     travel's length, it is a set: a preset, a reset, a typed number, a stream's first
     value. It travels as a key step does, on the present spring, which comes to rest at
     the value without passing it, so a set never runs past an end.
   - Sooner, it is one value of a stream (a clock, a linked control under a drag). It
     glides on a linear curve over one and a half times the stream's interval, up to a
     travel's length. The stream's interval is the longest of its recent intervals: a
     longer one raises it at once, a shorter one brings it an eighth of the way down. So
     each glide outlasts the gaps of an uneven stream, and a value that comes a little
     late meets a thumb still moving; a steady stream moves at its own speed, one and a
     half intervals behind. A gap of more than three intervals, or of a travel's length,
     is a pause, after which the interval is taken afresh. No value lands.
   - A write while a glide runs turns it from where the thumb is drawn (a transition
     retargets from its current value) and never ends sooner than it would have, save
     a write back to the value the running glide set out from, which CSS returns at the
     speed it went. When the glide in flight has longer left than the write's own glide
     (a set's travel, the glide after a pause, a slower cadence's), the turn eases out,
     starting at up to three times its mean speed and evening out as its time left
     comes down to the write's glide. So a stream that starts while the thumb is still
     is met by the time that glide would have ended, and a stream that speeds up is
     followed without a jump.
   Each glide starts on the frame the value was written after, so a value written
   between frames does not cost a frame held still.
   The component writes each glide's length and curve on the root with the value, and
   takes them off once no part's glide runs: at a glide's end or cancel, and two frames
   after a write that starts none (a hidden slider, a value past an end). A value equal
   to the one shown is no write, so a parent that renders a stepped clock every frame
   moves the thumb, and starts its interval, only when the step changes. */
const pace = ref<{ ms: number; curve: string } | null>(null);
let writtenAt = Number.NEGATIVE_INFINITY;
/** The stream's interval, the longest of its recent intervals; 0 after a set or a pause,
 *  so the next is taken afresh. */
let intervalMs = 0;
let setMs = 0;
let paceToken = 0;

/** The longest time a running glide of the slider's has left, in ms. */
function travelLeft(root: HTMLElement): number {
    if (typeof root.getAnimations !== "function") return 0;
    let left = 0;
    for (const a of root.getAnimations({ subtree: true })) {
        if ((a as CSSTransition).transitionProperty !== "translate") continue;
        const t = a.effect?.getComputedTiming();
        if (typeof t?.endTime !== "number" || typeof t.localTime !== "number") continue;
        left = Math.max(left, t.endTime - t.localTime);
    }
    return left;
}

/** A travel's length as the sheet resolves it under the root's motion, in ms: the
 *  lane's one transition, read while the root is marked and no pace is written. */
function readSetMs(root: HTMLElement): number {
    const lane = root.querySelector(".slider-lane");
    const d = lane ? getComputedStyle(lane).transitionDuration.split(",")[0].trim() : "";
    const ms = d.endsWith("ms") ? parseFloat(d) : parseFloat(d) * 1000;
    return Number.isFinite(ms) ? ms : 0;
}

/** Two frames after a write: takes the write's pace off the root if no glide runs and no
 *  later write has come. */
function settlePace(root: HTMLElement): void {
    const token = ++paceToken;
    requestAnimationFrame(() =>
        requestAnimationFrame(() => {
            if (token === paceToken && pace.value && travelLeft(root) === 0) pace.value = null;
        }),
    );
}

/** Starts the glides a write began at the document timeline's current time: the latest
 *  frame's time in Chromium, and a time between that frame and the write in WebKit, but
 *  never more than 1000/60 ms before the write (a frame at 60 Hz, two at 120). A glide
 *  sets out from where the thumb was last drawn; an engine that starts it only on the next
 *  frame (WebKit, for a value written between frames) draws that next frame where the last
 *  one was, a frame held still at each value a timer writes. */
function startOnWriteFrame(root: HTMLElement): void {
    const at = document.timeline?.currentTime;
    if (typeof at !== "number" || typeof root.getAnimations !== "function") return;
    // Never further back than a 60 Hz frame before the write: while a page asks for frames,
    // Chromium's timeline keeps the last frame's time through a long task, so a value
    // written in or after one would start its glide most of the way through.
    const start = Math.max(at, performance.now() - 1000 / 60);
    for (const a of root.getAnimations({ subtree: true })) {
        if ((a as CSSTransition).transitionProperty !== "translate") continue;
        if (a.playState === "running" && a.startTime === null) a.startTime = start;
    }
}

function paceWrite(): void {
    const root = getRootEl();
    const now = performance.now();
    const since = now - writtenAt;
    writtenAt = now;
    if (!root) return;
    if (since >= 2 * setMs) {
        intervalMs = 0;
        markTravel();
        settlePace(root);
        void nextTick(() => {
            if (root.hasAttribute("data-travel") && !pace.value) setMs = readSetMs(root);
            startOnWriteFrame(root);
        });
        return;
    }
    const pause = since >= setMs || (intervalMs > 0 && since > 3 * intervalMs);
    if (pause) intervalMs = 0;
    else if (since > intervalMs) intervalMs = since;
    else intervalMs += (since - intervalMs) / 8;
    const glide = Math.min(setMs, 1.5 * Math.max(since, intervalMs));
    const left = travelLeft(root);
    // A longer glide in flight is turned over the time it has left: a cubic ease-out when
    // that is twice the write's glide or more, even as it comes down to the write's glide.
    const a = left > glide ? Math.min(1, (left - glide) / glide) : 0;
    const curve = a > 0
        ? `cubic-bezier(0.333, ${((1 + 2 * a) / 3).toFixed(3)}, 0.667, ${((2 + a) / 3).toFixed(3)})`
        : "linear";
    pace.value = { ms: Math.round(Math.max(left, glide) * 10) / 10, curve };
    settlePace(root);
    void nextTick(() => startOnWriteFrame(root));
}

/* EACH END OF A RANGE IS NAMED. reka names an unlabelled range's thumbs "Minimum" and
   "Maximum", and a labelled one's both after the group, so a drawer with two range
   sliders read "Minimum" twice and a screen reader could not say which control, or
   which end, it was on. A range's thumbs take the group's own name plus the end:
   "Funding years, from" and "Funding years, to". A group named by `aria-labelledby` is
   composed by reference, so the visible label stays the one source; one named by
   `aria-label` is composed as a string. A single thumb takes the group's name as given. */
const isRange = computed(() => own.value.length > 1);
/** A knob at the fill's end: on each end of a range, and on a single value when the
 *  site asks for one. The spectrum's ring is its own mark. */
const knobbed = computed(() => v.value !== "spectrum" && (props.knob ?? isRange.value));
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
/** Words are the eye's alone: the thumb says `valueText`, or else the number. */
const warnWords = () => {
    if (!worded.value) return;
    if (!props.valueText) {
        console.warn(
            "[Slider] `#word` without `valueText`: a screen reader hears the number, not the " +
                "word under the stop. Pass the same words to `valueText`.",
        );
    }
};
try {
    if (process.env.NODE_ENV !== "production") {
        onMounted(warnNameless);
        onMounted(warnWords);
    }
} catch {
    // No replacement: no warning.
}
</script>

<template>
    <SliderRoot
        data-engagement="held"
        v-slot="{ modelValue: values }"
        data-slot="slider"
        data-control-target
        ref="sliderRootRef"
        class="glass-slider"
        :class="props.class"
        :data-variant="v"
        :data-range="isRange || undefined"
        :data-thumbless="(v !== 'spectrum' && !knobbed) || undefined"
        :data-expand="expandOn || undefined"
        :data-hover="(expandOn && hovered) || undefined"
        :data-focus-key="(expandOn && focusKey) || undefined"
        :data-pressed="(expandOn && fingerDown) || undefined"
        :data-motion-count="pressMotions > 2 ? pressMotions : undefined"
        :data-size="s"
        :data-stops="stopList.length ? (props.stops === 'fill' ? 'fill' : '') : undefined"
        :data-marked="(stopList.length && $slots.stop) ? '' : undefined"
        :data-worded="worded ? '' : undefined"
        :data-plotted="plotted() ? '' : undefined"
        :data-recut="recut !== null ? '' : undefined"
        :data-invalid="props.invalid || undefined"
        :data-held="heldMark(isHeld)"
        :data-inverted="props.inverted || undefined"
        :data-motion="motionAxis.dataMotion.value"
        :data-touch="touched || undefined"
        :style="hostStyle"
        v-bind="mergeProps(forwarded, rootAttrs)"
        :disabled="isDisabled"
        :dir="props.dir ?? direction"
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
        <!-- First, so the body and its thumbs lie over it. -->
        <HitArea shared />
        <!-- The two ends' names, referenced by each thumb's `aria-labelledby` after the
             group's own label (hidden nodes still name: accname computes from the text of
             a referenced node whether or not it renders). -->
        <template v-if="isRange && $attrs['aria-labelledby']">
            <span :id="`${endId}-0`" hidden>from</span>
            <span :id="`${endId}-1`" hidden>to</span>
        </template>
        <!--
            The body: the track and the thumbs. While the slider is in use it floats in
            the top layer over the root's box, and the shell, the track's ground, grows
            round the band there. At rest it is in the page's flow.
        -->
        <span
            ref="bodyRef"
            class="slider-body"
            :popover.attr="expandOn ? 'manual' : undefined"
        >
        <span
            v-if="expandOn"
            ref="shellRef"
            class="slider-shell"
            aria-hidden="true"
            @transitionend="onShellEnd"
            @transitioncancel="onShellEnd"
        />
        <SliderTrack class="slider-track track-well">
            <span
                v-if="marks.length && !stopList.length"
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
                THE LANE AND THE FILL (styles.css). The fill is a capsule as long as the
                track, moved inside the lane by the value's fraction so its end cap lands
                on the thumb's centre; with two thumbs the lane moves by the lower one's.
                A plain span: reka's range wrote two layout offsets on every value.
            -->
            <span class="slider-lane">
                <span class="slider-range" />
            </span>
            <span
                v-if="stopList.length"
                class="glass-value-marks slider-stops"
                aria-hidden="true"
                :data-orientation="props.orientation === 'vertical' ? 'vertical' : undefined"
                :data-inverted="props.inverted || undefined"
            >
                <span
                    v-for="stop in [...stopList, ...leaving]"
                    :key="stop.index"
                    class="glass-value-mark slider-stop"
                    :data-passed="isPassed(stop) || undefined"
                    :data-gone="stop.index >= stopList.length || undefined"
                    :style="{ '--value-mark-position': `${stop.position * 100}%` }"
                >
                    <span v-if="$slots.stop" class="slider-seat">
                        <slot
                            name="stop"
                            :value="stop.value"
                            :index="stop.index"
                            :passed="isPassed(stop)"
                            :current="isCurrent(stop)"
                        />
                    </span>
                </span>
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
        >
            <span v-if="knobbed" class="slider-knob" aria-hidden="true" />
        </SliderThumb>
        <span
            v-if="readoutOn"
            class="slider-readout"
            aria-hidden="true"
            :style="readoutStyle"
            >{{ readoutText }}</span
        >
        </span>
        <!-- The plot keeps the page's place too, over the band, while the body floats. -->
        <span v-if="plotted()" class="slider-plot" dir="ltr" aria-hidden="true">
            <slot name="plot" :values="own" />
        </span>
        <!-- The words keep the page's place: the root holds their row under the band. -->
        <span
            v-if="worded"
            ref="wordsRef"
            class="slider-words"
            aria-hidden="true"
            :data-fitted="fitted || undefined"
        >
            <span
                v-for="stop in stopList"
                :key="stop.index"
                class="slider-word"
                :data-current="isCurrent(stop) || undefined"
                :data-edge="edgeOf(stop)"
                :data-unfit="unfit.has(stop.index) || undefined"
                :style="{ '--slider-at': props.inverted ? 1 - stop.position : stop.position }"
                ><span><slot name="word" :value="stop.value" :index="stop.index" :current="isCurrent(stop)" /></span
            ></span>
        </span>
    </SliderRoot>
</template>
