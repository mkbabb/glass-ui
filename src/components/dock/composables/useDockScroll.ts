// The run's glide to a seat, played by the browser's own smooth scroll. Under Reduce Motion
// the run fades out where it is, takes its place while hidden and fades back.
import { onBeforeUnmount, type Ref } from "vue";
import { readReducedMotion } from "../../../composables/motion/core/useReducedMotion";

export interface DockScroll {
    aim(to: number, land: () => void): void;
    halt(): void;
    seat(to: number): void;
    travels(): boolean;
}
/** A scroll with no `scroll` event for this long has landed (`scrollend` is Safari 26.2's). */
const QUIET_MS = 100;

export function useDockScroll(run: Ref<HTMLElement | null>, vertical: () => boolean): DockScroll {
    let stop: (() => void) | null = null;
    const put = (to: number, behavior: ScrollBehavior): void => run.value?.scrollTo({ [vertical() ? "top" : "left"]: to, behavior });
    const at = (): number => (vertical() ? run.value?.scrollTop : run.value?.scrollLeft) ?? 0;
    function end(): void {
        stop?.();
        stop = null;
    }
    /** Stop the glide where it is. */
    function halt(): void {
        if (stop) put(at(), "instant");
        end();
    }
    function aim(to: number, land: () => void): void {
        const el = run.value;
        // Chosen back before the glide to another seat has moved: that one stops too.
        if (!el || Math.abs(at() - to) < 0.5) return halt(), land();
        end();
        if (readReducedMotion()) {
            const dip = el.animate([{ opacity: 1 }, { opacity: 0 }, { opacity: 1 }], { duration: 150, easing: "linear" });
            const half = window.setTimeout(() => put(to, "instant"), 75);
            stop = () => (window.clearTimeout(half), dip.cancel());
            dip.onfinish = () => (end(), land());
            return;
        }
        let timer = 0;
        const quiet = (): void => {
            window.clearTimeout(timer);
            timer = window.setTimeout(() => (end(), land()), QUIET_MS);
        };
        el.addEventListener("scroll", quiet, { passive: true });
        stop = () => (window.clearTimeout(timer), el.removeEventListener("scroll", quiet));
        put(to, "smooth");
        quiet();
    }
    onBeforeUnmount(end);
    return {
        aim,
        halt,
        seat(to) {
            end();
            put(to, "instant");
        },
        travels: () => stop !== null,
    };
}
