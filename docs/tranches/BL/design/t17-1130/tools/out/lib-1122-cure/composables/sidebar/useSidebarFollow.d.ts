import type { Ref } from "vue";
export interface SidebarFollowOptions {
    /** The sidebar nav element to auto-scroll. */
    sidebarEl: Ref<HTMLElement | null>;
    /** Currently active section ID. */
    activeId: Ref<string | null>;
    /** Currently active root section ID. */
    activeRootId?: Ref<string | null>;
    /** External scroll source (page container) to listen to. */
    scrollSource?: Ref<HTMLElement | null>;
    /** Damping factor (0-1, default 0.22). Lower = slower approach. */
    damping?: number;
}
export declare function useSidebarFollow(options: SidebarFollowOptions): {
    queueSidebarFollow: (immediate?: boolean) => void;
};
