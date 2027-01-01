// A choice in a navigation run. Each seat paints its own mark by its `aria-current` (RouterLink
// sets it); this draws what crosses between them. The leaving seat hands its fill to a drop of
// the same box and colour, which slides under the icons to the chosen seat, longer while it is
// fast, and hands the fill back when it lands. The chosen seat's word turns as the drop's front
// reaches its centre.
//
// The drop is one inert element (`.dock-run-mark`) in the run's scrolled content, so it scrolls
// with the seats, and it is in the page only while it travels. It moves by `translate`, played
// by the browser (playTravel): a capsule seen through a capsule, so its ends stay round at any
// length. Both seats hold their own fill clear until it lands.
import { nextTick, onMounted, onUnmounted, readonly, ref, type Ref } from "vue";
import { DOCK_SEAT_ATTR } from "../constants";
import { dropOf, playTravel, shift, type Travel } from "../../../composables/motion/morph/playTravel";
import { readReducedMotion } from "../../../composables/motion/core/useReducedMotion";

/** False for the run's mark, the one child of the run that is not a seat. */
export const isRunSeat = (el: Element): boolean => !el.classList.contains("dock-run-mark");
/** A record of the mark alone, added or removed with the comment `v-if` leaves: no seat change. */
export const isMarkRecord = (r: MutationRecord): boolean =>
    r.type === "childList" && [...r.addedNodes, ...r.removedNodes].every((n) => n instanceof Comment || (n instanceof Element && !isRunSeat(n)));

const CURRENT = '[aria-current]:not([aria-current="false"])';
const SEAT = `[${DOCK_SEAT_ATTR}]`;
const DESTINATION = `:scope > ${CURRENT}, ${SEAT}${CURRENT}, :scope ${SEAT} ${CURRENT}`;

const shows = (el: HTMLElement | null): boolean => !!el && el.getClientRects().length > 0;
/** The run's destination, one that shows before one a folded dock hides, unless it sits in a
 *  scroller of its own, off the run's coordinates. */
function destinationOf(run: HTMLElement): HTMLElement | null {
    let hidden: HTMLElement | null = null;
    for (const el of run.querySelectorAll<HTMLElement>(DESTINATION)) {
        // A dock set inside this one glides its own mark.
        if (el.closest(".glass-dock") !== run.closest(".glass-dock")) continue;
        if (!shows(el)) {
            hidden ??= el;
            continue;
        }
        for (let node = el.parentElement; node && node !== run; node = node.parentElement)
            if (getComputedStyle(node).overflowX !== "visible") return null;
        return el;
    }
    return hidden;
}
/** A seat's box in the run's scrolled content: left, top, right, bottom. */
function boxIn(run: HTMLElement, seat: HTMLElement): number[] {
    const [r, b] = [run.getBoundingClientRect(), seat.getBoundingClientRect()];
    const k = run.offsetWidth > 0 ? r.width / run.offsetWidth : 1;
    const x = (b.left - r.left) / k - run.clientLeft + run.scrollLeft;
    const y = (b.top - r.top) / k - run.clientTop + run.scrollTop;
    return [x, y, x + b.width / k, y + b.height / k];
}

/** What a seat's fill is, or will be once its transition ends. */
const fillOf = (seat: HTMLElement): string => {
    const cs = getComputedStyle(seat);
    const name = seat.matches(":active") ? "press" : matchMedia("(hover: hover)").matches && seat.matches(":hover") ? "hover" : "fill";
    return cs.getPropertyValue(`--_mark-${name}`);
};

/** `carried` is true where the lens takes the choice (useDockLens). */
export function useDockRunMark(runEl: Ref<HTMLElement | null>, markEl: Ref<HTMLElement | null>, carried: () => boolean): Readonly<Ref<boolean>> {
    const travels = ref(false);
    let seat: HTMLElement | null = null;
    let travel: Travel | null = null;
    let holds: Animation[] = [];

    function stop(): void {
        travel?.cancel();
        travel = null;
        for (const h of holds) h.cancel();
        holds = [];
        travels.value = false;
    }
    /** A seat's own fill stays clear while the drop carries it. */
    function hold(el: HTMLElement): void {
        holds.push(el.animate({ backgroundColor: ["transparent", "transparent"] }, { duration: 1, fill: "both" }));
    }
    async function choose(): Promise<void> {
        const run = runEl.value;
        if (!run) return;
        const [last, next] = [seat, destinationOf(run)];
        if (next === last) return;
        // Folded, the run is out of sight, and there is no glide to see.
        if (carried() || run.hasAttribute("inert")) {
            seat = next;
            return stop();
        }
        const now = travel?.drop("mark");
        seat = next;
        if (!next || !shows(next) || (!now && !shows(last)) || readReducedMotion() || !document.timeline) return stop();
        const from = now?.at ?? boxIn(run, last!);
        const was = travel && markEl.value ? getComputedStyle(markEl.value, "::before").backgroundColor : fillOf(last!);
        // The chosen seat's word holds its rest until the drop's front is over it.
        const waiting = next.getAnimations({ subtree: true }).filter((a) => a instanceof CSSTransition);
        hold(next);
        if (last?.isConnected) hold(last);
        travels.value = true;
        await nextTick();
        const mark = markEl.value;
        if (seat !== next || !mark) return;
        const to = boxIn(run, next);
        // Longer along its way for the stretch and a turned spring's spare, never across it.
        const [w, h] = [0, 1].map((k) => Math.max(from[k + 2]! - from[k]!, to[k + 2]! - to[k]!) + (Math.abs(to[k]! - from[k]!) > 1 ? 44 : 0)) as [number, number];
        Object.assign(mark.style, { left: `${to[0]}px`, top: `${to[1]}px`, width: `${w}px`, height: `${h}px` });
        travel?.cancel();
        const mine = (travel = playTravel(new Map([["mark", { from, to, v: now?.v }]]), [
            { el: mark, at: (r) => shift(dropOf(r, "mark")[0]! - to[0]!, dropOf(r, "mark")[1]! - to[1]!) },
            {
                el: mark,
                pseudo: "::before",
                at: (r) => {
                    const d = dropOf(r, "mark");
                    return shift(d[2]! - d[0]! - w, d[3]! - d[1]! - h);
                },
            },
        ]));
        const tint = mark.animate({ backgroundColor: [was, fillOf(next)] }, { duration: 200, fill: "both", pseudoElement: "::before" });
        holds.push(tint);
        const centre = [(to[0]! + to[2]!) / 2, (to[1]! + to[3]!) / 2];
        const delay = mine.when((r) => [0, 1].every((k) => r("mark")[k]! <= centre[k]! && centre[k]! <= r("mark")[k + 2]!));
        for (const a of waiting) a.effect?.updateTiming({ delay });
        void Promise.all([...mine.animations, tint].map((a) => a.finished)).then(
            () => {
                if (travel === mine) stop();
            },
            () => {},
        );
    }

    let mutations: MutationObserver | null = null;
    let first = 0;
    onMounted(() => {
        const run = runEl.value;
        if (!run) return;
        mutations = new MutationObserver((records) => {
            if (records.some((r) => !isMarkRecord(r))) void choose();
        });
        mutations.observe(run, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-current"] });
        first = requestAnimationFrame(() => (seat = destinationOf(run)));
    });
    onUnmounted(() => {
        cancelAnimationFrame(first);
        mutations?.disconnect();
        travel?.cancel();
    });
    return readonly(travels);
}
