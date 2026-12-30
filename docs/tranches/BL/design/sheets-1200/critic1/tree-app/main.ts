// Round 3's critic page. `w.mount(scene, opts)`; `w.s` the open states.
import "./app.css";
import { createApp, h, reactive, Teleport } from "vue";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
const s = reactive<Record<string, boolean>>({ dlg: false, sheet: false, sel: false, menu: false, tip: false, pop: false });
const n = reactive({ page: 0 });
const bind = (k: string) => ({ open: s[k], "onUpdate:open": (v: boolean) => (s[k] = v) });
const btn = (p: string) => h("button", { type: "button", "data-p": p, class: "border rounded px-3 py-2" }, p);
const modal = (k: string, C: any, kept: boolean, extra?: () => any) => h(Dialog, { ...bind(k), ...(kept ? { unmountOnHide: false } : {}) }, () => [h(DialogTrigger, { asChild: true }, () => btn(k + "t")), h(C, { "data-p": k }, () => [h(DialogTitle, null, () => "A title"), extra?.(), btn(k + "in")])]);
const parts = (kept: boolean) => [
    h(Select, { ...bind("sel"), defaultValue: "v1" }, () => [h(SelectTrigger, { "data-p": "selt", class: "w-40", "aria-label": "A choice" }, () => h(SelectValue)), h(SelectContent, { "data-p": "sel" }, () => Array.from({ length: 5 }, (_, i) => h(SelectItem, { value: `v${i}` }, () => `Row ${i}`)))]),
    h(DropdownMenu, bind("menu"), () => [h(DropdownMenuTrigger, { asChild: true }, () => btn("menut")), h(DropdownMenuContent, { "data-p": "menu" }, () => Array.from({ length: 5 }, (_, i) => h(DropdownMenuItem, null, () => `Item ${i}`)))]),
    h(Tooltip, bind("tip"), () => [h(TooltipTrigger, { asChild: true }, () => btn("tipt")), h(TooltipContent, { "data-p": "tip" }, () => "A hint of a few words")]),
    h(Popover, bind("pop"), () => [h(PopoverTrigger, { asChild: true }, () => btn("popt")), h(PopoverContent, { "data-p": "pop", ariaLabel: "p" }, () => h("p", null, "A line of a panel"))]),
    modal("dlg", DialogContent, kept), modal("sheet", SheetContent, kept),
];
const badge = () => modal("dlg", DialogContent, false, () => h("i", { "data-p": "badge", style: "position:absolute;top:-14px;left:-14px;width:28px;height:28px;background:red" }));
const glassSheet = () => { const sheet = new CSSStyleSheet();         sheet.replaceSync([...document.styleSheets].flatMap((s) => [...s.cssRules]).filter((r) => !r.cssText.startsWith("@property")).map((r) => r.cssText).join("\n").replace(/(?<=(?:^|[{};,])\s*):root(?=\s*\{|\s*,(?!\s*:host\b))/g, ":root,:host"));          return sheet; };
const roots: ParentNode[] = [document];
const q = (p: string) => { for (const r of roots) { const e = r.querySelector(`[data-p="${p}"]`); if (e) return e as HTMLElement; } return null; };
/** The deepest element drawn at a point, through shadow roots. */
const deep = (x: number, y: number) => { let e = document.elementFromPoint(x, y); while (e?.shadowRoot) { const d = e.shadowRoot.elementFromPoint(x, y); if (!d || d === e) break; e = d; } return e; };
const inside = (box: Node, e: Node | null) => { for (let a: any = e; a; a = a.assignedSlot ?? a.parentNode ?? a.host) if (a === box) return true; return false; };
(window as any).w = { s, n, q, deep, mount(scene: string, o: Record<string, any> = {}) {
    document.body.style.margin = "0"; document.documentElement.classList.toggle("dark", !!o.dark);
    const pageBtn = document.createElement("button"); pageBtn.dataset.p = "page"; pageBtn.textContent = "Page"; pageBtn.style.cssText = "position:fixed;right:20px;bottom:20px;width:90px;height:40px"; pageBtn.onclick = () => n.page++; document.body.append(pageBtn);
    const app = document.createElement("div"); app.style.cssText = "display:flex;gap:10px;flex-wrap:wrap";
    const css = "width:560px;height:160px;margin:0;padding:16px;inset:100px auto auto 60px;background:Canvas;color:CanvasText";
    if (o.box === "slot-dialog" || o.box === "slot-popover") {
        // A web component of another kit: the native box is in its shadow root, the page's content is slotted.
        const el = document.createElement("x-kit"); const root = el.attachShadow({ mode: "open" });
        root.innerHTML = o.box === "slot-dialog" ? `<dialog style="${css}"><slot></slot></dialog>` : `<div popover="manual" style="${css}"><slot></slot></div>`;
        const b = root.firstElementChild as any; b.dataset.p = "box"; roots.push(root); el.append(app); document.body.append(el);
        b.tagName === "DIALOG" ? b.showModal() : b.showPopover();
    } else if (o.box === "slot-bar") {
        // A dialog of another kit holds a toolbar of that kit, and the opener is in the toolbar's named slot.
        const el = document.createElement("x-kit"); const root = el.attachShadow({ mode: "open" }); root.innerHTML = `<dialog style="${css}"><slot></slot></dialog>`;
        const bar = document.createElement("x-bar"); const br = bar.attachShadow({ mode: "open" }); br.innerHTML = `<div style="display:flex"><slot name="act"></slot></div>`;
        const b = root.firstElementChild as any; b.dataset.p = "box"; roots.push(root); el.append(bar); document.body.append(el);
        const app2 = document.createElement("div"); app2.style.display = "contents"; document.body.append(app2);
        createApp({ setup: () => () => h(TooltipProvider, { delayDuration: 0 }, () => h(Teleport, { to: bar }, parts(false)[o.only])) }).mount(app2);
        q(o.t)!.slot = "act"; b.showModal(); return;
    } else if (o.box === "slot-trigger") {
        // The trigger is itself the slotted node, in a named slot.
        const el = document.createElement("x-kit"); const root = el.attachShadow({ mode: "open" });
        root.innerHTML = `<dialog style="${css}"><slot name="act"></slot></dialog>`;
        const b = root.firstElementChild as any; b.dataset.p = "box"; roots.push(root); document.body.append(el);
        const only = parts(false)[o.only]; const app2 = document.createElement("div"); app2.style.display = "contents"; document.body.append(app2);
        createApp({ setup: () => () => h(TooltipProvider, { delayDuration: 0 }, () => h(Teleport, { to: el }, parts(false)[o.only])) }).mount(app2);
        void only; const t = q(o.t)!; t.slot = "act"; b.showModal(); return;
    } else if (o.box === "host-full") {
        const el = document.createElement("x-card"); el.style.cssText = css + ";display:block;position:relative"; el.dataset.p = "full";
        const root = el.attachShadow({ mode: "open" }); root.adoptedStyleSheets = [glassSheet()]; root.append(app); roots.push(root); document.body.append(el);
        el.addEventListener("click", () => document.fullscreenElement || el.requestFullscreen());
    } else if (o.box === "host-popover") {
        // A web component shown as a popover itself, glass inside its shadow root, which adopts glass's sheet.
        const el = document.createElement("x-card"); el.style.cssText = css; el.setAttribute("popover", "manual");
        const root = el.attachShadow({ mode: "open" });
        root.adoptedStyleSheets = [glassSheet()]; root.append(app); roots.push(root); document.body.append(el); el.showPopover();
    } else if (o.box) {
        const b = document.createElement(o.box === "dialog" ? "dialog" : "div") as any; b.dataset.p = "box"; b.style.cssText = css; b.append(app); document.body.append(b);
        if (o.box === "dialog") b.showModal(); else if (o.box === "auto" || o.box === "manual") { b.setAttribute("popover", o.box); b.showPopover(); }
    } else { app.style.padding = "60px"; document.body.append(app); }
    createApp({ setup: () => () => h(TooltipProvider, { delayDuration: 0 }, () => (scene === "badge" ? badge() : parts(!!o.kept))) }).mount(app);
},
    /** What a reader sees of `p`: its box, the share of it that is on top, and whether it is glass's plate. */
    seen(p: string) { const el = q(p); if (!el) return { drawn: false }; const r = el.getBoundingClientRect(); const c = getComputedStyle(el);
        const st = new CSSStyleSheet(); st.replaceSync("*{pointer-events:auto!important}"); const rs = roots.map((x) => x as any).concat(el.getRootNode()); for (const x of new Set(rs)) (x as any).adoptedStyleSheets = [...(x as any).adoptedStyleSheets, st];
        let k = 0, m = 0; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { k++; if (inside(el, deep(r.left + ((i + .5) / 8) * r.width, r.top + ((j + .5) / 8) * r.height))) m++; }
        for (const x of new Set(rs)) (x as any).adoptedStyleSheets = (x as any).adoptedStyleSheets.filter((y: any) => y !== st);
        const root = el.getRootNode() as any; return { drawn: r.width > 0, share: r.width ? Math.round((100 * m) / k) : 0, box: [r.x, r.y, r.width, r.height].map(Math.round), radius: c.borderRadius, pos: c.position, shadow: c.boxShadow.slice(0, 24), bg: c.backgroundColor, pad: c.padding, root: root === document ? "document" : root.host.localName, layer: el.closest("[data-slot=overlay-layer]")?.matches(":popover-open") ?? null }; },
};
