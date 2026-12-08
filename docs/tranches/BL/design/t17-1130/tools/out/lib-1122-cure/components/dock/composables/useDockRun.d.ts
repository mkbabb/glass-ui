import { type ComputedRef, type Ref } from "vue";
export interface UseDockRunOptions {
    /** The scroll port — `.dock-run`, the element the seats are children of. */
    runEl: Ref<HTMLElement | null>;
    /** The `role="status"` node reach announces through. */
    statusEl: Ref<HTMLElement | null>;
    /** Resolved layout axis; selects the scroll axis and the arrow-key pair. */
    orientation: ComputedRef<"horizontal" | "vertical">;
    /**
     * The dock's capsule region, when `#capsule` is authored. Its declared seats follow
     * the run's in one roving set, and the toolbar claim reads both containers.
     */
    capsuleEl?: Ref<HTMLElement | null>;
}
export interface UseDockRunReturn {
    /**
     * Bring `seat` to the centre of the port, on the DOCK spring, when the port cuts it.
     * Exposed so a consumer driving selection programmatically reaches the same anchor
     * the pointer and keyboard paths do — one reach, three callers.
     */
    reach: (seat: HTMLElement) => void;
    /** Re-derive the tab stop. Called on mount, on focus moves, and on content change. */
    syncRoving: () => void;
    /**
     * True while the run has a declared seat and every child is one, glass's
     * `<DockSeparator>` and reka's form `<select>` aside: the run's `role="toolbar"`.
     * With a capsule, the capsule's children must hold to the same rule, and the claim is
     * the dock root's.
     */
    toolbar: Readonly<Ref<boolean>>;
}
export declare function useDockRun(options: UseDockRunOptions): UseDockRunReturn;
