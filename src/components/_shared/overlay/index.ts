/**
 * `_shared/overlay/` — a RELOCATION, not a growth.
 *
 * The portal contract, the keep-open token and the plate's attribute seam were
 * spread across `dock/composables/`, five component files and a `_shared/`
 * denylist module. Nothing here is new machinery; it is the same three
 * contracts, stated once, beside each other, with their readers.
 */
export { restingAnchor, type RestingAnchor } from "./anchor";
export { overlayContentAttrs, type OverlayAttrs } from "./content";
export { OVERLAY_EDGE, OVERLAYS, type OverlayRole, type OverlayRule } from "./contract";
export { useExitPress } from "./exit-press";
export {
    useLeaveFinished,
    type LeaveFinishedDetail,
    type LeaveKind,
} from "./leave-finished";
export { holdsFocus, returnFocusQuietly, useOpener } from "./focus-return";
export { isTeleportedTarget } from "./isTeleportedTarget";
export { useOverlayLayer, type OverlayLayer } from "./layer";
export {
    answerTap,
    keepTriggerPress,
    outsideAttrs,
    useOverlayOutside,
} from "./outside";
export {
    useDockParticipation,
    useHoldToken,
    type DockParticipation,
    type DockPortalAttrs,
    type HoldTarget,
    type HoldToken,
} from "./participation";
export {
    placementOf,
    type FloatingAlign,
    type FloatingPlacementProps,
    type FloatingSide,
} from "./placement";
export {
    acquireRootScrollLock,
    releaseRootScrollLock,
    useRootScrollLock,
} from "./root-scroll-lock";
export { useSheetWidth } from "./sheet-width";
export { loopTab } from "./tab-loop";
