// The surfaces-1121 critic, round 2: one page, one case per load (`?case=`). Imports are
// relative to the tree's `src/`. Each case leaves its readings on `window.__read()`.
//   stretch     fourier's gallery card: a Card (surface=opaque or glass) whose one action is
//               a button stretched over it, with a thumbnail; the button takes keyboard focus
//   inside      rungs and glass pieces inside a `.glass-opaque` plate and inside Card's
//               opaque tier: a plain rung, a deep rung, a search bar and a capsule track
//   reverse     the stuck two-line header condensing, then released a few frames later
//   toggle      a shrinking header whose `shrink` is turned off and on twice
//   nowrap      a `text-body` and a `text-heading` line inside a `white-space: nowrap` box
//   menu-close  a Dialog (modal=1 or not) holding a menu whose item closes the Dialog
import "../../demo/demo.css";
import { createApp, h, nextTick, ref } from "vue";
import { DialogTrigger } from "reka-ui";
import Dialog from "../../src/components/dialog/Dialog.vue";
import DialogContent from "../../src/components/dialog/DialogContent.vue";
import DialogTitle from "../../src/components/dialog/DialogTitle.vue";
import DropdownMenu from "../../src/components/menu/DropdownMenu.vue";
import DropdownMenuTrigger from "../../src/components/menu/DropdownMenuTrigger.vue";
import DropdownMenuContent from "../../src/components/menu/DropdownMenuContent.vue";
import DropdownMenuItem from "../../src/components/menu/DropdownMenuItem.vue";
import Card from "../../src/components/card/Card.vue";
import CardHeader from "../../src/components/card/CardHeader.vue";
import CardTitle from "../../src/components/card/CardTitle.vue";
import CardContent from "../../src/components/card/CardContent.vue";

const params = new URLSearchParams(location.search);
const kase = params.get("case") ?? "stretch";
if (params.get("dark") === "1") document.documentElement.classList.add("dark");
document.body.style.cssText = "margin:0;min-height:100vh;background:var(--background)";
const read: Record<string, unknown> = {};
(window as any).__read = () => read;
const style = (text: string) => document.head.append(Object.assign(document.createElement("style"), { textContent: text }));
const app = document.getElementById("app")!;

/* Scroll listeners on a card scroll host, added and removed, from before any mount. */
const host = { add: 0, remove: 0, document: 0 };
const addEL = EventTarget.prototype.addEventListener;
const removeEL = EventTarget.prototype.removeEventListener;
const isHost = (t: EventTarget) => t instanceof HTMLElement && t.classList.contains("card-scroll-host");
EventTarget.prototype.addEventListener = function (this: EventTarget, type: string, fn: any, opts?: any) {
    if (type === "scroll" && isHost(this)) host.add++;
    if (type === "scroll" && (this === document || this === window)) host.document++;
    return addEL.call(this, type, fn, opts);
} as typeof EventTarget.prototype.addEventListener;
EventTarget.prototype.removeEventListener = function (this: EventTarget, type: string, fn: any, opts?: any) {
    if (type === "scroll" && isHost(this)) host.remove++;
    return removeEL.call(this, type, fn, opts);
} as typeof EventTarget.prototype.removeEventListener;
read.host = host;

if (kase === "stretch") {
    style(
        ".c2-open{display:flex;flex-direction:column;gap:8px;text-align:start;background:none;border:0;padding:0;font:inherit;color:inherit}" +
            ".c2-open::after{content:'';position:absolute;inset:0;border-radius:inherit}" +
            ".c2-media{display:block;aspect-ratio:4/3;background:linear-gradient(135deg,#c33,#36c)}",
    );
    createApp({
        render: () =>
            h("main", { style: "padding:24px;max-width:320px" }, [
                h(Card, { surface: params.get("surface") ?? "opaque", "data-testid": "card", style: "position:relative" }, () =>
                    h(CardContent, () =>
                        h("button", { type: "button", class: "c2-open", "data-testid": "open" }, [h("span", { class: "c2-media" }), h("span", "Augustin-Louis Cauchy")]),
                    ),
                ),
            ]),
    }).mount(app);
}

if (kase === "inside") {
    const pieces = () => [
        h("div", { class: "glass-floating", "data-testid": "plain", style: "height:40px;border-radius:12px" }),
        h("div", { class: "glass-floating glass-deep", "data-testid": "deep", style: "height:40px;border-radius:12px" }),
        h("div", { class: "input-bar", "data-testid": "search" }, [h("input", { "aria-label": "Search" })]),
        h("div", { class: "glass-capsule-track", "data-testid": "track", style: "height:32px;border-radius:16px" }),
        h("input", { class: "field-control", "data-testid": "field", "aria-label": "Field" }),
        h("div", { class: "control-surface", "data-testid": "control", style: "height:36px" }),
        h("div", { class: "input-pill", "data-testid": "pill" }),
    ];
    createApp({
        render: () =>
            h("main", { style: "padding:24px;display:grid;gap:16px;max-width:420px" }, [
                h("div", { class: "glass-floating glass-opaque", "data-testid": "opaque", style: "padding:16px;display:grid;gap:8px;border-radius:16px" }, pieces()),
                h(Card, { surface: "opaque", "data-testid": "tier" }, () => h(CardContent, () => h("div", { style: "display:grid;gap:8px" }, pieces()))),
            ]),
    }).mount(app);
}

if (kase === "reverse" || kase === "toggle") {
    const shrink = ref(true);
    (window as any).__shrink = (v: boolean) => (shrink.value = v);
    const rows = Array.from({ length: 60 }, (_, i) => h("p", { style: `margin:0;padding:${6 + (i % 3) * 4}px 0` }, `Row ${i + 1}`));
    createApp({
        render: () =>
            h("main", { style: "padding:24px;max-width:300px" }, [
                h(Card, { style: "height:360px;display:flex;flex-direction:column" }, () =>
                    h("div", { class: "card-scroll-host", "data-testid": "host", style: "flex:1;min-height:0" }, [
                        h(CardHeader, { shrink: shrink.value, "data-testid": "head", style: "position:sticky;top:0;z-index:1" }, () => [
                            h(CardTitle, () => "Readings for the week"),
                            h("p", { "data-slot": "card-description" }, "Every reading this week"),
                        ]),
                        h(CardContent, () => rows),
                    ]),
                ),
            ]),
    }).mount(app);
}

if (kase === "nowrap") {
    const words = "Every reading this week, as it was taken, in the order it came in from the field";
    createApp({
        render: () =>
            h("main", { style: "padding:24px" }, [
                h("div", { style: "white-space:nowrap;width:200px;overflow:hidden" }, [
                    h("p", { class: "text-body", "data-testid": "body", style: "margin:0" }, words),
                    h("h2", { class: "text-heading", "data-testid": "heading", style: "margin:0" }, words),
                ]),
            ]),
    }).mount(app);
}

if (kase === "menu-close") {
    const open = ref(false);
    (window as any).__where = () => {
        const a = document.activeElement as HTMLElement | null;
        if (!a || a === document.body) return "body";
        return a.dataset.testid ?? a.getAttribute("role") ?? a.tagName.toLowerCase();
    };
    createApp({
        render: () =>
            h("main", { style: "padding:24px" }, [
                h(Dialog, { open: open.value, modal: params.get("modal") === "1", "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
                    h(DialogTrigger, { "data-testid": "opener", style: "padding:8px 12px" }, () => "Open"),
                    h(DialogContent, null, () => [
                        h(DialogTitle, () => "People"),
                        h(DropdownMenu, null, () => [
                            h(DropdownMenuTrigger, { "data-testid": "actions", style: "padding:8px 12px" }, () => "Actions"),
                            h(DropdownMenuContent, null, () =>
                                h(DropdownMenuItem, { "data-testid": "remove", onSelect: () => (open.value = false) }, () => "Remove and close"),
                            ),
                        ]),
                    ]),
                ]),
            ]),
    }).mount(app);
}

if (kase === "floor-a") {
    /* The base floor kept beside the cure's intrinsic size: `min(20rem, 100%)` with
       `contain-intrinsic-inline-size: 20rem` and no max. Written on the cure tree, over
       its own rules. host=block|column|row|grid|fr|rowsib|gridsib, width=, margins=1. */
    style(".configurator-shell { min-inline-size: min(20rem, 100%); max-inline-size: none; contain-intrinsic-inline-size: 20rem; }");
    style(".c2-margins { margin-inline: 16px; }");
    const width = Number(params.get("width") ?? 288);
    const hostKind = params.get("host") ?? "row";
    const layout: Record<string, string> = {
        block: "",
        column: "display:flex;flex-direction:column",
        row: "display:flex",
        grid: "display:grid",
        fr: "display:grid;grid-template-columns:1fr",
        rowsib: "display:flex",
        gridsib: "display:grid;grid-template-columns:auto 1fr",
    };
    const sibling = hostKind === "rowsib" || hostKind === "gridsib";
    import("../../src/components/configurator/Configurator.vue").then(({ default: Configurator }) =>
        createApp({
            render: () =>
                h("main", { style: "padding:0" }, [
                    h("div", { "data-testid": "column", style: `width:${width}px;${layout[hostKind]}` }, [
                        h(
                            Configurator,
                            { layout: "detached", class: params.get("margins") === "1" ? "c2-margins" : "" },
                            { stage: () => h("div", { style: "height:120px" }, "Stage"), default: () => h("p", "Controls") },
                        ),
                        sibling ? h("div", { style: "flex:1 1 auto;min-width:0" }, [h("div", { style: "width:1000px;height:8px" })]) : null,
                    ]),
                ]),
        }).mount(app),
    ).then(() => nextTick(() => (read.ready = true)));
}

if (kase !== "floor-a") nextTick(() => (read.ready = true));
