// The Sheet's witness page. `w.mount("sheet", opts)`; `w.s` the state; `w.frames` one reading a frame while on.
import "./app.css";
import { createApp, h, nextTick, reactive, watch } from "vue";
import { Dialog, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { Command, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import { Slider } from "@glass/components/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
const s = reactive<Record<string, any>>({ open: false, detent: undefined, detents: undefined, rows: 0, refuse: false, lift: "", side: "bottom", extra: 0 });
const log: any[] = []; const n = reactive({ page: 0, asks: 0, press: 0 });
let o: Record<string, any> = {}; let frames: any[] = []; let on = false;
const q = (sel: string) => document.querySelector<HTMLElement>(sel);
const plate = () => q('[data-slot="sheet-content"]');
const row = (i: number) => h("button", { type: "button", "data-row": i, style: "display:block;width:100%;height:47px;text-align:start", onClick: () => n.press++ }, `Row ${i}`);
const body = () => [
    ...(o.head === false ? [h(DialogTitle, { class: "sr-only" }, () => "A sheet")] : [h(DialogHeader, null, () => [h(DialogTitle, null, () => "A sheet"), h(DialogDescription, null, () => "What it holds")])]),
    o.body === "command" ? h("div", { "data-body": "" }, h(Command as any, null, () => [h(CommandInput as any, { placeholder: "Find" }), h(CommandList as any, null, () => Array.from({ length: 6 }, (_, i) => h(CommandItem as any, { value: `c${i}` }, () => `Command ${i}`)))])) : o.body === "text" ? h("div", { "data-body": "", ...(s.css ? { style: s.css } : {}) }, Array.from({ length: s.rows }, (_, i) => h("p", { "data-row": i, style: "height:47px;margin:0" }, `Line ${i}`))) : o.body === "kit" ? h("div", { "data-body": "" }, [h(Slider as any, { "data-sl": "", modelValue: s.sl ?? [20], "onUpdate:modelValue": (v: any) => (s.sl = v), "aria-label": "Amount" }), h(Select as any, { modelValue: s.sel, "onUpdate:modelValue": (v: any) => (s.sel = v) }, () => [h(SelectTrigger as any, { "data-st": "", "aria-label": "Pick" }, () => h(SelectValue as any, { placeholder: "Pick" })), h(SelectContent as any, null, () => Array.from({ length: 40 }, (_, i) => h(SelectItem as any, { value: `v${i}` }, () => `Item ${i}`)))]), ...Array.from({ length: s.rows }, (_, i) => row(i))]) :
    o.body === "one" ? h("div", { "data-body": "" }, [h("label", null, ["Name ", h("input", { style: "height:36px" })])])
        : h("div", { "data-body": "" }, [...Array.from({ length: s.rows }, (_, i) => row(i)), s.extra ? h("div", { style: `height:${s.extra}px` }) : null]),
    o.foot ? h(DialogFooter, null, () => h("button", { type: "button", "data-foot": "", style: "height:44px" }, "Done")) : null,
];
const read = () => { const p = plate(); if (!p) return null; const r = p.getBoundingClientRect(); const sc = q('[data-slot="modal-scrim"]'); const c = getComputedStyle(p); return { t: r.top, b: r.bottom, l: r.left, r: r.right, dim: sc ? +getComputedStyle(sc).opacity : null, op: +c.opacity, d: s.detent }; };
// Read once the frame is out: a reading inside it comes before the resize observers, which can still move the sheet.
let last = 0; const after = new MessageChannel(); after.port1.onmessage = (e) => { const now = e.data; if (on) { const f = read(); frames.push({ at: now, rt: performance.now(), dt: now - last, ...(f ?? { gone: true }) }); } last = now; };
const tick = (now: number) => { after.port2.postMessage(now); requestAnimationFrame(tick); }; requestAnimationFrame(tick);
(window as any).w = { nextTick, watch, s, n, log, q, read, record(v: boolean) { on = v; if (v) frames = []; return frames; }, get frames() { return frames; },
    set: async (k: string, v: any) => { s[k] = v; await nextTick(); },
    scroller: () => q('[data-slot="sheet-scroller"]'),
    /** Every animated property running now under the sheet's layer, by element. */
    running: () => document.getAnimations().filter((a: any) => { const t = a.effect?.target as Element | null; return t && (t.closest('[data-slot="sheet"]') || t.matches('[data-slot="modal-scrim"]')) && a.playState === "running"; }).map((a: any) => [(a.effect.target as HTMLElement).dataset.slot ?? a.effect.target.tagName, a.transitionProperty ?? a.effect.getKeyframes().flatMap((k: any) => Object.keys(k)).find((k: string) => /opacity|transform|translate/.test(k)) ?? "?", a.timeline?.constructor?.name ?? "", +a.effect.getComputedTiming().duration]),
    mount(_: string, opts: Record<string, any> = {}) {
        o = opts; Object.assign(s, { detent: opts.detent, detents: opts.detents, rows: opts.rows ?? 20, side: opts.side ?? "bottom", refuse: !!opts.refuse });
        document.documentElement.classList.toggle("dark", !!opts.dark); document.body.style.margin = "0"; if (opts.rtl) document.documentElement.dir = "rtl"; if (opts.skew) document.documentElement.style.setProperty("--sheet-enter-skew", opts.skew);
        const page = document.createElement("div"); page.innerHTML = Array.from({ length: 80 }, (_, i) => `<p style="height:40px;margin:0">Page line ${i}</p>`).join(""); const b = document.createElement("button"); b.id = "page"; b.textContent = "Page"; b.style.cssText = "position:fixed;top:60px;inset-inline-start:20px;width:120px;height:44px"; b.onclick = () => n.page++; const app = document.createElement("div"); document.body.append(app, page, b);
        createApp({ setup: () => () => h(Dialog, { open: s.open, modal: o.modal !== false, "onUpdate:open": (v: boolean) => { n.asks++; if (!(s.refuse && !v)) s.open = v; } }, () => [
            ...(o.inline ? [body()] : []), h(DialogTrigger, { id: "open", style: "position:fixed;top:0;height:44px" }, () => "Open"),
            h(SheetContent as any, { side: s.side, detents: s.detents, detent: s.detent, scroll: !!o.scroll, surface: o.surface ?? "glass", motion: o.motion, style: s.lift ? { bottom: s.lift } : undefined, class: o.cls, ...(o.stay ? { onPointerDownOutside: (e: Event) => e.preventDefault(), onInteractOutside: (e: Event) => e.preventDefault() } : {}), "onUpdate:detent": (v: any) => { const c = w.scroller(); log.push({ v, at: Math.round(performance.now()), top: c?.scrollTop ?? null, finger: (window as any).finger ?? false }); s.detent = v; const f = (window as any).onDetent; if (f) f(v); } }, () => [...body(), ...(o.nest ? [h(Dialog, { open: s.nest, modal: true, "onUpdate:open": (v: boolean) => (s.nest = v) }, () => [h(SheetContent as any, { side: "bottom", detents: [0.3], detent: 0.3, class: "inner" }, () => [h(DialogTitle, null, () => "Inner"), h("p", { style: "height:400px" }, "x")])])] : [])])]) }).mount(app);
    } };
declare const w: any;
