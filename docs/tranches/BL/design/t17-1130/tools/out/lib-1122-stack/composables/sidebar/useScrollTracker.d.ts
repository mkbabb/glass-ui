import type { MaybeRefOrGetter, Ref } from "vue";
import type { TreeNode, TreeIndexEntry, ScrollTrackerOptions } from "./types.js";
export declare function useScrollTracker<T extends TreeNode>(roots: MaybeRefOrGetter<T[]>, index: MaybeRefOrGetter<Map<string, TreeIndexEntry<T>>>, options?: ScrollTrackerOptions & {
    getChildren?: (node: T) => T[] | undefined;
    scrollContainer?: Ref<HTMLElement | null>;
}): {
    activeId: Ref<string | null, string | null>;
    activeRootId: import("vue").ComputedRef<string | null>;
    forceRecalculate: () => void;
    lockTracking: () => void;
    unlockTracking: () => void;
};
