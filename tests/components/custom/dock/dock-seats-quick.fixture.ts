// The page the quick-seats witness reads: an open row in the middle of the window, one with less room
// than its seats need, which never folds, and a side dock that folds to its chosen seat. `turn` changes their seats.

import "../../presentations/presentations.fixture.css";
import { createApp, h, nextTick, ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";

const seats = ref(["Plan", "Maps", "Notes", "Team"]);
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
const icon = () => h("svg", { viewBox: "0 0 24 24", width: 20, height: 20 }, [h("circle", { cx: 12, cy: 12, r: 8 })]);
const place = (side: boolean) => (name: string) => h(DockControl, { key: name, shape: side ? undefined : "tab", "aria-label": name, "data-place": name, "aria-current": name === "Maps" ? "page" : undefined }, () => (side ? icon() : name));
export function mount(): void {
    createApp(() => [
        h("div", { style: "position: fixed; top: 60px; inset-inline: 0; display: flex; justify-content: center" }, [h(GlassDock, { id: "row", collapse: "open", "aria-label": "Row" }, { default: () => seats.value.map(place(false)), collapsed: icon })]),
        h("div", { style: "position: fixed; top: 160px; left: 24px; display: flex; width: 230px" }, [h(GlassDock, { id: "short", collapse: false, "aria-label": "Short" }, { default: () => seats.value.map(place(false)), collapsed: icon })]),
        h("div", { style: "position: fixed; top: 160px; right: 24px" }, [h(GlassDock, { id: "side", collapse: "open", orientation: "vertical", "aria-label": "Side" }, { default: () => seats.value.map(place(true)), collapsed: icon })]),
    ]).mount(document.body.appendChild(document.createElement("main")));
}
