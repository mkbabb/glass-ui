/**
 * `_shared/overlay/` — a RELOCATION, not a growth.
 *
 * The portal contract, the keep-open token and the plate's attribute seam were
 * spread across `dock/composables/`, five component files and a `_shared/`
 * denylist module. Nothing here is new machinery; it is the same three
 * contracts, stated once, beside each other, with their readers.
 */
export { restingAnchor, type RestingAnchor } from "./anchor";
export { overlayContentAttrs, type OverlayAttrs, type OverlayRole } from "./content";
export { useLayerEscape } from "./escape";
export { useExitPress } from "./exit-press";
export {
    useLeaveFinished,
    type LeaveFinishedDetail,
    type LeaveKind,
} from "./leave-finished";
export { holdsFocus, returnFocusQuietly } from "./focus-return";
export { isTeleportedTarget } from "./isTeleportedTarget";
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
export type {
    FloatingAlign,
    FloatingPlacementProps,
    FloatingSide,
} from "./placement";
export {
    acquireRootScrollLock,
    releaseRootScrollLock,
    useRootScrollLock,
} from "./root-scroll-lock";
export { useSheetWidth } from "./sheet-width";
export { useModalShortcutBarrier } from "./shortcuts";
export { useRung } from "./modal-layers";
export { loopTab } from "./tab-loop";
