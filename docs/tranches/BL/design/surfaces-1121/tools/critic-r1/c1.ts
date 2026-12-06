// The surfaces-1121 critic, round 1: one page, one case per load (`?case=`). Imports are
// relative to the tree's `src/`. Each case leaves its readings on `window.__read()`.
//   narrow       a detached Configurator in a column narrower than 20rem: a flex row, a
//                grid with an auto track, a `1fr` track, a block column (host=), with or
//                without 16 px margins (margins=1)
//   shrink-late  a CardHeader mounted without `shrink`, given `shrink` after mount
//   two-line     the stuck shrinking header with a title that wraps to two lines
//   option       a selectable Card focused from the keyboard, and a resting Card whose
//                button is focused from the keyboard
//   opaque       the lane's opaque case, read again here in dark (dark=1)
import "../../demo/demo.css";
import { createApp, h, nextTick, ref } from "vue";
import Card from "../../src/components/card/Card.vue";
import CardHeader from "../../src/components/card/CardHeader.vue";
import CardTitle from "../../src/components/card/CardTitle.vue";
import CardContent from "../../src/components/card/CardContent.vue";
import Configurator from "../../src/components/configurator/Configurator.vue";

const params = new URLSearchParams(location.search);
const kase = params.get("case") ?? "narrow";
if (params.get("dark") === "1") document.documentElement.classList.add("dark");
document.body.style.cssText = "margin:0;min-height:100vh;background:var(--background)";
const read: Record<string, unknown> = {};
(window as any).__read = () => read;
document.head.append(Object.assign(document.createElement("style"), { textContent: ".c1-margins { margin-inline: 16px; }" }));
/* fix=1: the probe of a candidate floor, a max of the column beside the cure's intrinsic floor. */
if (params.get("fix") === "1")
    document.head.append(Object.assign(document.createElement("style"), { textContent: ".configurator-shell { max-inline-size: 100%; }" }));
const app = document.getElementById("app")!;

if (kase === "narrow") {
    const width = Number(params.get("width") ?? 288);
    const host = params.get("host") ?? "row";
    const style =
        host === "row" ? "display:flex"
        : host === "grid" ? "display:grid"
        : host === "fr" ? "display:grid;grid-template-columns:1fr"
        : host === "column" ? "display:flex;flex-direction:column"
        : host === "rowsib" ? "display:flex"
        : "";
    createApp({
        render: () =>
            h("main", { style: "padding:0" }, [
                h("div", { "data-testid": "column", style: `width:${width}px;${style}` }, [
                    h(
                        Configurator,
                        { layout: "detached", class: params.get("margins") === "1" ? "c1-margins" : "" },
                        { stage: () => h("div", { style: "height:120px" }, "Stage"), default: () => h("p", "Controls") },
                    ),
                    host === "rowsib" ? h("div", { style: "flex:1 1 auto;min-width:0" }, [h("div", { style: "width:1000px;height:8px" })]) : null,
                ]),
            ]),
    }).mount(app);
}

if (kase === "shrink-late") {
    const shrink = ref(false);
    (window as any).__shrink = () => (shrink.value = true);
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
                h(Card, { style: "height:360px;display:flex;flex-direction:column" }, () =>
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

if (kase === "option") {
    createApp({
        render: () =>
            h("main", { style: "padding:24px;display:grid;gap:16px;max-width:420px" }, [
                h("button", { "data-testid": "start" }, "Start"),
                h(Card, { "data-testid": "option", selected: false }, () => h(CardContent, () => "Option")),
                h(Card, { "data-testid": "rest" }, () => h(CardContent, () => h("button", { "data-testid": "press" }, "Press"))),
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
                h("div", { "data-surface": "opaque", style: "padding:8px" }, [
                    h("div", { class: "glass-floating", "data-testid": "undersurface", style: "height:60px;border-radius:16px" }),
                ]),
                h(
                    Configurator,
                    { layout: "detached", class: "glass-opaque", style: "height:320px" },
                    { stage: () => h("div", { style: "height:160px" }, "Stage"), default: () => h("p", "Controls") },
                ),
            ]),
    }).mount(app);
}

nextTick(() => (read.ready = true));
