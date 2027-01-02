// A choice in a navigation run. Each seat paints its own mark by its `aria-current` (RouterLink
// sets it); this draws what crosses between them. The leaving seat hands its fill to a drop of
// the same box and colour, which slides under the icons to the chosen seat and hands the fill back
// when it lands: a circle between two icons, and between two words from one's width to the other's.
// The chosen seat's word turns as the drop's front reaches its centre.
//
// The drop is in one inert element (`.dock-run-mark`) in the run's scrolled content, so it scrolls
// with the seats and adds no length to them, and it is in the page only while it travels. It moves
// by `translate`, played by the browser (playTravel): a capsule seen through a capsule, so its ends
// stay round at any length. Both seats hold their own fill clear until it lands.
import { nextTick, onMounted, onUnmounted, readonly, ref, type Ref } from "vue";
import { DOCK_SEAT_ATTR } from "../constants";
import { playTravel, shift, type Travel } from "../../../composables/motion/morph/playTravel";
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

/** The travel the glass carries a seat by (useDockGlass), and how far it has the seat off its place now. */
export function rideOf(run: HTMLElement, seat: HTMLElement): { by: Animation | undefined; off: number[] } {
    for (let el: HTMLElement | null = seat; el && el !== run; el = el.parentElement) {
        const by = el.getAnimations().find((a) => (a.effect as KeyframeEffect).getKeyframes().some((k) => "translate" in k));
        if (!by) continue;
        const [x = 0, y = 0] = getComputedStyle(el).translate.split(" ").map((n) => Number.parseFloat(n) || 0);
        return { by, off: [x, y, x, y] };
    }
    return { by: undefined, off: [0, 0, 0, 0] };
}

/** Play that travel on what goes with the seat, on top of its own. */
export function rideWith(el: HTMLElement, by: Animation | undefined): Animation | undefined {
    if (!by) return undefined;
    const effect = by.effect as KeyframeEffect;
    const ride = el.animate(effect.getKeyframes(), { ...effect.getTiming(), composite: "add" } as KeyframeAnimationOptions);
    ride.startTime = by.startTime;
    // One that stands under a hand has no start, and what goes with it stands there too.
    if (by.startTime === null) ride.currentTime = by.currentTime;
    return ride;
}

/** What a seat's fill is, or will be once its transition ends. */
const fillOf = (seat: HTMLElement): string => {
    const cs = getComputedStyle(seat);
    const name = seat.matches(":active") ? "press" : matchMedia("(hover: hover)").matches && seat.matches(":hover") ? "hover" : "fill";
    return cs.getPropertyValue(`--_mark-${name}`);
};

/** `carried` is true where the lens takes the choice (useDockLens). */
export function useDockRunMark(runEl: Ref<HTMLElement | null>, markEl: Ref<HTMLElement | null>, carried: () => boolean): { travels: Readonly<Ref<boolean>>; ride: () => void } {
    const travels = ref(false);
    let seat: HTMLElement | null = null;
    let travel: Travel | null = null;
    let holds: Animation[] = [];
    /** The seat's own travel, which the mark rides on top of its glide, and where that seat is laid. */
    let rides: Animation | undefined;
    let laid: number[] = [];

    function stop(): void {
        travel?.cancel();
        travel = null;
        for (const h of holds) h.cancel();
        holds = [];
        rides?.cancel();
        rides = undefined;
        travels.value = false;
    }
    /** A seat's own fill stays clear while the drop carries it. */
    function hold(el: HTMLElement): void {
        holds.push(el.animate({ backgroundColor: ["transparent", "transparent"] }, { duration: 1, fill: "both" }));
    }
    /** Put the mark where its seat is laid, to ride as the seat does. The glide is drawn from there. */
    function board(run: HTMLElement, mark: HTMLElement, to: HTMLElement): void {
        const { by, off } = rideOf(run, to);
        laid = boxIn(run, to).map((x, i) => x - off[i]!);
        Object.assign(mark.style, { left: `${laid[0]}px`, top: `${laid[1]}px` });
        rides?.cancel();
        rides = rideWith(mark, by);
    }
    /** The mark's box as it is drawn, in the run's content. */
    function drawn(mark: HTMLElement, drop: number[]): number[] {
        const [x = 0, y = 0] = rides ? getComputedStyle(mark).translate.split(" ").map((n) => Number.parseFloat(n) || 0) : drop;
        const [l, t] = [laid[0]! + x, laid[1]! + y];
        return [l, t, l + drop[2]! - drop[0]!, t + drop[3]! - drop[1]!];
    }
    /** The seats set out anew, and the run's offset with them: the mark goes with its seat. */
    function ride(): void {
        const [run, mark] = [runEl.value, markEl.value];
        if (run && mark && travel && seat?.isConnected) board(run, mark, seat);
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
        const now = travel?.now("mark");
        seat = next;
        if (!next || !shows(next) || (!now && !shows(last)) || readReducedMotion() || !document.timeline) return stop();
        // From where it is drawn on the screen: the run's offset can be written before it sets out.
        const scrolled = () => [run.scrollLeft, run.scrollTop];
        const seen = (now && markEl.value ? drawn(markEl.value, now.at) : boxIn(run, last!)).map((x, i) => x - scrolled()[i % 2]!);
        const was = travel && markEl.value ? getComputedStyle(markEl.value, "::before").backgroundColor : fillOf(last!);
        // The chosen seat's word holds its rest until the drop's front is over it.
        const waiting = next.getAnimations({ subtree: true }).filter((a) => a instanceof CSSTransition);
        hold(next);
        if (last?.isConnected) hold(last);
        travels.value = true;
        await nextTick();
        const mark = markEl.value;
        if (seat !== next || !mark) return;
        const box = boxIn(run, next);
        const to = [0, 0, box[2]! - box[0]!, box[3]! - box[1]!];
        const from = seen.map((x, i) => x + scrolled()[i % 2]! - box[i % 2]!);
        // Longer along its way for a turned spring's spare, never across it.
        const [w, h] = [0, 1].map((k) => Math.max(from[k + 2]! - from[k]!, to[k + 2]! - to[k]!) + (Math.abs(to[k]! - from[k]!) > 1 ? 44 : 0)) as [number, number];
        Object.assign(mark.style, { width: `${w}px`, height: `${h}px` });
        travel?.cancel();
        const mine = (travel = playTravel(new Map([["mark", { from, to, v: now?.v }]]), [
            { el: mark, at: (r) => shift(r("mark")[0]!, r("mark")[1]!) },
            {
                el: mark,
                pseudo: "::before",
                at: (r) => shift(r("mark")[2]! - r("mark")[0]! - w, r("mark")[3]! - r("mark")[1]! - h),
            },
        ]));
        board(run, mark, next);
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
    return { travels: readonly(travels), ride };
}
