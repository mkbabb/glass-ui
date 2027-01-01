// Each part that grows from what was pressed, pressed at one place and resting at another. Built by `harness.ts`.
import { createApp, h, reactive } from "vue";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { ExpandableContainer } from "@glass/components/expandable-container";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { SheetContent } from "@glass/components/sheet";
import "./presentations.fixture.css";

export type Kind = "plain" | "popover" | "origin" | "menu" | "select" | "dialog" | "sheet" | "expandable";
const open = reactive({ it: false });

/** `size` is how tall a popover's content is, or how many rows a list has. */
function mount(kind: Kind, size: number): void {
    const model = { "onUpdate:open": (on: boolean) => void (open.it = on) };
    const button = (Trigger: any) => h(Trigger, { asChild: true }, () => h("button", { id: "press", style: "width:96px;height:44px;border-radius:22px;background:#ddd" }, "Open"));
    const tall = () => h("div", { style: `width:280px;height:${size}px` }, "What it holds");
    const rows = Array.from({ length: size }, (_, i) => `Row ${i + 1}`);
    const parts: Record<Kind, () => unknown> = {
        plain: () => h(Popover, { open: open.it, ...model }, () => [button(PopoverTrigger), h(PopoverContent, { ariaLabel: "It", align: "start" }, () => h("button", "In it"))]),
        popover: () => h(Popover, { open: open.it, grow: true, ...model }, () => [button(PopoverTrigger), h(PopoverContent, { ariaLabel: "It", align: "start" }, tall)]),
        origin: () => h(Popover, { open: open.it, origin: new DOMRect(1200, 40, 44, 44), ...model }, () => [button(PopoverTrigger), h(PopoverContent, { ariaLabel: "It", align: "start" }, tall)]),
        menu: () => h(DropdownMenu, { open: open.it, grow: true, ...model }, () => [button(DropdownMenuTrigger), h(DropdownMenuContent, { align: "start" }, () => rows.map((r) => h(DropdownMenuItem, { key: r }, () => r)))]),
        select: () => h(Select, { open: open.it, grow: true, defaultValue: "Row 1", ...model }, () => [h(SelectTrigger, { style: "width:200px" }, () => h(SelectValue)), h(SelectContent, null, () => rows.map((r) => h(SelectItem, { key: r, value: r }, () => r)))]),
        dialog: () => h(Dialog, { open: open.it, grow: true, ...model }, () => [button(DialogTrigger), h(DialogContent, null, () => [h(DialogTitle, () => "It"), tall()])]),
        sheet: () => h(Dialog, { open: open.it, grow: true, ...model }, () => [button(DialogTrigger), h(SheetContent, { side: "end" }, () => [h(DialogTitle, () => "It"), tall()])]),
        expandable: () => h("div", { id: "card", style: "width:300px;height:200px;background:#eee" }, h(ExpandableContainer, { open: open.it, origin: () => document.getElementById("card"), ...model }, () => "A figure")),
    };
    createApp(() => h("div", { style: "position:absolute;left:24px;top:24px" }, parts[kind]() as any)).mount(document.body.appendChild(document.createElement("main")));
}

const running = () => document.getAnimations().filter((a) => a.timeline === document.timeline);
/** The cut that travels, whichever element of the part wears it. */
const cut = () =>
    running().find((a) => String((a.effect as KeyframeEffect).getKeyframes()[0]?.clipPath ?? "").startsWith("inset("));
/** The box that is seen: left, top, right, bottom. */
function seen(a: Animation): number[] {
    const el = (a.effect as KeyframeEffect).target as HTMLElement;
    const box = el.getBoundingClientRect();
    const [t = 0, r = t, b = t, l = r] = getComputedStyle(el).clipPath.split("round")[0]!.match(/-?[\d.]+(?=px)/g)!.map(Number);
    return [box.left + l, box.top + t, box.right - r, box.bottom - b];
}
const halt = (ms: number) => running().forEach((a) => (a.pause(), (a.currentTime = ms)));
const farthest = (a: number[], b: number[]) => Math.max(...a.map((x, i) => Math.abs(x - b[i]!)));

/** The trip under way, read from what the browser was given to play: how far the edge that goes
 *  farthest goes, when the cut is first where it is going, and how long the spring is played. Then it goes on. */
function trip(): { travel: number; lands: number; clock: number } | null {
    const a = cut();
    if (!a) return null;
    const keys = (a.effect as KeyframeEffect).getKeyframes();
    const ms = Number(a.effect!.getTiming().duration);
    halt(0);
    const from = seen(a);
    halt(ms);
    const travel = farthest(from, seen(a));
    halt(0);
    running().forEach((x) => x.play());
    return { travel, lands: keys.find((k) => k.clipPath === keys.at(-1)!.clipPath)!.computedOffset * ms, clock: ms };
}
/** How strongly each thing that fades on the trip is drawn. */
const faded = () =>
    new Map(running().filter((a) => "opacity" in ((a.effect as KeyframeEffect).getKeyframes()[0] ?? {})).map((a) => {
        const el = (a.effect as KeyframeEffect).target as HTMLElement;
        return [el, Number(getComputedStyle(el).opacity)] as const;
    }));
/** Turn the trip round `at` ms in: how far its edges step, px, its speed on either side, px per ms, the most a fade
 *  steps, and the speeds (least, most) the trip itself has in the 8 ms on either side of there. */
async function turn(at: number): Promise<{ step: number; before: number; after: number; fade: number; own: number[] }> {
    const was = cut()!;
    const way = Array.from({ length: 17 }, (_, i) => (halt(at - 8 + i), seen(was)));
    const early = way[7]!;
    halt(at);
    const last = seen(was);
    const dim = faded();
    open.it = !open.it;
    // No frame is drawn in between: the flush is this task's.
    for (let i = 0; i < 50 && (cut() === was || !cut()); i++) await Promise.resolve();
    const now = cut()!;
    halt(0);
    const first = seen(now);
    const fade = Math.max(0, ...[...faded()].map(([el, x]) => Math.abs(x - (dim.get(el) ?? x))));
    halt(1);
    const next = seen(now);
    running().forEach((x) => x.play());
    const edge = last.map((x, i) => Math.abs(x - early[i]!)).reduce((best, x, i, all) => (x > all[best]! ? i : best), 0);
    const sign = Math.sign(last[edge]! - early[edge]!);
    const own = way.slice(1).map((x, i) => (x[edge]! - way[i]![edge]!) * sign);
    return { step: farthest(last, first), before: (last[edge]! - early[edge]!) * sign, after: (next[edge]! - first[edge]!) * sign, fade, own: [Math.min(...own), Math.max(...own)] };
}
(window as unknown as { fixture: unknown }).fixture = { mount, open, trip, turn, cut };
