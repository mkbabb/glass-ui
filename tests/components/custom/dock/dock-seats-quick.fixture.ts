// The page the quick-seats witness reads: an open row in the middle of the window, one with less room
// than its seats need, which never folds (and two more like it), and a side dock that folds to its chosen seat. `turn` changes their seats.

import "../../presentations/presentations.fixture.css";
import { createApp, h, nextTick, ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";

const seats = ref(["Plan", "Maps", "Notes", "Team"]);
const chosen = ref("Maps");
/** What a seat is called on the page, where that is not its name. */
const called = ref<Record<string, string>>({});
/** The dock `follow` reads: a row, the same right to left, a side dock, or one that folds, each with less room than its seats need. */
type Which = "short" | "rtl" | "tall" | "fold";
const room = ref(260);
const folds = ref<InstanceType<typeof GlassDock>>();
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
        if (then && i >= 0) far[i] = Math.max(far[i]!, Math.hypot(now.left - then.left, now.top - then.top));
    }
    return far;
}
/** `open` folds or opens the one that folds. `room` is the most height it may take. `lands`: what still moves in the dock lands as the change is made. */
type Step = { at: number; seats?: string[]; chosen?: string; called?: Record<string, string>; open?: boolean; lands?: boolean; room?: number };
/** Makes each change at its moment, one after another, and reads the dock in every painted frame until well after it
 *  lands: the longest step of a seat that stays, in a 60th of a second, its offsets, how far off its rest the chosen one ends and
 *  how much of it is cut, how far off its seat the mark is in the last frame it is drawn, and how much further the
 *  mark lets the row scroll on the way, whenever the page reads it. */
export async function follow(steps: Step[], which: Which = "short"): Promise<{ step: number; off: number; cut: number; mark: number; longer: number; scrolled: number[] }> {
    const run = document.querySelector<HTMLElement>(`#${which} .dock-run`)!;
    const side = which === "tall" || which === "fold";
    const [from, to, pos] = side ? (["top", "bottom", "scrollTop"] as const) : (["left", "right", "scrollLeft"] as const);
    const at = () => new Map([...run.querySelectorAll("[data-place]:not([data-dock-leaving])")].map((el) => [el, el.getBoundingClientRect()[from]]));
    const t0 = performance.now();
    const out = { step: 0, off: 0, cut: 0, mark: NaN, longer: 0, scrolled: [run[pos]] };
    const long = () => (side ? run.scrollHeight - run.clientHeight : run.scrollWidth - run.clientWidth);
    /** How much of that is the mark's doing. */
    const byMark = () => {
        const mark = run.querySelector<HTMLElement>(".dock-run-mark");
        if (!mark) return 0;
        // Each length is of a layout made for it: WebKit keeps the last one while the seats travel.
        mark.style.display = "none";
        const without = long();
        mark.style.display = "";
        return long() - without;
    };
    const read = Element.prototype.getBoundingClientRect;
    Element.prototype.getBoundingClientRect = function () {
        const box = read.call(this);
        if (run.contains(this)) out.longer = Math.max(out.longer, byMark());
        return box;
    };
    const due = [...steps];
    let [was, last] = [at(), t0];
    while (performance.now() - t0 < 1400) {
        while (due.length > 0 && performance.now() - t0 >= due[0]!.at) {
            const next = due.shift()!;
            if (next.seats) seats.value = next.seats;
            if (next.chosen) chosen.value = next.chosen;
            if (next.called) called.value = next.called;
            if (next.open !== undefined) next.open ? folds.value!.expand() : folds.value!.collapse();
            if (next.room) room.value = next.room;
            await nextTick();
            // What watches the page is told before the next change, in the same frame.
            await nextTick();
            // A page that reads its layout here has the browser snap the row before the dock is told.
            run.getBoundingClientRect();
            if (next.lands) for (const a of run.closest(".glass-dock")!.getAnimations({ subtree: true })) a.finish();
        }
        const frame = await new Promise<number>((ok) => requestAnimationFrame((t) => setTimeout(() => ok(t))));
        const now = at();
        // A frame that comes late shows the way of two or three, so a step is what it is at 60 a second.
        const late = Math.max(1, ((frame - last) * 60) / 1000);
        for (const [el, x] of now) if (was.has(el)) out.step = Math.max(out.step, Math.abs(x - was.get(el)!) / late);
        [was, last] = [now, frame];
        const mark = run.querySelector(".dock-run-mark > *")?.getBoundingClientRect()[from];
        if (mark !== undefined) out.mark = Math.abs(mark - run.querySelector("[aria-current]")!.getBoundingClientRect()[from]);
        if (out.scrolled.at(-1) !== run[pos]) out.scrolled.push(run[pos]);
    }
    Element.prototype.getBoundingClientRect = read;
    // The rest: its centre on the row's, or the row at the end that holds it.
    const [seat, port] = [run.querySelector("[aria-current]")!, run].map((el) => el.getBoundingClientRect());
    const off = (seat![from] + seat![to] - port![from] - port![to]) / 2;
    const max = long();
    const [lo, hi] = which === "rtl" ? [-max, 0] : [0, max];
    out.off = Math.abs(Math.min(hi, Math.max(lo, run[pos] + off)) - run[pos]);
    out.cut = Math.max(0, port![from] - seat![from], seat![to] - port![to]);
    return out;
}
const icon = () => h("svg", { viewBox: "0 0 24 24", width: 20, height: 20 }, [h("circle", { cx: 12, cy: 12, r: 8 })]);
const end = (name: string) => () => h(DockControl, { "aria-label": name }, icon);
const place = (side: boolean) => (name: string) => h(DockControl, { key: name, shape: side ? undefined : "tab", "aria-label": name, "data-place": name, "aria-current": name === chosen.value ? "page" : undefined }, () => (side ? icon() : (called.value[name] ?? name)));
export function mount(): void {
    createApp(() => [
        h("div", { style: "position: fixed; top: 60px; inset-inline: 0; display: flex; justify-content: center" }, [h(GlassDock, { id: "row", collapse: "open", "aria-label": "Row" }, { default: () => seats.value.map(place(false)), collapsed: icon })]),
        h("div", { style: "position: fixed; top: 160px; left: 24px; display: flex; width: 230px" }, [h(GlassDock, { id: "short", collapse: false, "aria-label": "Short" }, { default: () => seats.value.map(place(false)), collapsed: icon })]),
        h("div", { style: "position: fixed; top: 160px; right: 24px" }, [h(GlassDock, { id: "side", collapse: "open", orientation: "vertical", "aria-label": "Side" }, { default: () => seats.value.map(place(true)), collapsed: icon })]),
        h("div", { dir: "rtl", style: "position: fixed; top: 260px; left: 24px; display: flex; width: 230px" }, [h(GlassDock, { id: "rtl", collapse: false, "aria-label": "Right to left" }, { default: () => seats.value.map(place(false)), collapsed: icon })]),
        h("div", { style: "position: fixed; top: 320px; left: 24px; display: flex; height: 300px" }, [h(GlassDock, { id: "tall", collapse: false, orientation: "vertical", style: "max-height: 260px", "aria-label": "Tall" }, { default: () => seats.value.map(place(true)), persistent: end("First"), "persistent-end": end("Last"), collapsed: icon })]),
        h("div", { style: "position: fixed; top: 320px; left: 120px; display: flex; height: 300px" }, [h(GlassDock, { ref: folds, id: "fold", collapse: "closed", orientation: "vertical", style: `max-height: ${room.value}px`, "aria-label": "Folds" }, { default: () => seats.value.map(place(true)), collapsed: icon })]),
    ]).mount(document.body.appendChild(document.createElement("main")));
}
