import type { TreeNode, TreeIndexEntry, SidebarSection, SidebarIndexEntry } from "./types.js";
/**
 * Builds a flat index of all nodes in a tree for O(1) lookup with hierarchy
 * metadata.  Returns the index plus `isActive`, `isInActiveChain`, and
 * `isDescendant` helpers that close over the index.
 *
 * Accepts an optional `getChildren` callback so callers with custom tree
 * shapes (e.g. nodes whose children live under a different property name)
 * don't need to conform to `TreeNode.children`.
 */
export declare function useTreeIndex<T extends TreeNode>(roots: T[], options?: {
    getChildren?: (node: T) => T[] | undefined;
}): {
    index: Map<string, TreeIndexEntry<T>>;
    isActive: (id: string, activeId: string | null) => boolean;
    isInActiveChain: (id: string, activeId: string | null) => boolean;
    isDescendant: (childId: string, ancestorId: string) => boolean;
};
/**
 * Builds a flat index of all nodes in a sidebar tree for O(1) lookup with
 * hierarchy metadata. Pure function, no Vue reactivity.
 */
export declare function buildTreeIndex(roots: SidebarSection[]): Map<string, SidebarIndexEntry>;
/**
 * Check if `id` is the active section.
 *
 * Pure-function variant for non-reactive callers. The composable returned by
 * `useTreeIndex` includes the same helper.
 */
export declare function isActive(id: string, activeId: string | null): boolean;
/**
 * Check if `id` is an ancestor of or equal to `activeId`.
 *
 * Pure-function variant for non-reactive callers. The composable returned by
 * `useTreeIndex` includes the same helper.
 */
export declare function isInActiveChain(id: string, activeId: string | null, index: Map<string, SidebarIndexEntry>, _roots: SidebarSection[]): boolean;
