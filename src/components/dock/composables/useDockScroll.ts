// The run's offset where the glass does not carry the seats over it (useDockGlass.ts): written at
// once, or, under Reduce Motion, taken while the run is faded out where it is, before it fades back.
import { onBeforeUnmount, type Ref } from "vue";
import { readReducedMotion } from "../../../composables/motion/core/useReducedMotion";

export interface DockScroll {
    aim(to: number, land: () => void): void;
    halt(): void;
    seat(to: number): void;
    travels(): boolean;
}

export function useDockScroll(run: Ref<HTMLElement | null>, vertical: () => boolean): DockScroll {
    let stop: (() => void) | null = null;
    const put = (to: number): void => run.value?.scrollTo({ [vertical() ? "top" : "left"]: to, behavior: "instant" });
    const at = (): number => (vertical() ? run.value?.scrollTop : run.value?.scrollLeft) ?? 0;
    function halt(): void {
        stop?.();
        stop = null;
    }
    function seat(to: number): void {
        halt();
        put(to);
    }
    function aim(to: number, land: () => void): void {
        const el = run.value;
        halt();
        if (!el || Math.abs(at() - to) < 0.5) return land();
        if (!readReducedMotion() || !document.timeline) return put(to), land();
        const dip = el.animate([{ opacity: 1 }, { opacity: 0 }, { opacity: 1 }], { duration: 150, easing: "linear" });
        const half = window.setTimeout(() => put(to), 75);
        stop = () => (window.clearTimeout(half), dip.cancel());
        dip.onfinish = () => (halt(), land());
    }
    onBeforeUnmount(halt);
    return { aim, halt, seat, travels: () => stop !== null };
}
