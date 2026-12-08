import { type Ref } from "vue";
export interface UseDockRunMarkOptions {
    /** The run, `.dock-run`: the mark's containing block and scroll port. */
    runEl: Ref<HTMLElement | null>;
}
/** False for the run's mark, the one child of the run that is not a seat. */
export declare function isRunSeat(el: Element): boolean;
export interface UseDockRunMarkReturn {
    /** True while the run draws a mark: the run renders its `.dock-run-mark` element. */
    marked: Readonly<Ref<boolean>>;
}
export declare function useDockRunMark({ runEl }: UseDockRunMarkOptions): UseDockRunMarkReturn;
