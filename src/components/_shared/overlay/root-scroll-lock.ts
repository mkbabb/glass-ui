import { onScopeDispose, watch } from "vue";

/* THE ONE SCROLL LOCK RIDES THE ROOT, NOT `body` (U/B7 D-2, U/B7c C3-1).
 *
 * `overflow: hidden` on `body`, under a root whose own overflow is not `visible` (a
 * consumer's `overflow-x: clip`), makes `body` a scroll container, so every sticky
 * element on the page drops to its in-flow position while the lock holds, and the page
 * jumps when it lets go. On the root element the value propagates to the viewport, which
 * stays the page's one scroller with its scroll position kept, and the root's
 * `scrollbar-gutter: stable` keeps the layout from shifting when the bar hides.
 *
 * The gutter does not always hold. Where the system draws overlay bars and the page
 * styles its root's bar with `::-webkit-scrollbar`, the bar takes room, but Chromium and
 * WebKit keep only the system bar's width (none) as the gutter once the root is hidden:
 * the root widens by the bar and centred content moves by half of it. So the lock measures
 * the root's box as it takes hold and pads the side whose edge moved by as much as it
 * moved, and nothing in the page's flow moves (a fixed box set against that side still
 * moves by the bar). The side is read, not derived from the writing direction: Chromium
 * and WebKit keep the root's bar on the right in a right-to-left page too, where the
 * inline end is the left. Where the gutter holds no edge moves and nothing is padded.
 *
 * Every glass surface that holds the page still (a modal scrim, ExpandableContainer)
 * takes this one counted lock, so surfaces that close out of order can never restore
 * each other's stale value (U-F04): the first acquire saves the root's inline value and
 * the last release puts it back. A non-modal overlay open on touch takes it too,
 * through `useOverlayOutside`. */
let depth = 0;
let rootOverflowBefore: string | null = null;
let rootPaddingBefore: { left: string; right: string } | null = null;

export function acquireRootScrollLock(): boolean {
    if (typeof document === "undefined") return false;
    const root = document.documentElement;
    if (depth === 0) {
        rootOverflowBefore = root.style.overflow;
        rootPaddingBefore = { left: root.style.paddingLeft, right: root.style.paddingRight };
        const before = root.getBoundingClientRect();
        root.style.overflow = "hidden";
        const after = root.getBoundingClientRect();
        const padded = getComputedStyle(root);
        const gainedRight = after.right - before.right;
        const gainedLeft = before.left - after.left;
        if (gainedRight > 0.5) root.style.paddingRight = `calc(${padded.paddingRight} + ${gainedRight}px)`;
        if (gainedLeft > 0.5) root.style.paddingLeft = `calc(${padded.paddingLeft} + ${gainedLeft}px)`;
    }
    depth += 1;
    return true;
}

export function releaseRootScrollLock(): void {
    if (typeof document === "undefined" || depth === 0) return;
    depth -= 1;
    if (depth === 0) {
        const root = document.documentElement;
        root.style.overflow = rootOverflowBefore ?? "";
        root.style.paddingLeft = rootPaddingBefore?.left ?? "";
        root.style.paddingRight = rootPaddingBefore?.right ?? "";
        rootOverflowBefore = null;
        rootPaddingBefore = null;
    }
}

/** Hold the root lock while `active()` is true; release it when the scope ends. */
export function useRootScrollLock(active: () => boolean): void {
    let held = false;
    const set = (next: boolean): void => {
        if (next === held) return;
        held = next;
        if (next) acquireRootScrollLock();
        else releaseRootScrollLock();
    };
    watch(active, set, { immediate: true, flush: "sync" });
    onScopeDispose(() => set(false));
}
