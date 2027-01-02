// The page a seat's parts are read on: lists that open from a button, in a dock and outside one; counts on seats; words
// that are cut short; places that take focus from a script; and a box in a dock whose height is written in every frame.

import "../../presentations/presentations.fixture.css";
import { createApp, h, nextTick, ref, type App, type VNodeChild } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { DockTrigger } from "@glass/components/dock/trigger";
import { Button } from "@glass/components/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";

const icon = () => h("svg", { viewBox: "0 0 24 24" }, [h("circle", { cx: 12, cy: 12, r: 8 })]);
const names = ["One", "Two", "Three"];
const menu = (trigger: VNodeChild) => h(DropdownMenu, null, () => [trigger, h(DropdownMenuContent, null, () => names.map((n) => h(DropdownMenuItem, { key: n }, () => n)))]);
const select = (trigger: VNodeChild) => h(Select, { defaultValue: "One" }, () => [trigger, h(SelectContent, null, () => names.map((n) => h(SelectItem, { key: n, value: n }, () => n)))]);
const dock = (slots: Record<string, () => VNodeChild>, style?: string) => h("div", { style: "display: flex; padding: 24px" }, [h(GlassDock, { id: "dock", collapse: false, "aria-label": "Dock", style }, slots)]);
const count = (n: number) => h("span", { "data-count": "" }, n);

const chosen = ref("a");
const word = ref("Day");
/** The places pressed on the dock that folds, in order. */
export const pressed: string[] = [];
const folding = ref<InstanceType<typeof GlassDock>>();
export const fold = (on: boolean): void => (on ? folding.value!.collapse() : folding.value!.expand());
const PAGES = {
    lists: () => [
        h("div", { style: "display: flex; gap: 16px; padding: 24px" }, [
            select(h(SelectTrigger, { "data-opens": "select", "aria-label": "S" }, () => h(SelectValue))),
            menu(h(DropdownMenuTrigger, { asChild: true }, () => h(Button, { "data-opens": "menu" }, () => "Menu"))),
        ]),
        dock({
            default: () => [
                select(h(DockTrigger, { for: "select", "data-opens": "dock select", "aria-label": "D" }, () => h(SelectValue))),
                menu(h(DockTrigger, { for: "dropdown", "data-opens": "dock menu" }, () => "Menu")),
            ],
        }),
    ],
    counts: () =>
        [1, 0.7].map((scale) =>
            dock(
                {
                    default: () =>
                        [1, 12, 128].flatMap((n) => [
                            h(DockControl, { "aria-label": "Icon", active: n === 1 }, () => [icon(), count(n)]),
                            h(DockControl, { shape: "tab", active: n === 12 }, () => [icon(), h("span", "Filters"), count(n)]),
                            h(DockControl, { shape: "tab", active: n === 128 }, () => ["Filters", count(n)]),
                        ]),
                },
                `--dock-scale: ${scale}`,
            ),
        ),
    words: () =>
        dock({
            default: () => [
                h(DockControl, { shape: "tab" }, () => h("span", { class: "truncate" }, "Ågypjq É")),
                select(h(DockTrigger, { for: "select" }, () => h("span", { class: "truncate" }, "Every year"))),
            ],
        }),
    places: () =>
        dock({
            default: () => ["a", "b", "c", "d"].map((n) => h(DockControl, { key: n, "data-place": n, "aria-label": n, "aria-current": n === chosen.value ? "page" : undefined, onClick: () => (chosen.value = n) }, icon)),
            capsule: () => ["x", "y"].map((n) => h(DockControl, { key: n, "data-place": n, "aria-label": n }, icon)),
        }),
    folds: () =>
        h("div", { style: "position: fixed; top: 100px; left: 16px; width: 398px; display: flex; justify-content: center" }, [
            h(GlassDock, { id: "dock", ref: folding, collapse: "open", "aria-label": "Dock" }, {
                default: () => ["a", "b", "c", "d", "e", "f", "g"].map((n) => h(DockControl, { key: n, "data-place": n, "aria-label": n, "aria-current": n === "a" ? "page" : undefined, onClick: () => pressed.push(n) }, icon)),
                capsule: () => ["x", "y", "z"].map((n) => h(DockControl, { key: n, "aria-label": n }, icon)),
                collapsed: icon,
            }),
        ]),
    box: () => dock({ default: () => [...["a", "b"].map((n) => h(DockControl, { key: n, "data-place": n, "aria-label": n, "aria-current": n === chosen.value ? "page" : undefined }, icon)), h(DockControl, { key: "word", shape: "tab" }, () => word.value), h("div", { id: "box", style: "width: 60px; height: 40px" })] }),
};

let app: App | undefined;
export function mount(page: keyof typeof PAGES): void {
    app?.unmount();
    document.querySelector("main")?.remove();
    app = createApp(PAGES[page]);
    app.mount(document.body.appendChild(document.createElement("main")));
}

/** Where each seat's count ends by its word, px: how far it lies on a letter, and how far the seat stands from the row's height. */
export function counted(): { on: number; apart: number }[] {
    return [...document.querySelectorAll<HTMLElement>("[data-glass-dock-seat]")].map((seat) => {
        const box = seat.querySelector("[data-count]")!.getBoundingClientRect();
        const words = document.createTreeWalker(seat, NodeFilter.SHOW_TEXT);
        let text = words.nextNode();
        while (text && text.textContent !== "Filters") text = words.nextNode();
        const probe = document.createElement("i");
        probe.style.cssText = "position: absolute; block-size: var(--dock-control-size)";
        seat.append(probe);
        const high = probe.offsetHeight;
        probe.remove();
        const apart = Math.abs(seat.getBoundingClientRect().height - high);
        if (!text) return { on: 0, apart };
        const range = document.createRange();
        range.selectNodeContents(text);
        const word = range.getBoundingClientRect();
        // A capital's top, by the font's own measure.
        const pen = document.createElement("canvas").getContext("2d")!;
        const { fontSize, fontFamily, fontWeight } = getComputedStyle(seat);
        pen.font = `${fontWeight} ${fontSize} ${fontFamily}`;
        const ink = pen.measureText("Filters");
        const top = word.top + ink.fontBoundingBoxAscent - ink.actualBoundingBoxAscent;
        return { on: box.right > word.left && box.left < word.right ? Math.max(0, box.bottom - top) : 0, apart };
    });
}

/** The box grows from 40 to 200 px in `ms`, written in every frame, and the second place is chosen half way: the frames in which the glass set out, of how many, how far its foot is from the dock's, how far the chosen plate is off its row, and how long the dock went on. */
export async function grows(ms = 500): Promise<{ sets: number; frames: number; off: number; plate: number; after: number }> {
    chosen.value = "a";
    await new Promise((ok) => setTimeout(ok, 400));
    const [root, glass, box] = ["#dock", "#dock .dock-glass", "#box"].map((s) => document.querySelector<HTMLElement>(s)!) as [HTMLElement, HTMLElement, HTMLElement];
    const { animate } = Element.prototype;
    let set = false;
    Element.prototype.animate = function (...args) {
        set ||= this === glass;
        return animate.apply(this, args);
    };
    const read = { sets: 0, frames: 0, off: 0, plate: 0, after: 0 };
    const t0 = performance.now();
    for (let t = 0; t < ms || (root.hasAttribute("data-carried") && t < ms + 2000); t = performance.now() - t0) {
        if (t < ms) {
            box.style.height = `${40 + 160 * (t / ms) ** 2}px`;
            read.frames++;
            if (t > ms / 2) chosen.value = "b";
        } else read.after = t - ms;
        set = false;
        await new Promise<void>((ok) => requestAnimationFrame(() => setTimeout(ok)));
        if (set) read.sets++;
        const ys = getComputedStyle(glass).clipPath.match(/-?[\d.]+/g)!.map(Number).filter((_, i) => i % 2);
        read.off = Math.max(read.off, Math.abs(glass.getBoundingClientRect().top + Math.max(...ys) - root.getBoundingClientRect().bottom));
        const [plate, place] = ["#dock .dock-run-mark > span", "#dock .dock-run [data-place=b]"].map((s) => document.querySelector(s)?.getBoundingClientRect().top);
        if (plate !== undefined) read.plate = Math.max(read.plate, Math.abs(plate - place!));
    }
    Element.prototype.animate = animate;
    return read;
}

/** A box grows for 1.2 s, written in every frame, and the word beside it is renamed twice meanwhile: how far the glass's end goes each time, and its longest step in one frame, px. */
export async function renamed(): Promise<{ went: number[]; step: number }> {
    word.value = "Day";
    await new Promise((ok) => setTimeout(ok, 500));
    const [glass, box] = ["#dock .dock-glass", "#box"].map((s) => document.querySelector<HTMLElement>(s)!) as [HTMLElement, HTMLElement];
    const end = () => glass.getBoundingClientRect().left + Math.max(...getComputedStyle(glass).clipPath.match(/-?[\d.]+/g)!.map(Number).filter((_, i) => i % 2 === 0));
    const stood = [end()];
    let [last, step] = [stood[0]!, 0];
    const t0 = performance.now();
    for (let t = 0; t < 1800; t = performance.now() - t0) {
        if (t < 1200) box.style.height = `${40 + t / 8}px`;
        if (t > 300 && stood.length === 1) (word.value = "Every year and month"), stood.push(0);
        if (t > 750 && stood.length === 2) (stood[1] = last), (word.value = "Day"), stood.push(0);
        await new Promise<void>((ok) => requestAnimationFrame(() => setTimeout(ok)));
        const now = end();
        step = Math.max(step, Math.abs(now - last));
        last = now;
    }
    stood[2] = last;
    return { went: [stood[1]! - stood[0]!, stood[2]! - stood[1]!], step };
}

/** The word changes every 60 ms, as a held key steps through names, and no box grows: how far the glass's end goes in all, and its longest step in one frame, px. */
export async function stepped(): Promise<{ went: number; step: number }> {
    word.value = "Day";
    await new Promise((ok) => setTimeout(ok, 500));
    const glass = document.querySelector<HTMLElement>("#dock .dock-glass")!;
    const end = () => glass.getBoundingClientRect().left + Math.max(...getComputedStyle(glass).clipPath.match(/-?[\d.]+/g)!.map(Number).filter((_, i) => i % 2 === 0));
    const stood = end();
    let [last, step, went, at] = [stood, 0, 0, 0];
    const t0 = performance.now();
    for (let t = 0; t < 1500; t = performance.now() - t0) {
        if (t < 1000 && t >= at) (word.value = word.value === "Day" ? "Every year and month" : "Day"), (at += 60);
        await new Promise<void>((ok) => requestAnimationFrame(() => setTimeout(ok)));
        const now = end();
        step = Math.max(step, Math.abs(now - last));
        went = Math.max(went, Math.abs(now - stood));
        last = now;
    }
    return { went, step };
}

/** The dock folds, a mouse opens it again in the middle, and the first place is pressed in the same frame: how far the glass goes on over that place while the button is down, px. */
export async function turnedBack(): Promise<number> {
    const [glass, place] = ["#dock .dock-glass", "#dock .dock-run [data-place=a]"].map((s) => document.querySelector(s)!) as [Element, Element];
    const edge = () => glass.getBoundingClientRect().left + Math.min(...getComputedStyle(glass).clipPath.match(/-?[\d.]+/g)!.map(Number).filter((_, i) => i % 2 === 0));
    const frame = () => new Promise<void>((ok) => requestAnimationFrame(() => setTimeout(ok)));
    const open = edge();
    fold(true);
    while (edge() < open + 6) await frame();
    fold(false);
    await nextTick();
    const hand = (type: string) => place.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerType: "mouse", button: 0, pointerId: 9 }));
    hand("pointerdown");
    const from = edge();
    let on = 0;
    for (let i = 0; i < 4; i++) {
        await frame();
        on = Math.max(on, edge() - from);
    }
    hand("pointerup");
    return on;
}
