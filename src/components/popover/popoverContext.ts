// popoverContext.ts — the sealed-Popover union context.
//
// The Kronecker fold collapses HoverPopover + HoverCard + Popover onto ONE sealed
// `<Popover>` whose `trigger` axis switches the reka ROOT internally (fine-hover →
// HoverCardRoot; click / coarse-hover → PopoverRoot). The compound
// children (`<PopoverTrigger>` / `<PopoverContent>`) cannot know which root wraps
// them from markup alone, so `<Popover>` PROVIDES this one flag and the children
// render the reka trigger/content that matches the live root. A child used WITHOUT
// a union `<Popover>` parent injects `null` and falls to the click/PopoverRoot
// branch (the historical default — a bare `<PopoverContent>` under a reka
// `PopoverRoot` still paints).

import type { ComputedRef } from "vue";
import { createOptionalContext } from "../../composables/context";

interface PopoverUnionContext {
    /**
     * `true` when the fine-hover HoverCardRoot branch is live; `false` → the
     * PopoverRoot branch (click / coarse-pointer-promoted hover). A
     * coarse-pointer hover trigger resolves `false` — reka's `excludeTouch`
     * leaves the hover root structurally dead on touch, so the union promotes it
     * to the tap-toggle PopoverRoot.
     */
    usesHoverRoot: ComputedRef<boolean>;
    /**
     * THE ONE A11Y AXIS. `modal` is the single fact a consumer states, and
     * `role` / `aria-modal` / focus-trapping / outside-pointer-events all DERIVE
     * from it — the content cannot know it from markup, so the root publishes it
     * here beside the root flag it already publishes.
     *
     * `false` (the default) → a non-modal `group` that never traps focus.
     * `true` → a `dialog` with `aria-modal`, the page inert behind it.
     */
    modal: ComputedRef<boolean>;
    /**
     * THE NOTE ARM (U/ST G-06). `true` when the consumer asked for `trigger="hover"`,
     * on either root: the content takes the note register (blooms from its anchor on
     * `present`, leaves in 120 ms) and the keyboard path into the content.
     */
    note: ComputedRef<boolean>;
    /** The content's `data-popover-note` key, so the trigger can find the portalled
     *  content and hand the keyboard into it. */
    noteId: string;
    /**
     * Void any open that lands within the next open delay (U/ST G-06). Escape on a note
     * returns focus to its trigger, and a trigger's focus asks the hover root to open;
     * reka's root also keeps at most one open timer by reference, so a focus earlier in
     * the same gesture can leave an orphaned one. Escape is the reader's answer: any
     * open that was already in flight when it was pressed is dropped.
     */
    suppressOpen: () => void;
}

const ctx = createOptionalContext<PopoverUnionContext>("glass-ui:popover-union");

/** `<Popover>` provides the resolved-root flag to its compound children. */
export const providePopoverUnion = ctx.provide;
/** Inject the union context; `null` outside a union `<Popover>` (→ click branch). */
export const usePopoverUnion = ctx.use;
