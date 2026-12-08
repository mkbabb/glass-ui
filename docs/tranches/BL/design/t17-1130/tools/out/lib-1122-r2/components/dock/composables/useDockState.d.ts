import type { ComputedRef, Ref } from "vue";
import type { DockHoldKind } from "./dockContext.js";
import type { DockExpandOn } from "./useDockShellProps.js";
export interface UseDockStateOptions {
    /** A fixed wait before auto-collapse (ms). Unset, a dock a hover or a focus opened
     * waits half the time the pointer or focus spent inside it, from 400 ms to 6 s. */
    collapseDelay?: number;
    /** Root element ref — used for contains() checks */
    rootEl: Ref<HTMLElement | null>;
    /** Disable collapse behavior and keep the dock expanded. */
    alwaysExpanded?: Ref<boolean> | boolean;
    /** What opens the dock: a hover dwell (default) or a press. Under `"press"` the
     *  hover and focus-in writers are inert, and focus leaving the dock and its portals
     *  collapses it; a dock open without a press folds on the idle window only once the
     *  mount (`initialExpanded`) or a `release()` arms it, never after `expand()` alone. */
    expandOn?: Ref<DockExpandOn> | DockExpandOn;
    /** The hover intent in ms, read as each hover starts. Defaults to `HOVER_INTENT_MS`. */
    hoverIntent?: Ref<number> | number;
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
    /** Mouseleave handler — schedules `hover → collapsed` after the dwell linger. */
    onMouseLeave: (e?: MouseEvent) => void;
    /** Focusin handler — transitions `collapsed → hover` (keyboard parity with mouse). */
    onFocusIn: () => void;
    /** Focusout handler — schedules `hover → collapsed` when focus leaves the dock. */
    onFocusOut: (e: FocusEvent) => void;
    /** Click handler on the collapsed layer — transitions to `pinned`. */
    onClickCollapsed: () => void;
    /** Increment hold ref-count; suppresses timer-based collapse. */
    keepOpen: (kind?: DockHoldKind) => void;
    /** Decrement hold ref-count; allows timer-based collapse when count reaches 0. */
    release: (kind?: DockHoldKind) => void;
    /** Imperative open — forces `state = "hover"` (no-op when `alwaysExpanded`). */
    expand: () => void;
    /** Imperative close — forces `state = "collapsed"` (no-op when `alwaysExpanded`). */
    collapse: () => void;
}
/** The fold hands focus to the summary or the first persistent seat (`GlassDock`): the
 *  dock's own move, which neither opens the dock nor is the keyboard's. */
export declare function handFocus(el: HTMLElement): void;
export declare const handingFocus: () => boolean;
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
export declare function useDockState(options: UseDockStateOptions): UseDockStateReturn;
