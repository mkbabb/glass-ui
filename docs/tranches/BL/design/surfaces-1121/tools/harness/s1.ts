// The 11.2.1 surfaces lane, round 1: one page, one case per load (`?case=`). Imports are
// relative to the tree's `src/`. Each case leaves its readings on `window.__read()`.
//   focus-outside   a non-modal Dialog (kind=dialog) or bottom Sheet (kind=sheet); the
//                   person moves focus to a field outside it, which dismisses it
//   card-listen     four CardHeaders without `shrink` and one with it, in a scroll host;
//                   counts the scroll listeners added to the document and to the host
//   card-anchor     a `.card-scroll-host` with a shrinking header and rows under it
//   shell-floor     a detached Configurator with an 8 px inline margin, in a column
//                   329 px wide (fourier's case: 313 px of room once the margins are out)
//   toast           a Toaster at `bottom-right` with one toast
//   truncate        a heading on the display ladder that also wears `truncate`
//   opaque          glass rungs at level 0: `.glass-opaque` on the rung, under it, and a
//                   detached Configurator wearing it (fourier's studio)
//   card-press      a resting Card with a field and a button in it, and a selectable Card
import "../../demo/demo.css";
import { createApp, h, nextTick, ref } from "vue";
import { DialogTrigger } from "reka-ui";
import Dialog from "../../src/components/dialog/Dialog.vue";
import DialogContent from "../../src/components/dialog/DialogContent.vue";
import DialogTitle from "../../src/components/dialog/DialogTitle.vue";
import SheetContent from "../../src/components/sheet/SheetContent.vue";
import Card from "../../src/components/card/Card.vue";
import CardHeader from "../../src/components/card/CardHeader.vue";
import CardTitle from "../../src/components/card/CardTitle.vue";
import CardContent from "../../src/components/card/CardContent.vue";
import Configurator from "../../src/components/configurator/Configurator.vue";
import Toaster from "../../src/components/toast/Toaster.vue";
import { toast } from "../../src/components/toast/use-toast";

const params = new URLSearchParams(location.search);
const kase = params.get("case") ?? "focus-outside";
const kind = params.get("kind") ?? "dialog";
if (params.get("dark") === "1") document.documentElement.classList.add("dark");
document.body.style.cssText = "margin:0;min-height:100vh;background:var(--background)";

const read: Record<string, unknown> = {};
(window as any).__read = () => read;

/* Scroll listeners, counted by target, from before any component mounts. */
const listens = { document: 0, window: 0, host: 0 };
const addEL = EventTarget.prototype.addEventListener;
EventTarget.prototype.addEventListener = function (this: EventTarget, type: string, fn: any, opts?: any) {
    if (type === "scroll") {
        if (this === document) listens.document++;
        else if (this === window) listens.window++;
        else if (this instanceof HTMLElement && this.classList.contains("card-scroll-host")) listens.host++;
    }
    return addEL.call(this, type, fn, opts);
} as typeof EventTarget.prototype.addEventListener;
read.listens = listens;

const app = document.getElementById("app")!;
/* The harness's own rules, written here so no content scan decides whether they exist. */
document.head.append(Object.assign(document.createElement("style"), { textContent: ".s1-margins { margin-inline: 16px; }" }));

function where(): string {
    const a = document.activeElement as HTMLElement | null;
    if (!a || a === document.body) return "body";
    return a.dataset.testid ?? a.tagName.toLowerCase();
}

if (kase === "focus-outside") {
    const open = ref(false);
    (window as any).__where = where;
    (window as any).__mounted = () => !!document.querySelector(`[data-slot="${kind}-content"]`);
    createApp({
        render: () =>
            h("main", { style: "padding:24px;display:flex;flex-direction:column;gap:16px;align-items:flex-start" }, [
                h(Dialog, { open: open.value, modal: params.get("modal") === "1", "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
                    h(DialogTrigger, { "data-testid": "opener", style: "padding:8px 12px" }, () => "Open"),
                    h(
                        kind === "sheet" ? SheetContent : DialogContent,
                        kind === "sheet" ? { side: "bottom" } : {},
                        () => [h(DialogTitle, () => "People"), h("input", { "data-testid": "inner", "aria-label": "Inner" })],
                    ),
                ]),
                h("input", { "data-testid": "outside", "aria-label": "Outside", style: "margin-top:24px" }),
            ]),
    }).mount(app);
}

if (kase === "card-listen") {
    const rows = Array.from({ length: 40 }, (_, i) => h("p", { style: "margin:0;padding:6px 0" }, `Row ${i + 1}`));
    createApp({
        render: () =>
            h("main", { style: "padding:24px;display:grid;gap:16px;max-width:520px" }, [
                ...[1, 2, 3, 4].map((n) =>
                    h(Card, { "data-testid": `plain-${n}` }, () => [h(CardHeader, () => h(CardTitle, () => `Card ${n}`)), h(CardContent, () => "Body")]),
                ),
                h(Card, { "data-testid": "shrinking", style: "height:320px;display:flex;flex-direction:column" }, () =>
                    h("div", { class: "card-scroll-host", "data-testid": "host", style: "flex:1;min-height:0" }, [
                        h(CardHeader, { shrink: true, "data-testid": "head" }, () => h(CardTitle, () => "Shrinking")),
                        h(CardContent, () => rows),
                    ]),
                ),
            ]),
    }).mount(app);
}

if (kase === "card-anchor") {
    /* Rows of mixed height under the header, as a real list has; the host is the
       scroller the header condenses against. */
    const rows = Array.from({ length: 60 }, (_, i) =>
        h("p", { "data-row": i, style: `margin:0;padding:${6 + (i % 3) * 4}px 0` }, `Row ${i + 1}`),
    );
    createApp({
        render: () =>
            h("main", { style: "padding:24px;max-width:520px" }, [
                h(Card, { style: "height:360px;display:flex;flex-direction:column" }, () =>
                    h("div", { class: "card-scroll-host", "data-testid": "host", style: "flex:1;min-height:0" }, [
                        /* Stuck to its host, as the prop's own note has it and as value.js's
                           pane header sits. */
                        h(CardHeader, { shrink: true, "data-testid": "head", style: "position:sticky;top:0;z-index:1" }, () => [
                            h(CardTitle, () => "Readings"),
                            h("p", { "data-slot": "card-description" }, "Every reading this week"),
                        ]),
                        h(CardContent, () => rows),
                    ]),
                ),
            ]),
    }).mount(app);
}

if (kase === "shell-floor") {
    /* fourier's case: the studio's own 16 px margins in a 345 px column leave it 313. The
       hosts: a block column, a flex column that centres its child, and a flex row beside a
       wide sibling (the two places the floor exists for). */
    const width = Number(params.get("width") ?? 345);
    const host = params.get("host") ?? "block";
    const style =
        host === "center" ? "display:flex;flex-direction:column;align-items:center"
        : host === "row" ? "display:flex"
        : "";
    createApp({
        render: () =>
            h("main", { style: "padding:0" }, [
                h("div", { "data-testid": "column", style: `width:${width}px;${style}` }, [
                    h(
                        Configurator,
                        { layout: "detached", class: "glass-opaque s1-margins" },
                        { stage: () => h("div", { style: "height:120px" }, "Stage"), default: () => h("p", "Controls") },
                    ),
                    host === "row" ? h("div", { style: "flex:1 1 auto;min-width:0" }, [h("div", { style: "width:1000px;height:8px" })]) : null,
                ]),
            ]),
    }).mount(app);
}

if (kase === "toast") {
    createApp({ render: () => h(Toaster, { position: (params.get("position") ?? "bottom-right") as any }) }).mount(app);
    nextTick(() => toast({ title: "Saved", description: "Your changes are saved." }));
}

if (kase === "truncate") {
    createApp({
        render: () =>
            h("main", { style: "padding:24px" }, [
                h("h2", { class: "text-display-4 truncate", "data-testid": "head", style: "width:240px" }, "A heading far longer than its box"),
                h("h2", { class: "text-display-4", "data-testid": "line", style: "width:240px" }, "One"),
            ]),
    }).mount(app);
}

if (kase === "opaque") {
    createApp({
        render: () =>
            h("main", { style: "padding:24px;display:grid;gap:16px" }, [
                h("div", { class: "glass-floating glass-opaque", "data-testid": "self", style: "height:60px;border-radius:16px" }),
                h("div", { class: "glass-opaque", style: "padding:8px" }, [
                    h("div", { class: "glass-floating", "data-testid": "under", style: "height:60px;border-radius:16px" }),
                ]),
                h("div", { class: "glass-floating", "data-testid": "live", style: "height:60px;border-radius:16px" }),
                h(
                    Configurator,
                    { layout: "detached", class: "glass-opaque", "data-testid": "studio", style: "height:320px" },
                    { stage: () => h("div", { style: "height:160px" }, "Stage"), default: () => h("p", "Controls") },
                ),
            ]),
    }).mount(app);
}

if (kase === "card-press") {
    createApp({
        render: () =>
            h("main", { style: "padding:24px;display:grid;gap:16px;max-width:420px" }, [
                h(Card, { "data-testid": "rest" }, () => [
                    h(CardHeader, () => h(CardTitle, () => "Resting")),
                    h(CardContent, () => [
                        h("input", { "data-testid": "field", "aria-label": "Field" }),
                        h("button", { "data-testid": "press", style: "padding:8px" }, "Press"),
                    ]),
                ]),
                h(Card, { "data-testid": "option", selected: false }, () => h(CardContent, () => "Option")),
            ]),
    }).mount(app);
}

read.ready = true;
