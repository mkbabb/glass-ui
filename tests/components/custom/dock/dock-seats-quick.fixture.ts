// The page the quick-seats witness reads: an open row in the middle of the window, one with less room
// than its seats need, which never folds, and a side dock that folds to its chosen seat. `turn` changes their seats.

import "../../presentations/presentations.fixture.css";
import { createApp, h, nextTick, ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";

const seats = ref(["Plan", "Maps", "Notes", "Team"]);
const chosen = ref("Maps");
/** Changes the seats, and says how far that moved the seats that stay, in the same frame, on the
 *  screen: the row's, the short row's, whose scroll offset changes with them, and the side dock's. */
export async function turn(next: string[]): Promise<number[]> {
    const at = () => new Map([...document.querySelectorAll<HTMLElement>("[data-place]:not([data-dock-leaving])")].map((el) => [el, el.getBoundingClientRect()]));
    const was = at();
    seats.value = next;
    await nextTick();
    await nextTick();
    const far = [0, 0, 0];
    for (const [el, now] of at()) {
        const then = was.get(el);
        const i = ["row", "short", "side"].indexOf(el.closest(".glass-dock")!.id);
        if (then) far[i] = Math.max(far[i]!, Math.hypot(now.left - then.left, now.top - then.top));
    }
    return far;
}
type Step = { at: number; seats?: string[]; chosen?: string };
/** Makes each change at its moment, and reads the short row in every painted frame until well after it
 *  lands: the longest step of a seat that stays, its offsets, how far off its rest the chosen one ends, and
 *  how far off its seat the mark is in the last frame it is drawn. */
export async function follow(steps: Step[]): Promise<{ step: number; off: number; mark: number; scrolled: number[] }> {
    const run = document.querySelector<HTMLElement>("#short .dock-run")!;
    const at = () => new Map([...run.querySelectorAll("[data-place]:not([data-dock-leaving])")].map((el) => [el, el.getBoundingClientRect().left]));
    const t0 = performance.now();
    const out = { step: 0, off: 0, mark: NaN, scrolled: [run.scrollLeft] };
    const due = [...steps];
    let was = at();
    while (performance.now() - t0 < 1400) {
        while (due.length > 0 && performance.now() - t0 >= due[0]!.at) {
            const next = due.shift()!;
            if (next.seats) seats.value = next.seats;
            if (next.chosen) chosen.value = next.chosen;
            await nextTick();
        }
        await new Promise((ok) => requestAnimationFrame(() => setTimeout(ok)));
        const now = at();
        for (const [el, x] of now) if (was.has(el)) out.step = Math.max(out.step, Math.abs(x - was.get(el)!));
        was = now;
        const mark = run.querySelector(".dock-run-mark")?.getBoundingClientRect().left;
        if (mark !== undefined) out.mark = Math.abs(mark - run.querySelector("[aria-current]")!.getBoundingClientRect().left);
        if (out.scrolled.at(-1) !== run.scrollLeft) out.scrolled.push(run.scrollLeft);
    }
    // The rest: its centre on the row's, or the row at the end that holds it.
    const [seat, port] = [run.querySelector("[aria-current]")!, run].map((el) => el.getBoundingClientRect());
    const from = seat!.left + seat!.width / 2 - port!.left - port!.width / 2;
    const max = run.scrollWidth - run.clientWidth;
    out.off = Math.abs(Math.min(max, Math.max(0, run.scrollLeft + from)) - run.scrollLeft);
    return out;
}
const icon = () => h("svg", { viewBox: "0 0 24 24", width: 20, height: 20 }, [h("circle", { cx: 12, cy: 12, r: 8 })]);
const place = (side: boolean) => (name: string) => h(DockControl, { key: name, shape: side ? undefined : "tab", "aria-label": name, "data-place": name, "aria-current": name === chosen.value ? "page" : undefined }, () => (side ? icon() : name));
export function mount(): void {
    createApp(() => [
        h("div", { style: "position: fixed; top: 60px; inset-inline: 0; display: flex; justify-content: center" }, [h(GlassDock, { id: "row", collapse: "open", "aria-label": "Row" }, { default: () => seats.value.map(place(false)), collapsed: icon })]),
        h("div", { style: "position: fixed; top: 160px; left: 24px; display: flex; width: 230px" }, [h(GlassDock, { id: "short", collapse: false, "aria-label": "Short" }, { default: () => seats.value.map(place(false)), collapsed: icon })]),
        h("div", { style: "position: fixed; top: 160px; right: 24px" }, [h(GlassDock, { id: "side", collapse: "open", orientation: "vertical", "aria-label": "Side" }, { default: () => seats.value.map(place(true)), collapsed: icon })]),
    ]).mount(document.body.appendChild(document.createElement("main")));
}
