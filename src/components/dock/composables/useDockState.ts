import { computed, ref, watch, onUnmounted } from "vue";
import type { ComputedRef, Ref } from "vue";
import { deepActive } from "../../_shared/focus";
import { isTeleportedTarget } from "../../_shared/overlay/isTeleportedTarget";
import type { DockHoldKind } from "./dockContext";
import {
    DOCK_COLLAPSE_DELAY_MS,
    DOCK_HOVER_LINGER_MS,
    DOCK_LONG_PRESS_MS,
    DOCK_LONG_PRESS_SLOP_PX,
    HOVER_INTENT_MS,
} from "../constants";
import type { DockExpandOn } from "./useDockShellProps";

export interface UseDockStateOptions {
    /** Delay before auto-collapse after mouse leaves (ms). Defaults to
     * `DOCK_COLLAPSE_DELAY_MS`, the one idle window every GlassDock reads. */
    collapseDelay?: number;
    /** Root element ref — used for contains() checks */
    rootEl: Ref<HTMLElement | null>;
    /** Disable collapse behavior and keep the dock expanded. */
    alwaysExpanded?: Ref<boolean> | boolean;
    /** The dock rests open and its own writers stay quiet, while a
     *  host's `expand()` and `collapse()` still drive it. */
    restsOpen?: Ref<boolean>;
    /** What opens the dock: a hover dwell (default) or a press. Under `"press"` the
     *  hover and focus-in writers are inert, and focus leaving the dock and its portals
     *  collapses it; a dock open without a press folds on the idle window only once the
     *  mount (`initialExpanded`) or a `release()` arms it, never after `expand()` alone. */
    expandOn?: Ref<DockExpandOn> | DockExpandOn;
    /** The hover intent in ms, read as each hover starts. Unset, the root's
     *  `--dock-intent` token, else `HOVER_INTENT_MS`. */
    hoverIntent?: Ref<number | undefined> | number;
    /* ~~`interaction`: `"manual"` suppresses every environmental writer at BOTH
       poles, leaving only `expand()`/`collapse()` — the consumer owns posture~~ —
       [2026-08-12 · BK #47 W1 SURFACE] STRUCK with the `interaction` dock prop. The
       pole turned this state machine off wholesale; `expand()`/`collapse()` are
       exposed regardless, so a consumer that drives posture still drives it. */
    /** Mount-only posture for a collapsible dock. */
    initialExpanded?: boolean;
    /** Ref that suppresses click-away during an active dock animation. */
    isTransitioning?: Ref<boolean>;
    /** Owner id for dock-owned teleported targets. */
    dockId?: string;
    /** Called on every state transition */
    onStateChange?: (newState: DockState, oldState: DockState) => void;
}

export type DockState = "collapsed" | "hover" | "pinned";

/**
 * Canonical return shape for `useDockState`, paralleling other named composable return
 * types. It lets consumers wrapping `<GlassDock>` (or
 * authoring a custom dock chassis) can type the composable handle from `/api`
 * or the `/dock` subpath without reaching for `ReturnType<typeof useDockState>`.
 */
export interface UseDockStateReturn {
    /** Three-state machine: `"collapsed" | "hover" | "pinned"`. */
    state: Ref<DockState>;
    /** `true` whenever `state !== "collapsed"` — derived ref. */
    expanded: Ref<boolean>;
    /** `true` whenever `state === "pinned"` — derived ref. */
    isPinned: Ref<boolean>;
    /**
     * `true` whenever at least one child token holds the dock open via `keepOpen`
     * — the MORPH hold (posture). An armed search field or an open popover is one;
     * a hand is not implied. It governs the collapse timer and the click-away, and
     * it drives NO paint.
     */
    isHeld: ComputedRef<boolean>;
    /**
     * `true` while at least one `keepOpen("grasp")` token is live — an actual
     * POINTER hold on a descendant control. The dock's `data-held` edge and the
     * grasp register (glass/grasp.css) read THIS, never `isHeld`: the material
     * answers a hand, and "a popover is open" is not one.
     */
    graspHeld: ComputedRef<boolean>;
    /** Mouseenter handler — cancels a pending fold, and arms the hover intent when the root's own `pointerenter` did not (an enter that sent only this event). The root's `pointerenter` starts the hover, or arms it for the first pointer move inside; the intent dwell runs only while the pointer is off a folded dock's persistent regions. */
    onMouseEnter: () => void;
    /** Mouseleave handler — schedules `hover → collapsed` after `collapseDelay`. */
    onMouseLeave: (e?: MouseEvent) => void;
    /** Focusin handler — transitions `collapsed → hover` (keyboard parity with mouse). */
    onFocusIn: (e?: FocusEvent) => void;
    /** Focusout handler — schedules `hover → collapsed` when focus leaves the dock. */
    onFocusOut: (e: FocusEvent) => void;
    /** Click handler on the collapsed layer — transitions to `pinned`. */
    onClickCollapsed: () => void;
    /** Increment hold ref-count; suppresses timer-based collapse. */
    keepOpen: (kind?: DockHoldKind) => void;
    /** Decrement hold ref-count; allows timer-based collapse when count reaches 0. */
    release: (kind?: DockHoldKind) => void;
    /** Imperative open — forces `state = "hover"` (no-op when `alwaysExpanded`; crosses `restsOpen`). */
    expand: () => void;
    /** Imperative close — forces `state = "collapsed"` (no-op when `alwaysExpanded`; crosses `restsOpen`). */
    collapse: () => void;
}

/**
 * Dock state machine with three states and ref-counted child holds.
 *
 * ```
 * State Machine:
 *   COLLAPSED ──(a pointer moving in, or moving after it, or focusin)──→ HOVER
 *   HOVER ──(mouseleave + timeout)──→ COLLAPSED
 *   HOVER ──(clickCollapsed)──→ PINNED
 *   PINNED ──(clickOutside)──→ COLLAPSED
 *   Any ──(alwaysExpanded=true)──→ PINNED
 *
 * keepOpen/release ref-counting prevents both timer-based collapse and
 * click-away dismissal while a descendant owns an active hold.
 *
 * Teleported targets (reka-ui portals, floating panels, dock popovers)
 * are treated as "inside the dock" for mouse/focus/click-away purposes.
 * ```
 */
/* The page-wide last pointer position for the move test. The dock's own listeners run
   before this one (it sits on window, bubbling), so they compare against the previous
   event's coordinates.
   The record holds only while the page sees the pointer's moves (11.1.x), so it is lost
   when the page stops seeing them: the pointer goes into a frame, whose moves are the
   frame's; it leaves the page (a `pointerout` to nothing, which a native drag also sends);
   a context menu or a select's list opens; the window loses focus; the page is hidden.
   While it is lost, a pointer event proves a move only by the movement the engine
   reports, so a dock the page scrolls under a pointer that moved unseen stays shut. */
const lastPointer = { x: Number.NaN, y: Number.NaN, lost: false };
const losePointer = () => void (lastPointer.lost = true);
/* THE KEYBOARD'S FOCUS (11.2.1, dock-linger). `keyed`: the reader's last press was a key. A
   keydown sets it and a pointer's press clears it; a bare modifier, or a key held with Meta,
   Control or Alt (a shortcut, an app switch), leaves it as it was. `nav`: that key moves focus
   (Tab, an arrow, Home, End). `keyFocus`: where the keyboard put focus: where such a key moved
   it, where any other key moved it on from focus the keyboard already had (`lastFocus`), or a
   field a key typed into. So a key pressed over focus already standing moves nothing, and the
   focus an overlay hands back to its trigger after Escape or Enter is the keyboard's only if
   the focus it left was. A pointer's press clears it, and so does a fold of the dock it stands
   in. Two focus moves place nothing: the fold's own hand-off (`handFocus`), and the window
   giving focus back to the element that had it before an app or tab switch. */
let keyed = false;
let nav = false;
let lastFocus: Element | null = null;
let keyFocus: Element | null = null;
let handing = false;
let returnTo: Element | null = null;
const hitOf = (e: Event): Element | null => {
    const t = e.composedPath()[0];
    return t instanceof Element ? t : null;
};

/** The fold hands focus to the summary or the first persistent seat (`GlassDock`): the
 *  dock's own move, which neither opens the dock nor is the keyboard's. */
export function handFocus(el: HTMLElement): void {
    handing = true;
    el.focus({ preventScroll: true });
    handing = false;
}
export const handingFocus = (): boolean => handing;
const POINTER_LOST: ReadonlyArray<readonly [string, (e: Event) => void]> = [
    ["pointerover", (e) => {
        const hit = e.composedPath()[0];
        if (hit instanceof Element && hit.matches("iframe, object, embed")) losePointer();
    }],
    ["pointerdown", (e) => {
        const p = e as PointerEvent;
        keyed = false;
        keyFocus = null;
        // A mouse or pen press places the pointer too: it is where the pointer stands.
        if (p.pointerType !== "touch") {
            lastPointer.x = p.clientX;
            lastPointer.y = p.clientY;
            lastPointer.lost = false;
        }
        if (hitOf(e)?.closest("select")) losePointer();
    }],
    ["keydown", (e) => {
        const k = e as KeyboardEvent;
        const bare = k.key === "Shift" || k.key === "Control" || k.key === "Alt" || k.key === "Meta";
        if (bare || k.metaKey || k.ctrlKey || k.altKey) return;
        keyed = true;
        nav = /^(Tab|Arrow\w+|Home|End)$/.test(k.key);
    }],
    ["focusin", (e) => {
        const at = hitOf(e);
        const onward = !!keyFocus && keyFocus === lastFocus;
        if (at !== returnTo) keyFocus = keyed && !handing && (nav || onward) ? at : null;
        returnTo = null;
        lastFocus = at;
    }],
    ["beforeinput", (e) => {
        if (keyed) keyFocus = hitOf(e);
    }],
    ["pointerout", (e) => {
        if (!(e as PointerEvent).relatedTarget) losePointer();
    }],
    ["contextmenu", losePointer],
    // The window's own blur; an element's blur reaches this capture listener too.
    ["blur", (e) => {
        if (e.target instanceof Node) return;
        losePointer();
        returnTo = deepActive();
    }],
    ["visibilitychange", () => {
        if (document.visibilityState === "hidden") losePointer();
    }],
];
/* One set of page-wide listeners for every mounted dock, attached with the first and taken
   off with the last, which forgets the record (11.2.1: a key pressed while an earlier dock
   was mounted is forgotten once no dock is). */
let pointerWatchers = 0;
const onPagePointerMove = (e: PointerEvent) => {
    lastPointer.x = e.clientX;
    lastPointer.y = e.clientY;
    lastPointer.lost = false;
};
function trackPointer(): () => void {
    if (typeof window === "undefined") return () => {};
    if (pointerWatchers++ === 0) {
        window.addEventListener("pointermove", onPagePointerMove, { passive: true });
        for (const [type, listener] of POINTER_LOST) {
            window.addEventListener(type, listener, { capture: true, passive: true });
        }
    }
    return () => {
        if (--pointerWatchers > 0) return;
        window.removeEventListener("pointermove", onPagePointerMove);
        for (const [type, listener] of POINTER_LOST) {
            window.removeEventListener(type, listener, { capture: true });
        }
        Object.assign(lastPointer, { x: Number.NaN, y: Number.NaN, lost: false });
        keyed = false;
        nav = false;
        lastFocus = null;
        keyFocus = null;
        returnTo = null;
    };
}

export function useDockState(options: UseDockStateOptions): UseDockStateReturn {
    // The collapse delay is the one idle window, `DOCK_COLLAPSE_DELAY_MS` (six
    // seconds), a forgiving window before auto-collapse. The ~60ms HOVER_INTENT_MS
    // intent dwell is kept as a sweep-past guard. The stationary, state-sized hit frame
    // removes the moving-edge recheck because it never sweeps the cursor.
    const {
        collapseDelay = DOCK_COLLAPSE_DELAY_MS,
        rootEl,
        alwaysExpanded = false,
        restsOpen,
        expandOn = "hover",
        hoverIntent,
        initialExpanded = false,
        isTransitioning,
        dockId,
        onStateChange,
    } = options;

    const getAlwaysExpanded = () =>
        typeof alwaysExpanded === "boolean" ? alwaysExpanded : alwaysExpanded.value;
    /* The ONE predicate every environmental posture writer early-returns under: the
       force-pinned pole. The imperative `expand()`/`collapse()` pair crosses it. */
    const isQuiet = () => getAlwaysExpanded() || !!restsOpen?.value;
    /* Under `expandOn: "press"` only a press (or Enter/Space on the summary) opens the
       dock; the hover and focus-in writers never run. */
    const pressOnly = () =>
        (typeof expandOn === "string" ? expandOn : expandOn.value) === "press";

    const state = ref<DockState>(
        isQuiet() ? "pinned" : initialExpanded ? "hover" : "collapsed",
    );
    const expanded = computed(() => state.value !== "collapsed");
    const isPinned = computed(() => state.value === "pinned");

    let collapseTimer: ReturnType<typeof setTimeout> | null = null;
    /* Why the dock is open, for its wait: a hover or a focus (`DOCK_HOVER_LINGER_MS`), or a
       press, a mount open or a host's `expand()` (the idle window). */
    let byHover = false;
    const open = (hover: boolean) => {
        byHover = hover;
        setState("hover");
    };
    /* TWO COUNTS, TWO FACTS. `keepOpenCount` is POSTURE — every token, of either
       kind, suppresses timer-based collapse and click-away. `graspCount` is the
       HAND — only a live pointer hold takes one (`keepOpen("grasp")`, acquired by
       `useDockHold` off a native `pointerdown`/`touchstart` on the resolved host).
       The split exists because the grasp register (glass/grasp.css) is a
       direct-manipulation answer to a finger: sourced from the posture count it
       engaged the held optic — 0.6× ink, 1.625× blur, the plate's clip and grain
       stood down — for the entire time a search field or a popover was open, which
       is a state, not a touch. A grasp is also a posture hold (a finger down must
       hold the dock open), so it takes both counts and releases both. */
    const keepOpenCount = ref(0);
    const graspCount = ref(0);
    const isHeld: ComputedRef<boolean> = computed(() => keepOpenCount.value > 0);
    const graspHeld: ComputedRef<boolean> = computed(() => graspCount.value > 0);
    let removeClickAway: (() => void) | null = null;
    let installClickAwayFrame: number | null = null;
    let isCollapsing = false;
    /* Whether the last press the page saw was a finger's (FOLDS WHEN A TAP GOES INTO A
       FRAME, below). Before any press, whether the page's main pointer is coarse: a
       phone's first tap can be the one into a frame. */
    let lastPressTouch =
        typeof window !== "undefined" &&
        window.matchMedia?.("(pointer: coarse)").matches === true;

    /* The hover intent dwell is a genuine sweep-past guard. A collapsed→hover expansion
       from a real pointer move inside (`onPointerMoveInside`) is deferred briefly;
       a spurious enter from a fast cursor sweep is canceled by the immediately-following
       leave (which clears the pending dwell via `clearHoverIntent`) before it commits. A
       genuine human hover dwells past the window and expands. The dwell is bypassed for
       focus parity (`onFocusIn` stays instant — a keyboard focus is never a sweep artefact).

       The moving-edge-sweep recheck is absent
       (`isMorphingEdgeSweep` + `EDGE_BAND_PX` + the `onMouseLeave` geometry recheck, ~120L):
       because enter/leave listeners live on a stationary, state-sized hit
       frame that never sweeps under the cursor, so a hit frame that does not move cannot
       re-fire enter↔leave — there is nothing to guard. Clean break, no alias. */
    let hoverIntentTimer: ReturnType<typeof setTimeout> | null = null;

    function clearHoverIntent() {
        if (hoverIntentTimer) {
            clearTimeout(hoverIntentTimer);
            hoverIntentTimer = null;
        }
    }

    /* THE PRESS HOLDS THE POSTURE (value.js O-110, ask 2). An environmental expand (a
       focus-in, a hover-intent dwell) that lands while a press on the dock is still in
       flight waits for that press to resolve. Chromium focuses a button on press, by
       pointer (mousedown) and by touch (the tap's compatibility mousedown), and the
       focus-in expanded the dock before the release was hit-tested: the expand moved a
       persistent seat on the dock's open side out from under the pointer, and the engine
       sent the click to the common ancestor. No click guard sees that click, so the cure
       is here: the morph never moves a press's target before the press resolves.

       A press holds from a `pointerdown` inside the dock while its pointer is down. A
       mouse or pen press resolves at its `click`, or, with no click (a release off the
       control), when its `pointerup` task ends: that task dispatches the click, when
       there is one. A touch press lets go at its `pointerup`, because a touch gesture
       need not tap: a swipe the run's `touch-action` refuses ends in a `pointerup` with
       no click and no cancel, and a hold kept past it would defer every later focus and
       hover. A tap then holds again for its own compatibility mouse dispatch: from the
       `mousedown` (no `pointerdown` precedes it, and it is what focuses) to its `click`,
       or the end of its `mouseup` task. The touch press resolves at that click, or at a
       `pointercancel`. A press of any pointer also ends where the engine ends it without
       a release: at `dragstart` (WebKit drags a link with no `pointercancel`, `pointerup`
       or click) and at `contextmenu` (the native menu takes the release); neither is
       followed by a click. Unresolved, a press lapses at the next primary `pointerdown`
       anywhere: a new press means the old one is over. The deferred
       expand runs as the press resolves, before the click reaches its target, which
       the engine has already hit-tested. A focus that has left the dock (`onFocusOut`)
       or a pointer that has left it (`onMouseLeave`) withdraws what it asked for. A
       keyboard focus, with no press holding, expands at once. */
    let press: "down" | "tap" | "compat" | null = null;
    /** The pointer is on the dock where the engine took `:hover` away, and a leave was held
     *  back for it (A LEAVE THE POINTER DID NOT MAKE, below). */
    let present = false;
    let leaveOwed = false;
    let expandOnPressEnd: "focus" | "hover" | null = null;
    // A leave after a persistent seat's press while the pointer is down folds at the lift.
    let foldOnPressEnd = false;
    let pressEndTimer: ReturnType<typeof setTimeout> | null = null;

    /* A PRESS ON A PERSISTENT SEAT IS THE SEAT'S. The `#persistent` /
       `#persistent-end` seats stay live in both postures (a theme toggle, a Play), so a
       press on one is that control's act, never the dock's expand gesture, on every
       pointer type. From the seat's `pointerdown` until the pointer leaves the dock or
       presses anywhere else, no environmental writer expands the dock: the focus the
       press gives the seat, the hover dwell its arrival started, and a tap's
       compatibility mouse events all defer to the press and then lapse with it. A
       hover-opened dock the pointer leaves after a seat press collapses at once: the
       reader came for the seat, and the patient dwell is for a reader using the dock.

       A coarse pointer has no hover, so it gets one deliberate path that leaves the tap
       to the seat: a long press. A touch or pen press held still on a collapsed dock's
       seat for `DOCK_LONG_PRESS_MS` pins the dock open (the Dynamic Island idiom: a tap
       is the control's, a hold opens the island), and the release that ends it presses
       nothing. Keyboard focus on a seat, with no press behind it, expands at once. */
    let seatAct = false;
    let longPressTimer: ReturnType<typeof setTimeout> | null = null;
    let longPressOrigin: { x: number; y: number } | null = null;
    let longPressFired = false;

    const onSeat = (target: EventTarget | null) => {
        const root = rootEl.value;
        const seat = target instanceof Element ? target.closest(".dock-persistent") : null;
        return !!seat && !!root?.contains(seat);
    };
    const onCapsule = (target: EventTarget | null) =>
        target instanceof Element && !!target.closest(".dock-capsule");

    function cancelLongPress() {
        if (longPressTimer) {
            clearTimeout(longPressTimer);
            longPressTimer = null;
        }
        longPressOrigin = null;
        window.removeEventListener("pointermove", onLongPressMove, true);
    }

    function onLongPressMove(e: PointerEvent) {
        if (!longPressOrigin) return;
        const dx = e.clientX - longPressOrigin.x;
        const dy = e.clientY - longPressOrigin.y;
        if (Math.hypot(dx, dy) > DOCK_LONG_PRESS_SLOP_PX) cancelLongPress();
    }

    /* The release that ends a long press is the expand's, not the seat's: its click and
       the native context menu a held touch raises are swallowed. The swallow lasts
       until that click, the next press, or a beat after the release (an engine that
       sends no click for a held touch sends none later either). */
    let swallowTimer: ReturnType<typeof setTimeout> | null = null;
    function disarmSwallow() {
        longPressFired = false;
        if (swallowTimer) {
            clearTimeout(swallowTimer);
            swallowTimer = null;
        }
        window.removeEventListener("click", swallowLongPressRelease, true);
        window.removeEventListener("contextmenu", swallowLongPressRelease, true);
        window.removeEventListener("pointerup", onLongPressRelease, true);
    }
    function onLongPressRelease() {
        swallowTimer ??= setTimeout(disarmSwallow, DOCK_LONG_PRESS_MS);
    }
    function swallowLongPressRelease(e: Event) {
        if (!longPressFired) return;
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "click") disarmSwallow();
    }

    function fireLongPress() {
        cancelLongPress();
        if (isQuiet() || state.value !== "collapsed") return;
        longPressFired = true;
        window.addEventListener("click", swallowLongPressRelease, true);
        window.addEventListener("contextmenu", swallowLongPressRelease, true);
        window.addEventListener("pointerup", onLongPressRelease, true);
        clearTimer();
        clearHoverIntent();
        setState("pinned");
    }

    function armLongPress(e: PointerEvent) {
        cancelLongPress();
        longPressOrigin = { x: e.clientX, y: e.clientY };
        window.addEventListener("pointermove", onLongPressMove, true);
        longPressTimer = setTimeout(fireLongPress, DOCK_LONG_PRESS_MS);
    }

    /** An environmental expand waits: the press's pointer is down, or its tap's
     *  compatibility mouse dispatch is running. */
    const pressHolds = () => press === "down" || press === "compat";

    function endPress() {
        if (!press) return;
        press = null;
        if (pressEndTimer) {
            clearTimeout(pressEndTimer);
            pressEndTimer = null;
        }
        for (const [type, listener] of pressListeners) {
            window.removeEventListener(type, listener, true);
        }
        cancelLongPress();
        const deferred = seatAct ? null : expandOnPressEnd;
        expandOnPressEnd = null;
        if (foldOnPressEnd) {
            foldOnPressEnd = false;
            if (!pointerInside && state.value === "hover" && keepOpenCount.value === 0) collapse();
        }
        if (deferred && !isQuiet() && state.value === "collapsed") {
            clearTimer();
            open(true);
        }
    }

    /** End the press when the current task ends (after the click it dispatches). */
    function endPressAtTaskEnd() {
        pressEndTimer ??= setTimeout(endPress, 0);
    }

    /** A press that never resolved is superseded; what it deferred lapses. */
    function dropPress() {
        expandOnPressEnd = null;
        foldOnPressEnd = false;
        endPress();
    }

    const pressListeners: ReadonlyArray<readonly [string, (e: Event) => void]> = [
        ["click", () => endPress()],
        ["pointercancel", () => endPress()],
        ["dragstart", () => endPress()],
        // An engine that raises its context menu for a held touch before the long press
        // lapses has recognised the same hold: it is the long press, now.
        [
            "contextmenu",
            (e) => {
                if (longPressTimer) {
                    fireLongPress();
                    swallowLongPressRelease(e);
                }
                endPress();
            },
        ],
        [
            "pointerup",
            (e) => {
                // A release before the hold lapses is a tap: the long press is off.
                cancelLongPress();
                if (press !== "down") return;
                if ((e as PointerEvent).pointerType === "touch") press = "tap";
                else endPressAtTaskEnd();
            },
        ],
        [
            "mousedown",
            () => {
                if (press === "tap") press = "compat";
            },
        ],
        [
            "mouseup",
            () => {
                if (press === "compat") endPressAtTaskEnd();
            },
        ],
        // A new press while this one is unresolved: a touch press whose tap never came,
        // or a press whose release the engine never sent. A second finger of a
        // multi-touch gesture is not primary and leaves the first press holding.
        [
            "pointerdown",
            (e) => {
                if (press === "tap" || (e as PointerEvent).isPrimary) dropPress();
            },
        ],
    ];

    function onPressStart(e: PointerEvent) {
        if (press) dropPress();
        press = "down";
        if (e.pointerType !== "touch" && !pressOnly()) holdPresence(false);
        // A press inside the dock is activity: an armed idle window starts again from it.
        // A touch pointer never enters or leaves, so without this a dock mounted open
        // folded under a finger panning its run.
        if (collapseTimer) scheduleCollapse();
        for (const [type, listener] of pressListeners) {
            window.addEventListener(type, listener, true);
        }
        // A capsule seat's press is a press inside the dock that uses it, not a reader
        // come for one seat: the pointer that leaves after it takes the idle window,
        // never the fold at once. Folded, the capsule is inert and takes no press.
        seatAct = onSeat(e.target) && !onCapsule(e.target);
        if (seatAct) clearHoverIntent();
        if (seatAct && e.pointerType !== "mouse" && state.value === "collapsed") armLongPress(e);
    }

    /* A press anywhere outside the persistent seats ends the seat's claim (the dock's
       own capture listener has already set it for a press on a seat). Inside or outside
       is read from the press's composed path: on `window` a press inside a shadow root
       is retargeted to its outermost host, which a dock mounted in that root does not
       contain. */
    function onAnyPressStart(e: PointerEvent) {
        lastPressTouch = e.pointerType === "touch";
        if (longPressFired) disarmSwallow();
        if (!pressIsInside(e)) seatAct = false;
    }

    /** Whether a document-level press landed inside the dock, through shadow roots. */
    function pressIsInside(e: Event): boolean {
        const root = rootEl.value;
        return !!root && e.composedPath().includes(root);
    }

    watch(
        rootEl,
        (root, _, onCleanup) => {
            if (!root) return;
            root.addEventListener("pointerdown", onPressStart, true);
            root.addEventListener("pointerdown", onTouchLift, true);
            root.addEventListener("pointerup", onTouchLift, true);
            root.addEventListener("pointermove", onPointerMoveInside);
            root.addEventListener("pointerenter", onPointerEnter);
            root.addEventListener("pointerleave", onPointerLeave);
            window.addEventListener("pointerdown", onAnyPressStart, true);
            onCleanup(() => {
                root.removeEventListener("pointerdown", onPressStart, true);
                root.removeEventListener("pointerdown", onTouchLift, true);
                root.removeEventListener("pointerup", onTouchLift, true);
                root.removeEventListener("pointermove", onPointerMoveInside);
                root.removeEventListener("pointerenter", onPointerEnter);
                root.removeEventListener("pointerleave", onPointerLeave);
                dropPresence();
                window.removeEventListener("pointerdown", onAnyPressStart, true);
            });
        },
        // Attached with the ref itself, so no press can precede it.
        { immediate: true, flush: "sync" },
    );

    let prevState: DockState = state.value;
    function setState(next: DockState) {
        state.value = next;
        syncDerived();
    }
    function syncDerived() {
        if (getAlwaysExpanded()) {
            state.value = "pinned";
        }
        // A fold ends the keyboard's hold: focus left on a seat holds nothing after it.
        const folded = prevState !== "collapsed" && state.value === "collapsed";
        if (folded && ownsFocus(keyFocus)) keyFocus = null;
        if (folded) dropPresence();
        if (onStateChange && prevState !== state.value) {
            onStateChange(state.value, prevState);
        }
        prevState = state.value;
    }

    function clearTimer() {
        if (collapseTimer) {
            clearTimeout(collapseTimer);
            collapseTimer = null;
        }
    }

    function cancelDeferredClickAwayInstall() {
        if (installClickAwayFrame !== null) {
            cancelAnimationFrame(installClickAwayFrame);
            installClickAwayFrame = null;
        }
    }

    function removeClickAwayListener() {
        cancelDeferredClickAwayInstall();
        removeClickAway?.();
    }

    /* W-I.8 R-2: the clock's tokens are read from the root, so a site sets them in CSS. A
       `hoverIntent` the host passes wins over the intent token. */
    const intentMs = (): number =>
        (typeof hoverIntent === "number" ? hoverIntent : hoverIntent?.value) ??
        tokenMs("--dock-intent", HOVER_INTENT_MS);
    function tokenMs(name: string, fallback: number): number {
        const root = rootEl.value;
        if (!root || typeof getComputedStyle === "undefined") return fallback;
        const raw = getComputedStyle(root).getPropertyValue(name).trim();
        if (!raw) return fallback;
        const n = Number.parseFloat(raw);
        if (!Number.isFinite(n)) return fallback;
        return raw.endsWith("ms") ? n : raw.endsWith("s") ? n * 1000 : n;
    }
    let pointerInside = false;
    /* W-I.8 R-2 (C2-13): a dismissal (Escape, `collapse()`) made while the pointer was
       inside is not undone by that pointer's next move. It opens the dock again only
       after it leaves and returns, or presses, or focus arrives. A fold the linger
       started is not a dismissal, and a return reverses it at once. */
    let dismissedUnderPointer = false;
    /* What holds the dock open when the linger runs out: an overlay (the keep-open
       count), the keyboard's focus in the dock or in a menu or popover of its own, an open
       menu, select or popover of its own, a pointer down inside, and a pointer the dock
       still has where the engine took `:hover` away (`present`). */
    function holdsOpen(): boolean {
        if (keepOpenCount.value > 0) return true;
        if (present || focusRests() || portalOpen()) return true;
        return pressHolds();
    }
    /* 11.2.1 (dock-linger): the keyboard's focus (THE KEYBOARD'S FOCUS, above) holds the
       dock while it stands in the dock or in a menu or popover of its own. The focus a press
       leaves on a button, the ringed focus a select hands back after a pointer pick, and a
       key pressed over either hold nothing. Focus can leave a portal for the page without
       passing the dock, so a linger that lapses under it starts again rather than ending. */
    const ownsFocus = (at: Element | null) =>
        !!at && (!!rootEl.value?.contains(at) || isTeleportedTarget(at, dockId));
    const focusRests = () => {
        const at = deepActive();
        return !pressOnly() && at === keyFocus && ownsFocus(at);
    };
    /* An open menu, select or popover of its own starts the linger again too, however the
       pointer reached it. A hint holds nothing: it opens on any focus its trigger takes. */
    const portalOpen = () =>
        !!dockId &&
        !!globalThis.document?.querySelector(
            `[data-glass-dock-owner="${dockId}"]:not([data-reveal=tooltip])`,
        );
    /* A pointer resting on a hover dock holds it open. The idle window can lapse while
       the pointer is still on the dock (a menu or popover in it closed under the
       pointer, an Escape, a focus that left), and then it folds nothing: the leave
       starts the window again (`onMouseLeave`). A screen with no hovering pointer
       keeps the window as it was, since a tap leaves `:hover` set where it landed. So
       does a dock under `expandOn: "press"`: hover neither opens it nor starts its
       window again on a leave, so a hold there would never end. */
    const pointerRests = () =>
        !pressOnly() &&
        typeof matchMedia === "function" &&
        matchMedia("(hover: hover)").matches &&
        !!rootEl.value?.matches(":hover");

    function scheduleCollapse() {
        if (isQuiet()) return;
        if (keepOpenCount.value > 0) return;
        clearTimer();
        collapseTimer = setTimeout(function lapse() {
            collapseTimer = null;
            if (state.value !== "hover") return;
            // The leave starts the linger again (`onMouseLeave`).
            if (pointerRests()) return;
            if (holdsOpen()) {
                // The linger starts again when the hold ends (release, focusout, the press end);
                // a hold no event ends (a resting presence, the keyboard's focus, a portal)
                // starts it again now.
                if (pressHolds()) collapseTimer = setTimeout(lapse, 120);
                else if (keepOpenCount.value === 0) scheduleCollapse();
                return;
            }
            setState("collapsed");
        }, byHover ? DOCK_HOVER_LINGER_MS : tokenMs("--dock-linger", collapseDelay));
    }

    /* `scheduleCollapse`/`collapse` must NOT fire a synthetic
       `document.body.dispatchEvent(new PointerEvent("pointerdown", …))` (to "let
       open portals run their normal outside dismissal"): it is a forbidden GLOBAL
       FAKE GESTURE. reka-ui's `DismissableLayer` reads ANY `document` pointerdown as
       an OUTSIDE interaction, so a body-target synthetic event dismisses EVERY open
       dismissable layer — including a Dialog / Select / Popover whose TRIGGER is a
       dock CHILD (repro: a Select opened inside a dock-anchored Dialog dismisses the
       whole Dialog on first click). The real cases are covered WITHOUT a fake
       gesture: (1) a genuine click-away is dismissed by reka's own outside-pointerdown
       detection on the SAME real event — the `onPointerDownOutside` collapse below runs
       beside it, so a synthetic re-dispatch is pure redundancy; (2) the timer path
       is gated by `keepOpenCount` — a dock-anchored overlay that must hold its dock
       open takes a `keepOpen` token (the Slider / DockLayerGroup seam; a consumer wires
       its overlay's `@update:open` → `keepOpen`/`release`), so the dock never
       times-out-collapses while a held overlay is open. The dock owns ITS OWN state; it
       never reaches into a third-party layer with a synthesized DOM gesture. The
       `keepOpen`/`release`/`isHeld` (`keepDockOpen`/`dockHeld`) contract stands. */

    function collapse() {
        if (getAlwaysExpanded()) {
            setState("pinned");
            return;
        }
        if (isCollapsing) return;
        isCollapsing = true;
        clearTimer();
        clearHoverIntent();
        dismissedUnderPointer = pointerInside && state.value !== "collapsed";
        setState("collapsed");
        isCollapsing = false;
    }

    function expand() {
        if (getAlwaysExpanded()) {
            setState("pinned");
            return;
        }
        clearTimer();
        clearHoverIntent();
        open(false);
        scheduleCollapse();
    }

    /* A FOLDED DOCK'S PERSISTENT END IS NOT ITS FACE. The hover wait opens a folded
       dock for a pointer resting on its folded face or the plate around it, never for
       one resting on a persistent region: the open carries the persistent seats out to
       the open dock's edge, so the seat the reader came to press would slide from under
       the pointer and the press land on whatever took its place. A region's part of the
       pill runs from its inner edge out to the dock's edge on its side, across the
       dock's whole cross extent, so the rim a pointer crosses to reach a seat is the
       seat's.

       Where the pointer stands is read on each real move inside the dock (the move
       test, `onPointerMoveInside`). From the first such move until the dock opens or the pointer leaves, the wait runs while the
       pointer is on the face, is dropped the moment it reaches a persistent region, and
       starts again from a move back onto the face. A pointer that pressed a seat and
       then moves onto the face is hovering the dock, and the seat's claim ends there. A
       dock folded under the pointer is not reopened by its moves, as before. A dock
       whose folded face is its persistent seats (an empty summary) has nowhere else to
       hover, so a hover anywhere on it opens it, and a seat's press holds it folded
       until the pointer leaves or presses elsewhere, as before. */

    /** Whether a point lies on a persistent region's part of the folded pill. */
    function onPersistentPart(at: { x: number; y: number }): boolean {
        const root = rootEl.value;
        if (!root || root.getAttribute("data-summary") === "empty") return false;
        const vertical = root.classList.contains("vertical");
        const box = root.getBoundingClientRect();
        const along = vertical ? at.y : at.x;
        const start = vertical ? box.top : box.left;
        const end = vertical ? box.bottom : box.right;
        // An inert region (a folded dock's capsule, hidden at its trailing edge) is no
        // part of the face.
        for (const region of root.querySelectorAll<HTMLElement>(".dock-persistent:not([inert])")) {
            const r = region.getBoundingClientRect();
            const from = vertical ? r.top : r.left;
            const to = vertical ? r.bottom : r.right;
            if (to <= from) continue;
            // The region's part runs out to the dock's edge nearer it.
            const part = from - start <= end - to ? [start, to] : [from, end];
            if (along >= part[0] && along <= part[1]) return true;
        }
        return false;
    }

    /* A LEAVE THE POINTER DID NOT MAKE (11.2.2 row 4). The page can lay something over a
       dock under a pointer that stands still: a view transition's picture of the page while
       it runs (a theme's turn, a route's), or any layer swapped in. The engine then takes
       `:hover` away and sends the dock a leave at the very point the pointer last stood. A
       leave at that point, while it lies on the dock's box, is not the pointer leaving: no
       linger starts, and the pointer stays on the dock (`present`) until a move carries it
       off the dock's box, which is then its leave, or the engine sees it on the dock again
       (an enter). A mouse or pen press inside the dock is presence too, until such a move or
       a leave the pointer made: a linger that lapses meanwhile starts again rather than
       folding. A touch has no hover and takes neither. A dock with no box holds no pointer.
       Where the pointer stood is the move test's page-wide record. */
    function onDockBox(x: number, y: number): boolean {
        const box = rootEl.value?.getBoundingClientRect();
        if (!box || box.width <= 0 || box.height <= 0) return false;
        return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
    }
    function holdPresence(owed: boolean) {
        if (!present) window.addEventListener("pointermove", onPresenceMove, true);
        present = true;
        if (owed) leaveOwed = true;
    }
    function dropPresence() {
        if (!present) return;
        present = false;
        leaveOwed = false;
        window.removeEventListener("pointermove", onPresenceMove, true);
    }
    function onPresenceMove(e: PointerEvent) {
        if (e.pointerType === "touch" || onDockBox(e.clientX, e.clientY)) return;
        const owed = leaveOwed;
        dropPresence();
        if (owed) onMouseLeave();
    }
    /** The root's `pointerleave`, which every engine sends before the move that carries
     *  the pointer out (the compatibility `mouseleave` can follow that move). */
    function onPointerLeave(e: PointerEvent) {
        if (e.pointerType === "touch" || pressOnly()) return;
        const still = !lastPointer.lost && e.clientX === lastPointer.x && e.clientY === lastPointer.y;
        if (still && onDockBox(e.clientX, e.clientY)) holdPresence(true);
        else dropPresence();
    }
    function onPointerEnter(e: PointerEvent) {
        if (e.pointerType !== "touch") dropPresence();
    }

    // --- Mouse handlers ---

    /* A pointer event counts as a move only when its client coordinates
       differ from the last pointer event seen. Both engines send an enter and a move with
       unchanged coordinates when a page scrolls a dock under a still pointer; neither
       opens a collapsed dock. The last position is read page-wide (one shared listener),
       so the move that carries a real pointer onto the dock counts, while the move a
       scroll synthesises at the pointer's old position does not. */
    function moved(e: MouseEvent): boolean {
        if (lastPointer.lost) return !!(e.movementX || e.movementY);
        return e.clientX !== lastPointer.x || e.clientY !== lastPointer.y;
    }
    const untrackPointer = trackPointer();
    /* A pointermove at the root is a move over a painted descendant (the root takes no
       pointer events; hit follows paint). The engines dispatch the entering pointermove
       before the compatibility mouseenter, so the move, not the enter, does the work. */
    function onPointerMoveInside(e: PointerEvent): void {
        if (e.pointerType === "touch" || isQuiet() || pressOnly()) return;
        if (!moved(e) || state.value !== "collapsed") return;
        if (dismissedUnderPointer) return;
        // A return mid-fold reverses it at once, with no intent wait.
        if (isTransitioning?.value) {
            clearHoverIntent();
            onMouseEnter();
            open(true);
            return;
        }
        // A folded dock's persistent end is not its face: the wait drops on a persistent
        // region and starts again from a move back onto the face. A pointer that pressed a
        // seat and moves onto the face is hovering the dock.
        if (onPersistentPart({ x: e.clientX, y: e.clientY })) {
            clearHoverIntent();
            if (expandOnPressEnd === "hover") expandOnPressEnd = null;
            return;
        }
        if (!press && rootEl.value?.dataset.summary !== "empty") seatAct = false;
        // Intent counts from the first real move and is not restarted by later ones.
        if (!hoverIntentTimer) startIntent();
    }
    function onMouseEnter() {
        if (isQuiet() || pressOnly()) return;
        // Any re-entry cancels a running linger, a scrolled one included. An enter alone
        // arms nothing: the intent and a reversal start from a real move.
        clearTimer();
        pointerInside = true;
    }
    function startIntent() {
        if (state.value === "collapsed") {
            // Defer collapsed→hover expansion by the intent
            // dwell. A spurious enter from the morphing edge sweeping back over a
            // stationary cursor is canceled by the immediately-following leave
            // (`onMouseLeave` clears the pending dwell) before the expand commits,
            // breaking the enter↔leave oscillation. A genuine human hover dwells
            // past the window. The dwell re-checks `state === "collapsed"` at fire
            // time so a pin/expand mid-dwell is honoured.
            clearHoverIntent();
            hoverIntentTimer = setTimeout(() => {
                hoverIntentTimer = null;
                if (isQuiet() || seatAct) return;
                if (state.value === "collapsed") {
                    if (pressHolds()) {
                        expandOnPressEnd ??= "hover";
                        return;
                    }
                    open(true);
                }
            }, intentMs());
        }
        // If pinned, no-op (stays pinned)
    }

    function onMouseLeave(e?: MouseEvent) {
        // The engine's leave at the point the pointer stands on (A LEAVE THE POINTER DID NOT
        // MAKE): the pointer is still on the dock. Any other leave ends a press's presence.
        if (e && leaveOwed) return;
        dropPresence();
        if (isQuiet() || pressOnly()) return;
        pointerInside = false;
        dismissedUnderPointer = false;
        // A leave cancels any pending hover-intent dwell: a
        // sweeping-edge enter immediately chased by a leave never commits the expand.
        clearHoverIntent();
        if (expandOnPressEnd === "hover") expandOnPressEnd = null;
        const afterSeat = seatAct;
        seatAct = false;
        if (state.value === "hover") {
            // Something is explicitly holding the dock open (dropdown, edit, etc.)
            if (keepOpenCount.value > 0) return;
            // Mouse moved to a descendant or teleported child (dropdown, popover)
            if (e) {
                const root = rootEl.value;
                if (
                    root &&
                    e.relatedTarget instanceof Node &&
                    root.contains(e.relatedTarget)
                )
                    return;
                // Onto a teleported child of its own (menu, popover, hint), the linger starts
                // as on any leave, and an open menu or popover holds it (`portalOpen`).
                if (isTeleportedTarget(e.relatedTarget, dockId)) return scheduleCollapse();
            }
            // 11.1.0's fold at once after a persistent seat's press, never while a pointer is down:
            // then it waits for the lift.
            if (afterSeat && pressHolds()) foldOnPressEnd = true;
            else if (afterSeat) collapse();
            else scheduleCollapse();
        }
        // If pinned, no-op (stays pinned)
    }

    // --- Focus handlers ---

    function onFocusIn() {
        // The fold's own hand-off (`handFocus`) neither opens the dock nor cancels anything.
        if (handing || isQuiet() || pressOnly()) return;
        dismissedUnderPointer = false;
        // In 11.2.1's form: the pointer on the dock, or the keyboard's focus,
        // cancels a running linger. The focus an overlay hands back to its trigger after a
        // mouse closed it does not: the pointer has gone, and nothing would start it again.
        if (pointerInside || focusRests()) clearTimer();
        if (state.value === "collapsed") {
            if (pressHolds()) {
                expandOnPressEnd = "focus";
                return;
            }
            open(true);
        }
    }

    function onFocusOut(e: FocusEvent) {
        if (isQuiet()) return;
        const root = e.currentTarget as HTMLElement;
        const stays =
            (!!e.relatedTarget && root.contains(e.relatedTarget as Node)) ||
            // Focus moved to a teleported element (dropdown content, select, popover)
            isTeleportedTarget(e.relatedTarget, dockId);
        // A focus that leaves before its press resolves no longer asks for the expand.
        if (!stays && expandOnPressEnd === "focus") expandOnPressEnd = null;
        if (pressOnly()) {
            // Focus leaving the dock and its portals closes a press-opened dock at once.
            if (!expanded.value || keepOpenCount.value > 0) return;
            if (stays || !e.relatedTarget) return;
            collapse();
            return;
        }
        if (state.value !== "hover") return;
        if (keepOpenCount.value > 0) return;
        if (stays) return;
        scheduleCollapse();
    }

    // --- Click on collapsed layer → PINNED ---

    let lastPointerType = "mouse";
    function onClickCollapsed() {
        if (isQuiet()) return;
        clearTimer();
        clearHoverIntent();
        if (lastPointerType === "touch") {
            // A tap opens by the clock and lingers from the lift (R-2, touch).
            open(false);
            scheduleCollapse();
            return;
        }
        setState("pinned");
    }
    function onTouchLift(e: PointerEvent) {
        lastPointerType = e.pointerType;
        if (e.type === "pointerdown") dismissedUnderPointer = false;
        // The linger runs from the lift, and starts when the lift's task ends: a tap on a
        // seat focuses it and clicks it after its `pointerup`, and that focus (not
        // `:focus-visible`, so no hold) would otherwise cancel the linger with no leave
        // to restart it, and a touch-opened dock would never fold (G-1 (f), MEASURE-4).
        if (e.type === "pointerup" && e.pointerType === "touch" && state.value === "hover") {
            setTimeout(() => {
                if (state.value === "hover") scheduleCollapse();
            }, 0);
        }
    }


    // --- keepOpen / release (ref-counted child holds) ---

    function keepOpen(kind: DockHoldKind = "morph") {
        keepOpenCount.value++;
        if (kind === "grasp") graspCount.value++;
        clearTimer();
    }

    function release(kind: DockHoldKind = "morph") {
        if (kind === "grasp") graspCount.value = Math.max(0, graspCount.value - 1);
        keepOpenCount.value = Math.max(0, keepOpenCount.value - 1);
        // W-I.8 R-2: with the pointer outside, one linger; the 800 ms wait is deleted.
        if (keepOpenCount.value === 0 && state.value === "hover" && !pointerInside) {
            scheduleCollapse();
        }
    }

    /* Descendant DI lives at `<GlassDock>` so the
       canonical typed `DOCK_CONTEXT_KEY` provide composes `keepOpen` +
       `release` + `isHeld` + `id` + `orientation` in one site.
       `dockExpanded` is permanently retired (zero downstream consumers
       per Rδ). */

    // --- Click-away listener ---

    /* A press outside is a dismissal whatever is open. The holds answer
       the linger and nothing else, and a travel in progress does not suppress it (hit
       follows paint, so a press can no longer land on the root by accident). */
    function onPointerDownOutside(e: PointerEvent) {
        if (isQuiet()) return;
        // The composed path, never `e.target`: on `document` a press inside a shadow
        // root reads as its outermost host, so a dock mounted in one folded on its own
        // seat's press and lost the press.
        if (!rootEl.value || pressIsInside(e)) return;
        if (isTeleportedTarget(e, dockId)) return;

        collapse();
    }

    /* FOLDS WHEN A TAP GOES INTO A FRAME (11.2.1). A press inside an iframe (a map, a
       video, an embed) reaches the frame's own document and never this one, so the outside
       press above never sees it. The window's blur does: focus moves into the frame, and
       the frame's element is the page's active element once the blur has run. After a
       finger's press that is a tap outside the dock, and the dock folds as it would for
       one. A hover dock folds on the mouse's leave, so there the blur is read only after a
       touch (or, before any press, on a coarse main pointer); a press dock has no leave and
       reads it after a mouse press too. A frame inside a shadow root is read through it. A
       blur that leaves focus where it was (switching apps) folds nothing. */
    function onWindowBlur() {
        if (!lastPressTouch && !pressOnly()) return;
        setTimeout(() => {
            const at = deepActive();
            if (!expanded.value || !at?.matches("iframe, object, embed")) return;
            if (isQuiet() || keepOpenCount.value > 0 || isTransitioning?.value) return;
            if (rootEl.value?.contains(at) || isTeleportedTarget(at, dockId)) return;
            collapse();
        }, 0);
    }

    watch(
        expanded,
        (isExpanded) => {
            if (isExpanded) {
                if (typeof document === "undefined") return;
                removeClickAwayListener();
                // Defer attachment past the current event's propagation.
                // nextTick alone isn't enough — the opening pointerdown can still
                // reach a capture-phase listener attached in the same microtask.
                // requestAnimationFrame ensures we wait until the next frame.
                installClickAwayFrame = requestAnimationFrame(() => {
                    installClickAwayFrame = null;
                    if (!expanded.value) return;
                    document.addEventListener(
                        "pointerdown",
                        onPointerDownOutside,
                        true,
                    );
                    window.addEventListener("blur", onWindowBlur);
                    removeClickAway = () => {
                        document.removeEventListener(
                            "pointerdown",
                            onPointerDownOutside,
                            true,
                        );
                        window.removeEventListener("blur", onWindowBlur);
                        removeClickAway = null;
                    };
                });
            } else {
                removeClickAwayListener();
            }
        },
        { immediate: true },
    );

    watch(isQuiet, (forceOpen) => {
        if (forceOpen) {
            clearTimer();
            setState("pinned");
            return;
        }
        // A dock that stops being always open (a one-seat controls
        // dock given a second seat) does not fold in that frame: it lingers like any
        // open dock, and folds as its collapse says.
        open(false);
        if (!pointerInside) scheduleCollapse();
    });

    /* A dock that mounts open (`collapse="open"`) arms the one idle window at mount, as
       any open dock arms it when the pointer or focus leaves: "both collapse after the
       one idle window". An interaction before it lapses clears or re-arms it through the
       same handlers. */
    if (state.value === "hover") scheduleCollapse();

    // Cleanup
    onUnmounted(() => {
        clearTimer();
        clearHoverIntent();
        removeClickAwayListener();
        dropPress();
        cancelLongPress();
        disarmSwallow();
        dropPresence();
        untrackPointer();
    });

    return {
        state,
        expanded,
        isPinned,
        isHeld,
        graspHeld,
        onMouseEnter,
        onMouseLeave,
        onFocusIn,
        onFocusOut,
        onClickCollapsed,
        keepOpen,
        release,
        expand,
        collapse,
    };
}
