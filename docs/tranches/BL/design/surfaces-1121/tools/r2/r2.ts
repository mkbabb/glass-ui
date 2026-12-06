// The 11.2.1 surfaces lane, round 2: one page, one case per load (`?case=`). Imports are
// relative to the tree's `src/`. Each case leaves its readings on `window.__read()`.
//   floor        a detached Configurator in a column (host=, width=, margins=1 for 16 px
//                inline margins); host is block, column (a stretching flex column, as
//                fourier's workspace is), row, grid (an implicit track), fr (a `1fr`
//                track), rowsib (a flex row beside a wide sibling) or gridsib (an `auto`
//                track beside a `1fr` one holding a wide sibling); cand=max adds the
//                candidate `max-inline-size: 100%` to the tree's own rules
//   shrink-lost  a stuck CardHeader mounted with `shrink`, which then loses it
//   two-line     the stuck shrinking header with a title on two lines (size=sm for a
//                small card)
//   tier         a glass rung inside Card's opaque tier (a Card with surface="opaque")
//   print        a page of text, a heading, a Card and a glass plate (dark=1 for the
//                dark theme), read under print emulation
import "../../demo/demo.css";
import { createApp, h, nextTick, ref } from "vue";
import Card from "../../src/components/card/Card.vue";
import CardHeader from "../../src/components/card/CardHeader.vue";
import CardTitle from "../../src/components/card/CardTitle.vue";
import CardContent from "../../src/components/card/CardContent.vue";
import Configurator from "../../src/components/configurator/Configurator.vue";

const params = new URLSearchParams(location.search);
const kase = params.get("case") ?? "floor";
if (params.get("dark") === "1") document.documentElement.classList.add("dark");
document.body.style.cssText = "margin:0;min-height:100vh;background:var(--background)";
const read: Record<string, unknown> = {};
(window as any).__read = () => read;
const style = (text: string) => document.head.append(Object.assign(document.createElement("style"), { textContent: text }));
style(".r2-margins { margin-inline: 16px; }");
if (params.get("cand") === "max") style(".configurator-shell { max-inline-size: 100%; }");
const app = document.getElementById("app")!;

/* Scroll listeners on the document and the window, counted from before any component mounts. */
const listens = { document: 0, window: 0 };
const addEL = EventTarget.prototype.addEventListener;
EventTarget.prototype.addEventListener = function (this: EventTarget, type: string, fn: any, opts?: any) {
    if (type === "scroll" && this === document) listens.document++;
    if (type === "scroll" && this === window) listens.window++;
    return addEL.call(this, type, fn, opts);
} as typeof EventTarget.prototype.addEventListener;
read.listens = listens;

if (kase === "floor") {
    const width = Number(params.get("width") ?? 288);
    const host = params.get("host") ?? "row";
    const layout: Record<string, string> = {
        block: "",
        column: "display:flex;flex-direction:column",
        row: "display:flex",
        grid: "display:grid",
        fr: "display:grid;grid-template-columns:1fr",
        rowsib: "display:flex",
        gridsib: "display:grid;grid-template-columns:auto 1fr",
    };
    const sibling = host === "rowsib" || host === "gridsib";
    createApp({
        render: () =>
            h("main", { style: "padding:0" }, [
                h("div", { "data-testid": "column", style: `width:${width}px;${layout[host]}` }, [
                    h(
                        Configurator,
                        { layout: "detached", class: params.get("margins") === "1" ? "r2-margins" : "" },
                        { stage: () => h("div", { style: "height:120px" }, "Stage"), default: () => h("p", "Controls") },
                    ),
                    sibling ? h("div", { style: "flex:1 1 auto;min-width:0" }, [h("div", { style: "width:1000px;height:8px" })]) : null,
                ]),
            ]),
    }).mount(app);
}

if (kase === "shrink-lost") {
    const shrink = ref(true);
    (window as any).__unshrink = () => (shrink.value = false);
    const rows = Array.from({ length: 40 }, (_, i) => h("p", { style: "margin:0;padding:6px 0" }, `Row ${i + 1}`));
    createApp({
        render: () =>
            h("main", { style: "padding:24px;max-width:520px" }, [
                h(Card, { style: "height:320px;display:flex;flex-direction:column" }, () =>
                    h("div", { class: "card-scroll-host", "data-testid": "host", style: "flex:1;min-height:0" }, [
                        h(CardHeader, { shrink: shrink.value, "data-testid": "head", style: "position:sticky;top:0;z-index:1" }, () =>
                            h(CardTitle, () => "Readings"),
                        ),
                        h(CardContent, () => rows),
                    ]),
                ),
            ]),
    }).mount(app);
}

if (kase === "two-line") {
    const rows = Array.from({ length: 60 }, (_, i) => h("p", { style: `margin:0;padding:${6 + (i % 3) * 4}px 0` }, `Row ${i + 1}`));
    createApp({
        render: () =>
            h("main", { style: "padding:24px;max-width:300px" }, [
                h(Card, { size: params.get("size") ?? undefined, style: "height:360px;display:flex;flex-direction:column" }, () =>
                    h("div", { class: "card-scroll-host", "data-testid": "host", style: "flex:1;min-height:0" }, [
                        h(CardHeader, { shrink: true, "data-testid": "head", style: "position:sticky;top:0;z-index:1" }, () => [
                            h(CardTitle, () => "Readings for the week"),
                            h("p", { "data-slot": "card-description" }, "Every reading this week"),
                        ]),
                        h(CardContent, () => rows),
                    ]),
                ),
            ]),
    }).mount(app);
}

if (kase === "tier") {
    createApp({
        render: () =>
            h("main", { style: "padding:24px" }, [
                h(Card, { surface: "opaque", "data-testid": "card" }, () =>
                    h(CardContent, () => h("div", { class: "glass-floating", "data-testid": "rung", style: "height:60px;border-radius:16px" })),
                ),
            ]),
    }).mount(app);
}

if (kase === "print") {
    createApp({
        render: () =>
            h("main", { style: "padding:24px;display:grid;gap:16px;max-width:520px" }, [
                h("h1", { class: "text-heading", "data-testid": "heading" }, "Readings for the week"),
                h("p", { class: "text-body", "data-testid": "body" }, "Every reading this week, as it was taken."),
                h(Card, { "data-testid": "card" }, () => h(CardContent, () => h("p", { "data-testid": "card-text" }, "A card's line."))),
                h("div", { class: "glass-floating", "data-testid": "plate", style: "padding:16px;border-radius:16px" }, "A plate's line."),
            ]),
    }).mount(app);
}

nextTick(() => (read.ready = true));
