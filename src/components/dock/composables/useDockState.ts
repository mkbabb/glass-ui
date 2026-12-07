import { computed, ref, watch, onUnmounted } from "vue";
import type { ComputedRef, Ref } from "vue";
import { isTeleportedTarget } from "../../_shared/overlay/isTeleportedTarget";
import type { DockHoldKind } from "./dockContext";
import {
    DOCK_COLLAPSE_DELAY_MS,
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
    /** W-I.8 R-2 (RU-127): the dock rests open and its own writers stay quiet, while a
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
/* The page-wide last pointer position for RU-3's move test. The dock's own listeners run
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
const POINTER_LOST: ReadonlyArray<readonly [string, (e: Event) => void]> = [
    ["pointerover", (e) => {
        const hit = e.composedPath()[0];
        if (hit instanceof Element && hit.matches("iframe, object, embed")) losePointer();
    }],
    ["pointerdown", (e) => {
        const hit = e.composedPath()[0];
        if (hit instanceof Element && hit.closest("select")) losePointer();
    }],
    ["pointerout", (e) => {
        if (!(e as PointerEvent).relatedTarget) losePointer();
    }],
    ["contextmenu", losePointer],
    // The window's own blur; an element's blur reaches this capture listener too.
    ["blur", (e) => {
        if (!(e.target instanceof Node)) losePointer();
    }],
    ["visibilitychange", () => {
        if (document.visibilityState === "hidden") losePointer();
    }],
];
let pointerTracked = false;
function ensurePointerTracker(): void {
    if (pointerTracked || typeof window === "undefined") return;
    pointerTracked = true;
    window.addEventListener(
        "pointermove",
        (e) => {
            lastPointer.x = e.clientX;
            lastPointer.y = e.clientY;
            lastPointer.lost = false;
        },
        { passive: true },
    );
    for (const [type, listener] of POINTER_LOST) {
        window.addEventListener(type, listener, { capture: true, passive: true });
    }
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
    let expandOnPressEnd: "focus" | "hover" | null = null;
    // RU-89: a leave after a persistent seat's press while the pointer is down folds at the lift.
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
        state.value = "pinned";
        syncDerived();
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
            state.value = "hover";
            syncDerived();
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
        // A press inside the dock is activity: an armed idle window starts again from it.
        // A touch pointer never enters or leaves, so without this a dock mounted open
        // folded under a finger panning its run.
        if (collapseTimer) scheduleCollapse();
        for (const [type, listener] of pressListeners) {
            window.addEventListener(type, listener, true);
        }
        // A capsule seat's press on an open dock is a press inside the dock that uses it,
        // not a reader come for one seat: the pointer that leaves after it takes the idle
        // window, never the fold at once. Folded, it is a seat's press like any other.
        seatAct = onSeat(e.target) && !(state.value !== "collapsed" && onCapsule(e.target));
        if (seatAct) clearHoverIntent();
        if (seatAct && e.pointerType !== "mouse" && state.value === "collapsed") armLongPress(e);
    }

    /* A press anywhere outside the persistent seats ends the seat's claim (the dock's
       own capture listener has already set it for a press on a seat). Inside or outside
       is read from the press's composed path: on `window` a press inside a shadow root
       is retargeted to its outermost host, which a dock mounted in that root does not
       contain. */
    function onAnyPressStart(e: PointerEvent) {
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
            window.addEventListener("pointerdown", onAnyPressStart, true);
            onCleanup(() => {
                root.removeEventListener("pointerdown", onPressStart, true);
                window.removeEventListener("pointerdown", onAnyPressStart, true);
            });
        },
        // Attached with the ref itself, so no press can precede it.
        { immediate: true, flush: "sync" },
    );

    let prevState: DockState = state.value;
    function syncDerived() {
        if (getAlwaysExpanded()) {
            state.value = "pinned";
        }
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
       started is not a dismissal, and a return reverses it at once (RU-6). */
    let dismissedUnderPointer = false;
    /* What holds the dock open when the linger runs out: an overlay (the keep-open
       count), keyboard focus inside, a pointer down inside. */
    function holdsOpen(): boolean {
        if (keepOpenCount.value > 0) return true;
        if (rootEl.value?.querySelector(":focus-visible")) return true;
        return pressHolds();
    }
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
                // The linger starts again when the hold ends (release, focusout, the press end).
                if (pressHolds()) collapseTimer = setTimeout(lapse, 120);
                return;
            }
            state.value = "collapsed";
            syncDerived();
        }, tokenMs("--dock-linger", collapseDelay));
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
            state.value = "pinned";
            syncDerived();
            return;
        }
        if (isCollapsing) return;
        isCollapsing = true;
        clearTimer();
        clearHoverIntent();
        dismissedUnderPointer = pointerInside && state.value !== "collapsed";
        state.value = "collapsed";
        syncDerived();
        isCollapsing = false;
    }

    function expand() {
        if (getAlwaysExpanded()) {
            state.value = "pinned";
            syncDerived();
            return;
        }
        clearTimer();
        clearHoverIntent();
        state.value = "hover";
        syncDerived();
    }

    /* A FOLDED DOCK'S PERSISTENT END IS NOT ITS FACE. The hover wait opens a folded
       dock for a pointer resting on its folded face or the plate around it, never for
       one resting on a persistent region: the open carries the persistent seats out to
       the open dock's edge, so the seat the reader came to press would slide from under
       the pointer and the press land on whatever took its place. A region's part of the
       pill runs from its inner edge out to the dock's edge on its side, across the
       dock's whole cross extent, so the rim a pointer crosses to reach a seat is the
       seat's.

       Where the pointer stands is read on each real move inside the dock (RU-3's move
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
        for (const region of root.querySelectorAll<HTMLElement>(".dock-persistent")) {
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


    // --- Mouse handlers ---

    /* W-I.8 R-2 (RU-3): a pointer event counts as a move only when its client coordinates
       differ from the last pointer event seen. Both engines send an enter and a move with
       unchanged coordinates when a page scrolls a dock under a still pointer; neither
       opens a collapsed dock. The last position is read page-wide (one shared listener),
       so the move that carries a real pointer onto the dock counts, while the move a
       scroll synthesises at the pointer's old position does not. */
    function moved(e: MouseEvent): boolean {
        if (lastPointer.lost) return !!(e.movementX || e.movementY);
        return e.clientX !== lastPointer.x || e.clientY !== lastPointer.y;
    }
    ensurePointerTracker();
    /* A pointermove at the root is a move over a painted descendant (the root takes no
       pointer events; hit follows paint). The engines dispatch the entering pointermove
       before the compatibility mouseenter, so the move, not the enter, does the work. */
    function onPointerMoveInside(e: PointerEvent): void {
        if (e.pointerType === "touch" || isQuiet() || pressOnly()) return;
        if (!moved(e) || state.value !== "collapsed") return;
        if (dismissedUnderPointer) return;
        // A return mid-fold reverses it at once, with no intent wait (R-2, RU-6).
        if (isTransitioning?.value) {
            clearHoverIntent();
            clearTimer();
            pointerInside = true;
            state.value = "hover";
            syncDerived();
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
    watch(
        rootEl,
        (root, _, onCleanup) => {
            if (!root) return;
            root.addEventListener("pointermove", onPointerMoveInside);
            onCleanup(() => root.removeEventListener("pointermove", onPointerMoveInside));
        },
        { immediate: true, flush: "sync" },
    );
    function onMouseEnter() {
        if (isQuiet() || pressOnly()) return;
        // Any re-entry cancels a running linger, a scrolled one included. An enter alone
        // arms nothing (RU-3): the intent and a reversal start from a real move.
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
                    state.value = "hover";
                    syncDerived();
                }
            }, intentMs());
        }
        // If pinned, no-op (stays pinned)
    }

    function onMouseLeave(e?: MouseEvent) {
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
                if (isTeleportedTarget(e.relatedTarget, dockId)) return;
            }
            // RU-89: 11.1.0's fold at once after a persistent seat's press, never while a pointer is down
            // (RU-43): then it waits for the lift.
            if (afterSeat && pressHolds()) foldOnPressEnd = true;
            else if (afterSeat) collapse();
            else scheduleCollapse();
        }
        // If pinned, no-op (stays pinned)
    }

    // --- Focus handlers ---

    function onFocusIn(e?: FocusEvent) {
        if (isQuiet() || pressOnly()) return;
        dismissedUnderPointer = false;
        // W-I.8 RU-62: an overlay that closes releases the dock into its linger, and its quiet
        // return of focus to the trigger (no :focus-visible) with the pointer outside does not
        // cancel that linger; a keyboard focus does.
        const quietReturn =
            collapseTimer !== null &&
            !pointerInside &&
            !(e?.target instanceof Element && e.target.matches(":focus-visible"));
        if (!quietReturn) clearTimer();
        if (state.value === "collapsed") {
            if (pressHolds()) {
                expandOnPressEnd = "focus";
                return;
            }
            state.value = "hover";
            syncDerived();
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
            state.value = "hover";
            syncDerived();
            scheduleCollapse();
            return;
        }
        state.value = "pinned";
        syncDerived();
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
    watch(
        rootEl,
        (root, _, onCleanup) => {
            if (!root) return;
            root.addEventListener("pointerdown", onTouchLift, true);
            root.addEventListener("pointerup", onTouchLift, true);
            onCleanup(() => {
                root.removeEventListener("pointerdown", onTouchLift, true);
                root.removeEventListener("pointerup", onTouchLift, true);
            });
        },
        { immediate: true, flush: "sync" },
    );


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

    /* W-I.8 R-2 (RU-1): a press outside is a dismissal whatever is open. The holds answer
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
                    removeClickAway = () => {
                        document.removeEventListener(
                            "pointerdown",
                            onPointerDownOutside,
                            true,
                        );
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
            state.value = "pinned";
            syncDerived();
            return;
        }
        // W-I.8 R-12 (RU-18): a dock that stops being always open (a one-seat controls
        // dock given a second seat) does not fold in that frame: it lingers like any
        // open dock, and folds as its collapse says.
        state.value = "hover";
        syncDerived();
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
