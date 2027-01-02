// The page the row's feel is read on: a dock that folds, seven places of an icon each in a row with room for
// three, and the same right to left.

import "../../presentations/presentations.fixture.css";
import { createApp, h, nextTick, ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";

const icon = () => h("svg", { viewBox: "0 0 24 24", width: 20, height: 20 }, [h("circle", { cx: 12, cy: 12, r: 8 })]);
const seats = ref(["a", "b", "c", "d", "e", "f", "g"]);
const chosen = ref("a");
/** The places pressed, in order. */
export const pressed: string[] = [];
/** The second place is a dock of its own, which stays open. */
const nested = ref(false);
export const nest = (on: boolean): void => void (nested.value = on);
const dock = ref<InstanceType<typeof GlassDock>>();
const place = (name: string) => nested.value && name === "b" ? h(GlassDock, { key: "inner", collapse: false, "aria-label": "Inner" }, { default: () => [h(DockControl, { "aria-label": "In" }, icon)], collapsed: icon }) : h(DockControl, { key: name, "aria-label": name, "data-place": name, "aria-current": name === chosen.value ? "page" : undefined, onClick: () => (pressed.push(name), (chosen.value = name)) }, icon);

/** One painted frame: the time, each place's start from the row's, the plate's start and length, the offset. */
export interface Frame {
    t: number;
    at: Record<string, number>;
    plate: [number, number] | null;
    offset: number;
    /** Where the row's box starts on the page, and how strongly the row is drawn. */
    row: number;
    seen: number;
    /** Read as the press is made, in the same frame as the one before it. */
    pressed?: boolean;
}
/** What is drawn in every frame for `ms`, the one before `change` first. `folds`: the moment the dock folds. `joins`: the moment two more places join; `slips`: the moment one comes in after the third. `holds`: the moment the page presses the row, by a mouse. */
export async function film(change: { chosen?: string; open?: boolean; seats?: string[]; folds?: number; joins?: number; slips?: number }, ms = 700, holds?: number): Promise<Frame[]> {
    const run = document.querySelector<HTMLElement>("#row .dock-run")!;
    const frames: Frame[] = [];
    const t0 = performance.now();
    const look = () => {
        const { left } = run.getBoundingClientRect();
        const mark = run.querySelector<HTMLElement>(".dock-run-mark > span");
        const box = mark?.getBoundingClientRect();
        // The plate is a capsule seen through a capsule: as long as the one inside reaches.
        const inner = mark ? Number.parseFloat(getComputedStyle(mark, "::before").translate) || 0 : 0;
        frames.push({
            t: performance.now() - t0,
            at: Object.fromEntries([...run.querySelectorAll<HTMLElement>("[data-place]")].map((el) => [el.dataset.place!, el.getBoundingClientRect().left - left])),
            plate: box ? [box.left - left, box.width - Math.abs(inner)] : null,
            offset: run.scrollLeft,
            row: left,
            seen: Number(getComputedStyle(run).opacity),
        });
    };
    look();
    if (change.chosen) chosen.value = change.chosen;
    if (change.seats) seats.value = change.seats;
    if (change.open !== undefined) change.open ? dock.value!.expand() : dock.value!.collapse();
    if (change.folds !== undefined) setTimeout(() => dock.value!.collapse(), change.folds);
    if (change.joins !== undefined) setTimeout(() => (seats.value = [...seats.value, "h", "i"]), change.joins);
    if (change.slips !== undefined) setTimeout(() => (seats.value = seats.value.toSpliced(3, 0, "h")), change.slips);
    await nextTick();
    while (performance.now() - t0 < ms) {
        await new Promise<void>((ok) => requestAnimationFrame(() => setTimeout(ok)));
        look();
        if (holds !== undefined && performance.now() - t0 >= holds) {
            holds = undefined;
            run.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, pointerType: "mouse", button: 0, pointerId: 9 }));
            look();
            frames.at(-1)!.pressed = true;
        }
    }
    run.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, pointerType: "mouse", button: 0, pointerId: 9 }));
    return frames;
}
export async function choose(name: string): Promise<void> {
    chosen.value = name;
    await new Promise((ok) => setTimeout(ok, 600));
}
export function mount(): void {
    createApp(() => [
        h("div", { style: "position: fixed; top: 60px; left: 24px; display: flex; width: 190px" }, [h(GlassDock, { ref: dock, id: "row", collapse: "open", "aria-label": "Row" }, { default: () => seats.value.map(place), collapsed: icon })]),
        h("div", { dir: "rtl", style: "position: fixed; top: 160px; left: 24px; display: flex; width: 190px" }, [h(GlassDock, { id: "rtl", collapse: false, "aria-label": "Right to left" }, { default: () => seats.value.map(place) })]),
    ]).mount(document.body.appendChild(document.createElement("main")));
}
