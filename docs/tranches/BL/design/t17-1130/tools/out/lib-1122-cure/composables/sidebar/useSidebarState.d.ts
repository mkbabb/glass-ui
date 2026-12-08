import type { Ref, MaybeRefOrGetter, ComputedRef } from "vue";
import type { TreeNode, TreeIndexEntry, SidebarSection, SidebarState } from "./types.js";
export interface UseSidebarStateOptions<T extends TreeNode = SidebarSection> {
    sections: T[];
    /**
     * Currently active leaf section id. Accepts a `Ref`, a getter, or a raw
     * value — `toValue` is applied internally so cross-package Vue version
     * skew doesn't impose a `Ref` symbol-identity check at the call site.
     */
    activeId: MaybeRefOrGetter<string | null>;
    /** Currently active root-level section id. Same `MaybeRefOrGetter` shape. */
    activeRootId: MaybeRefOrGetter<string | null>;
    scrollTo: (id: string) => void;
    scrollToTop: () => void;
    /**
     * Optional accessor for child nodes. Defaults to `node.children`.
     * Pass when your tree stores children under a different property
     * (e.g. `subsections`) — symmetric with `useTreeIndex` / `useScrollTracker`.
     */
    getChildren?: (node: T) => T[] | undefined;
}
/**
 * Generic return shape — when called with a custom `T`, `treeIndex` is keyed
 * to `TreeIndexEntry<T>` rather than the canonical `SidebarIndexEntry`.
 */
export interface GenericSidebarState<T extends TreeNode> {
    sections: T[];
    activeId: Ref<string | null>;
    activeRootId: ComputedRef<string | null>;
    treeIndex: Map<string, TreeIndexEntry<T>>;
    isExpanded(id: string): boolean;
    toggleSection(id: string): void;
    navigateTo(id: string): void;
    scrollToTop(): void;
    isActive(id: string): boolean;
    isInActiveChain(id: string): boolean;
}
export declare function useSidebarState(options: UseSidebarStateOptions<SidebarSection>): SidebarState;
export declare function useSidebarState<T extends TreeNode>(options: UseSidebarStateOptions<T>): GenericSidebarState<T>;
