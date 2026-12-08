import type { ComputedRef } from "vue";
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
}
/** `<Popover>` provides the resolved-root flag to its compound children. */
export declare const providePopoverUnion: (ctx: PopoverUnionContext) => void;
/** Inject the union context; `null` outside a union `<Popover>` (→ click branch). */
export declare const usePopoverUnion: () => PopoverUnionContext | null;
export {};
