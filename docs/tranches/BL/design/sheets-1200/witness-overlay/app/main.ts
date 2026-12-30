// The overlay contract's witness page. One scene at a time, named by `window.w.mount(scene, opts)`.
// Every surface is opened by the page's own state (`w.set`) or by a press, as a site opens it.
import "./app.css";
import { ConfigProvider } from "reka-ui";
import { createApp, h, reactive, ref, type VNode } from "vue";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@glass/components/menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import { ExpandableContainer } from "@glass/components/expandable-container";
import { CommandDialog, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import { Toaster, toast } from "@glass/components/toast";
import { GlassDock, DockControl } from "@glass/components/dock";
import { SortableHandle, SortableItem, SortableList } from "@glass/components/sortable-list";
import { registerShortcut } from "@glass/composables/keyboard";

type Opts = Record<string, any>;
const s = reactive<Record<string, any>>({ sel: false, pop: false, menu: false, tip: false, dlg: false, sheet: false, ec: false, cmd: false, dlg2: false });
const n = reactive({ asked: 0, clicks: 0, esc: 0, key: 0, raw: [] as boolean[] });
let o: Opts = {};
let scope: Document | ShadowRoot = document;

const bind = (k: string) => ({ open: s[k], "onUpdate:open": (v: boolean) => (s[k] = v) });
const btn = (p: string, text = p, extra: Opts = {}) => h("button", { type: "button", "data-p": p, class: "border rounded px-3 py-2", ...extra }, text);
const lines = (k: number, word = "Line") => Array.from({ length: k }, (_, i) => h("p", { class: "text-sm", "data-line": i }, `${word} ${i + 1} of a body`));
const rows = (k: number, C: any) => Array.from({ length: k }, (_, i) => h(C, { value: `v${i}`, "data-row": i }, () => `Row ${i + 1}`));

const sel = (k = 5) => h(Select, { ...bind("sel"), defaultValue: "v1" }, () => [h(SelectTrigger, { "data-p": "selt", class: "w-40", "aria-label": "A choice" }, () => h(SelectValue)), h(SelectContent, { "data-p": "sel", ...(o.gap !== undefined ? { sideOffset: o.gap } : {}) }, () => rows(o.tall ? 40 : k, SelectItem))]);
const pop = (body?: () => any) => h(Popover, { ...bind("pop"), modal: !!o.modalPop }, () => [h(PopoverTrigger, { asChild: true }, () => btn("popt", "Popover")), h(PopoverContent, { "data-p": "pop", ariaLabel: "A panel", ...(o.hold ? { onInteractOutside: (e: Event) => (n.asked++, e.preventDefault()) } : {}), ...(o.gap !== undefined ? { sideOffset: o.gap } : {}) }, body ?? (() => (o.tall ? lines(60) : o.short ? "Popover body" : [h("p", null, "A panel with one sentence in it that is long enough to reach the widest it may be."), btn("popin", "Inside")])))]);
const menu = () => h(DropdownMenu, bind("menu"), () => [h(DropdownMenuTrigger, { asChild: true }, () => btn("menut", "Menu")), h(DropdownMenuContent, { "data-p": "menu" }, () => [...rows(o.tall ? 40 : 5, DropdownMenuItem), o.sub ? h(DropdownMenuSub, { open: true }, () => [h(DropdownMenuSubTrigger, { "data-p": "subt" }, () => "More"), h(DropdownMenuSubContent, { "data-p": "sub" }, () => rows(3, DropdownMenuItem))]) : null])]);
const tip = () => h(Tooltip, bind("tip"), () => [h(TooltipTrigger, { asChild: true }, () => btn("tipt", "Hinted")), h(TooltipContent, { "data-p": "tip" }, () => (o.tall ? lines(60) : "A hint"))]);
// A live Sheet with its button, to open from inside another box.
const live = () => h(Dialog, { ...bind("sheet"), modal: false }, () => [h(DialogTrigger, { asChild: true }, () => btn("sheett", "Sheet")), h(SheetContent, { "data-p": "sheet", side: "right" }, () => [h(DialogTitle, null, () => "Live"), btn("sheetin", "Inside")])]);
const field = () => (o.auto ? h("input", { "data-p": "field", autofocus: true, "aria-label": "A field" }) : null);
const nested = (): VNode[] => (o.inner ?? "").split(",").filter(Boolean).map((k: string) => ({ sel, pop, menu, tip, live })[k as "sel"]());
const dialog = (k = "dlg", p = "dlg", extra?: () => any) =>
    h(Dialog, { ...bind(k), modal: o.modal ?? true }, () => [
        o.noTrigger ? null : h(DialogTrigger, { asChild: true }, () => btn(`${p}t`, "Dialog")),
        h(DialogContent, { "data-p": p, dismiss: o.dismiss, ...(o.cls ? { class: o.cls } : {}) }, () => [
            h(DialogHeader, null, () => [h("i", { "data-p": `${p}head`, style: "display:block;height:1px" }), h(DialogTitle, null, () => "A dialog"), h(DialogDescription, null, () => "Its line.")]),
            ...(extra ? [extra()] : []),
            h("div", { class: "flex gap-2 flex-wrap" }, nested()), field(),
            ...(o.tall ? lines(60) : []),
            h(DialogFooter, null, () => [btn(`${p}in`, "Inside")]),
        ]),
    ]);
const sheet = () =>
    h(Dialog, { ...bind("sheet"), modal: o.modal ?? true }, () => [
        o.noTrigger ? null : h(DialogTrigger, { asChild: true }, () => btn("sheett", "Sheet")),
        h(SheetContent, { "data-p": "sheet", side: o.side ?? "right", ...(o.keep ? { onEscapeKeyDown: (e: Event) => (n.asked++, e.preventDefault()), onInteractOutside: (e: Event) => e.preventDefault() } : {}), ...(o.detents ? { detents: o.detents, detent: o.detents[0] } : {}) }, () => [h(DialogTitle, null, () => "A sheet"), h("div", { class: "flex gap-2 flex-wrap" }, nested()), field(), btn("sheetin", "Inside")]),
    ]);
const ec = () => h("div", { style: "width:320px;height:160px" }, h(ExpandableContainer, { ...bind("ec"), "data-p": "ec" }, { default: () => h("div", { class: "bg-card p-8", style: "height:100%" }, [h("p", { "data-p": "fig" }, "A figure"), ...nested()]) }));
const command = () => h(CommandDialog, { ...bind("cmd") }, () => [h(CommandInput, { placeholder: "Search" }), h(CommandList, null, () => rows(o.tall ? 60 : 5, CommandItem))]);
const dock = () => h(GlassDock, { "data-p": "dock", collapse: false, "aria-label": "Dock" }, () => [h(DockControl, { "aria-label": "One", "data-p": "dc", onClick: () => n.clicks++ }, () => "1"), h(DockControl, { "aria-label": "Two" }, () => "2")]);
const list = () => { const items = ref(["a", "b", "c"]); return h(SortableList as any, { items: items.value, getId: (v: string) => v, onReorder: (v: any) => (items.value = v), "aria-label": "Order" }, () => items.value.map((id) => h(SortableItem, { key: id, id }, () => [h(SortableHandle, null, () => "::"), h("span", { "data-p": `it-${id}` }, `Item ${id}`)]))); };

const scenes: Record<string, () => any> = {
    parts: () => [sel(), pop(), menu(), tip()],
    dialog: () => dialog(),
    sheet: () => sheet(),
    ec: () => ec(),
    command: () => command(),
    // A second Dialog, declared ahead of the first and opened from inside it.
    two: () => [dialog("dlg2", "dlg2"), h(Dialog, bind("dlg"), () => h(DialogContent, { "data-p": "dlg" }, () => [h(DialogTitle, null, () => "First"), btn("open2", "Second", { onClick: () => (s.dlg2 = true) }), btn("swap", "Swap", { onClick: () => ((s.dlg = false), (s.dlg2 = true)) })]))],
    toast: () => [h(Toaster), dialog()],
    // A Sheet the page keeps live, with a modal Dialog opened over it.
    sheetdialog: () => [h(Dialog, { ...bind("sheet"), modal: false }, () => h(SheetContent, { "data-p": "sheet", side: "right" }, () => [h(DialogTitle, null, () => "Live"), btn("sheetin", "Inside")])), dialog()],
    // A Sheet that is not modal, declared on the page and opened from a modal Dialog by state.
    dialogsheet: () => { const both = [h(Dialog, { ...bind("sheet"), modal: false }, () => h(SheetContent, { "data-p": "sheet", side: "right" }, () => [h(DialogTitle, null, () => "Live"), btn("sheetin", "Inside")])), h(Dialog, bind("dlg"), () => h(DialogContent, { "data-p": "dlg" }, () => [h(DialogTitle, null, () => "First"), btn("opens", "Sheet", { onClick: () => (s.sheet = true) })]))]; return o.after ? both.reverse() : both; },
    dock: () => [dock(), o.of === "sheet" ? h(Dialog, { ...bind("sheet"), modal: false }, () => h(SheetContent, { "data-p": "sheet", side: "right" }, () => h(DialogTitle, null, () => "Live"))) : sel()],
    sortable: () => dialog("dlg", "dlg", list),
    ecdialog: () => dialog("dlg", "dlg", ec),
};

const Root = {
    setup() {
        const layer = ref<HTMLElement>();
        const body = () => h(TooltipProvider, { delayDuration: 0 }, () => [
            h("div", { style: `position:relative;padding:${o.pad ?? "120px"};display:flex;gap:16px;flex-wrap:wrap;${o.align ? `justify-content:${o.align}` : ""}` }, scenes[o.scene]()),
            h("div", { style: "padding:24px" }, lines(o.lines ?? 60, "Page line")),
        ]);
        return () => o.shadow
            ? [h(ConfigProvider, layer.value ? { teleportTo: layer.value } : {}, body), h("div", { ref: layer, "data-p": "layer" })]
            : body();
    },
};

const BARE = /(?<=(?:^|[{};,])\s*):root(?=\s*\{|\s*,(?!\s*:host\b))/g;
/** Two open shadow roots, one in the other, the inner adopting glass's sheet, inside a box that
 *  scales, clips and stacks low, under a site's fixed bar: a house's card. */
function shadowHost(): ShadowRoot {
    const scoped: string[] = [], props: string[] = [];
    for (const sheet of [...document.styleSheets]) {
        if ((sheet.ownerNode as HTMLElement | null)?.dataset.site === "") continue;
        for (const rule of [...sheet.cssRules]) (rule.cssText.startsWith("@property") ? props : scoped).push(rule.cssText);
        sheet.disabled = true;
    }
    const doc = new CSSStyleSheet(); doc.replaceSync(props.join("\n")); document.adoptedStyleSheets = [doc];
    const sheet = new CSSStyleSheet(); sheet.replaceSync(scoped.join("\n").replace(BARE, ":root,:host"));
    const outer = document.createElement("div");
    outer.style.cssText = "position:relative;z-index:1;overflow:hidden;transform:translate(20px,20px);width:600px;height:400px";
    document.body.append(outer);
    const mid = document.createElement("div");
    outer.attachShadow({ mode: "open" }).append(mid);
    const root = mid.attachShadow({ mode: "open" });
    root.adoptedStyleSheets = [sheet];
    return root;
}

function mount(scene: string, opts: Opts = {}): void {
    o = { scene, ...opts };
    document.documentElement.classList.toggle("dark", !!o.dark);
    document.documentElement.style.colorScheme = o.dark ? "dark" : "light";
    // The site's own keys: Escape and one letter through glass's registry, and a bare listener.
    registerShortcut("Escape", () => void n.esc++, { allowInInput: true });
    registerShortcut("k", () => void n.key++, { allowInInput: true });
    window.addEventListener("keydown", (e) => e.key === "Escape" && n.raw.push(e.defaultPrevented));
    document.body.style.margin = "0";
    if (o.bar) {
        const bar = document.createElement("div");
        bar.dataset.p = "bar"; bar.style.cssText = "position:fixed;inset:0 0 auto 0;height:64px;background:teal;z-index:9000;pointer-events:auto";
        document.body.append(bar);
    }
    let host: HTMLElement;
    if (o.native) {
        const d = document.createElement("dialog"); d.dataset.p = "native"; d.style.cssText = "width:80vw;height:80vh;max-width:none;max-height:none"; document.body.append(d); d.showModal(); host = document.createElement("div"); d.append(host);
    } else if (o.shadow) {
        scope = shadowHost(); host = document.createElement("div"); host.className = o.dark ? "dark" : ""; scope.append(host);
    } else { host = document.createElement("div"); host.dataset.p = "app"; document.body.append(host); }
    if (o.box) {
        // A small native popover or dialog of the site's own, in the page or in the shadow root.
        const b = document.createElement(o.box === "dialog" ? "dialog" : "div"); b.dataset.p = "box"; b.style.cssText = `width:min(560px,80vw);height:140px;margin:0;padding:16px;inset:100px auto auto 20px;${o.boxStyle ?? ""}`;
        host.append(b); if (o.box === "dialog") (b as HTMLDialogElement).showModal(); else { b.setAttribute("popover", o.box); b.showPopover(); }
        host = document.createElement("div"); b.append(host);
    }
    const site = document.createElement("div"); site.dataset.p = "beside"; site.innerHTML = '<button data-p="besidebtn">Beside</button>'; document.body.append(site);
    const np = document.createElement("div"); np.setAttribute("popover", "manual"); np.dataset.p = "npop"; np.style.cssText = "inset:8px auto auto 8px;margin:0"; np.innerHTML = '<button data-p="npopb">Native</button>'; np.querySelector("button")!.onclick = () => n.clicks++; document.body.append(np);
    if (o.embed) { const f = document.createElement("iframe"); f.dataset.p = "embed"; f.src = "/inner"; f.style.cssText = "position:fixed;left:8px;bottom:8px;width:200px;height:120px"; document.body.append(f); }
    createApp(Root).mount(host);
}

const q = (p: string): HTMLElement | null => (scope.querySelector(`[data-p="${p}"]`) ?? document.querySelector(`[data-p="${p}"]`)) as HTMLElement | null;
function deepHit(x: number, y: number): Element | null {
    let at = document.elementFromPoint(x, y);
    while (at?.shadowRoot) { const next = at.shadowRoot.elementFromPoint(x, y); if (!next || next === at) break; at = next; }
    return at;
}
function deepFocus(): Element | null { let at = document.activeElement; while (at?.shadowRoot?.activeElement) at = at.shadowRoot.activeElement; return at; }
const named = (el: Element | null): string => (el?.closest("[data-p]") as HTMLElement | null)?.dataset.p ?? el?.closest("[data-slot]")?.getAttribute("data-slot") ?? el?.tagName.toLowerCase() ?? "none";
const box = (el: Element | null) => { if (!el) return null; const r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; };
function shadows(value: string): string[] { const out: string[] = []; let d = 0, cur = ""; for (const c of value) { if (c === "(") d++; if (c === ")") d--; if (c === "," && d === 0) { out.push(cur.trim()); cur = ""; } else cur += c; } return [...out, cur.trim()]; }
(window as any).w = {
    mount, s, n, toast, q, box: (p: string) => box(q(p)), named: () => named(deepFocus()),
    set: (k: string, v: boolean) => void (s[k] = v), state: () => ({ ...s }), counts: () => ({ asked: n.asked, clicks: n.clicks, esc: n.esc, key: n.key, raw: [...n.raw] }),
    /** What is painted over `p`, at nine points of it, whatever takes presses: `p` when none is. At a point: what a press there lands on. */
    hit(p: string | [number, number]) {
        if (typeof p !== "string") return named(deepHit(p[0], p[1]));
        const el = q(p), r = box(el); if (!el || !r) return "absent";
        const wrap = el.closest("[data-reka-popper-content-wrapper]") ?? el;
        const all = [wrap, ...wrap.querySelectorAll("*")] as HTMLElement[]; const was = all.map((e) => [e.style.getPropertyValue("pointer-events"), e.style.getPropertyPriority("pointer-events")]);
        const roots: (Document | ShadowRoot)[] = [document]; for (let at: Node = el.getRootNode(); at instanceof ShadowRoot; at = at.host.getRootNode()) roots.push(at);
        const styles = roots.map((root) => { const t = document.createElement("style"); t.textContent = "*{pointer-events:auto!important}"; (root === document ? document.head : root).append(t); return t; });
        all.forEach((e) => e.style.setProperty("pointer-events", "auto", "important"));
        let out = p;
        for (const fx of [0.15, 0.5, 0.85]) for (const fy of [0.15, 0.5, 0.85]) {
            const x = Math.max(0, r.l) + (Math.min(innerWidth, r.r) - Math.max(0, r.l)) * fx, y = Math.max(0, r.t) + (Math.min(innerHeight, r.b) - Math.max(0, r.t)) * fy;
            const at = deepHit(x, y); if (out === p && !(at && wrap.contains(at))) out = named(at) + "!";
        }
        styles.forEach((t) => t.remove()); all.forEach((e, k) => { e.style.removeProperty("pointer-events"); if (was[k]![0]) e.style.setProperty("pointer-events", was[k]![0]!, was[k]![1]); });
        return out;
    },
    inside: (host: string, p: string) => { let at: Node | null = q(p); const h0 = q(host); while (at) { if (at === h0) return true; at = at.parentNode ?? (at as ShadowRoot).host ?? null; } return false; },
    css: (p: string, prop: string) => getComputedStyle(q(p)!).getPropertyValue(prop),
    z: (p: string) => { const el = q(p)!; return getComputedStyle(el.closest("[data-reka-popper-content-wrapper]") ?? el).zIndex; },
    top: (p: string) => { let at: Element | null = q(p); while (at) { if (at.matches(":popover-open")) return true; at = at.parentElement; } return false; },
    /** Outer casts: every layer that is neither inset nor the hairline with no offset and no blur. */
    casts(p: string) { const v = getComputedStyle(q(p)!).boxShadow; const all = shadows(v); const strip = (x: string) => x.replace(/^(?:color|oklch|oklab|rgba?|hsla?|lab|lch)\([^)]*\)\s*/, ""); const outer = all.filter((x) => !/\binset\b/.test(x) && !/^0px 0px 0px /.test(strip(x)) && !/[,/ ]0\)/.test(x.match(/^[a-z]+\([^)]*\)/)?.[0] ?? "")); return { value: v, total: all.length, outer: outer.length }; },
    scrolls: (p: string) => { const el = q(p)!; return [el, ...el.querySelectorAll("*")].filter((e) => e.scrollHeight > e.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(e).overflowY)).map(named); },
    hidden: () => [...document.body.children].filter((e) => e.getAttribute("aria-hidden") === "true").map((e) => (e as HTMLElement).dataset.p ?? e.tagName.toLowerCase()).sort(),
    toastWithField: () => void toast({ title: "Undo?", duration: 1e9, action: h("button", { type: "button", "data-p": "toastbtn", autofocus: true }, "Undo") as any }),
    layers: () => [...new Set([document, scope])].flatMap((r) => [...r.querySelectorAll('[data-slot="overlay-layer"][popover]')]).length,
    inert: () => document.querySelectorAll("[inert]").length,
};
