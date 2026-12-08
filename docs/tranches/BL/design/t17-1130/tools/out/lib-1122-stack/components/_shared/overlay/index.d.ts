/**
 * `_shared/overlay/` — a RELOCATION, not a growth.
 *
 * The portal contract, the keep-open token and the plate's attribute seam were
 * spread across `dock/composables/`, five component files and a `_shared/`
 * denylist module. Nothing here is new machinery; it is the same three
 * contracts, stated once, beside each other, with their readers.
 */
export { restingAnchor, type RestingAnchor } from "./anchor.js";
export { overlayContentAttrs, type OverlayAttrs, type OverlayRole } from "./content.js";
export { useLayerEscape } from "./escape.js";
export { useExitPress } from "./exit-press.js";
export { useLeaveFinished, type LeaveFinishedDetail, type LeaveKind, } from "./leave-finished.js";
export { holdsFocus, returnFocusQuietly } from "./focus-return.js";
export { isTeleportedTarget } from "./isTeleportedTarget.js";
export { answerTap, keepTriggerPress, outsideAttrs, useOverlayOutside, } from "./outside.js";
export { useDockParticipation, useHoldToken, type DockParticipation, type DockPortalAttrs, type HoldTarget, type HoldToken, } from "./participation.js";
export type { FloatingAlign, FloatingPlacementProps, FloatingSide, } from "./placement.js";
export { acquireRootScrollLock, releaseRootScrollLock, useRootScrollLock, } from "./root-scroll-lock.js";
export { useSheetWidth } from "./sheet-width.js";
export { useModalShortcutBarrier } from "./shortcuts.js";
