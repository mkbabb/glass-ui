// The 11.2.1 surfaces lane, round 3's critic: one page, one case per load (`?case=`).
// Imports are relative to the tree's `src/`. Each case leaves its readings on `window.__read()`.
//   kf      a ConfiguratorLayer standing alone in a column (width=, default 260, the
//           header box of keyframes' side sheet at 844 x 390), label= and sub=, and
//           act= one of bake ("Bake to keyframes" with a glyph, keyframes' Physics header
//           at origin/master), to ("To keyframes", the frame O-138 cites), reel ("Reel"
//           and an icon reset, the Stagger header), icon (one icon button, the matrix
//           header), none. size=sub rebinds the section size to the subheading rung, as
//           keyframes' phone sheet does. fix=1 injects a candidate: the label keeps whole
//           words (`break-word`), its track floors at its min-content, and the actions'
//           track may shrink, so an action wraps its own words first.
//   picker  an EasingPicker in a column (width=), bezier first; the cell switches to
//           Steps and reads the picker's height in both modes.
import "../../demo/demo.css";
import { createApp, h, nextTick } from "vue";
import { Diamond, RotateCcw } from "@lucide/vue";
import ConfiguratorLayer from "../../src/components/configurator/ConfiguratorLayer.vue";
import EasingPicker from "../../src/components/easing/EasingPicker.vue";
import Button from "../../src/components/button/Button.vue";

const params = new URLSearchParams(location.search);
const kase = params.get("case") ?? "kf";
if (params.get("dark") === "1") document.documentElement.classList.add("dark");
document.body.style.cssText = "margin:0;min-height:100vh;background:var(--background)";
const read: Record<string, unknown> = {};
(window as any).__read = () => read;
const style = (text: string) => document.head.append(Object.assign(document.createElement("style"), { textContent: text }));
const app = document.getElementById("app")!;
const width = Number(params.get("width") ?? 260);

if (kase === "kf") {
    if (params.get("fix") === "1")
        style(
            ".configurator-layer-header{grid-template-columns:minmax(min-content,1fr) minmax(0,auto) auto}" +
                ".configurator-layer-heading>.configurator-section-label{overflow-wrap:break-word}",
        );
    const act = params.get("act") ?? "bake";
    const sub = params.get("sub") ?? "";
    const actions = () => {
        if (act === "bake")
            return h(Button, { emphasis: "quiet", size: "sm", "data-testid": "action" }, () => [h(Diamond, { class: "icon-sm", "aria-hidden": "true" }), "Bake to keyframes"]);
        if (act === "to") return h(Button, { emphasis: "quiet", size: "sm", "data-testid": "action" }, () => "To keyframes");
        if (act === "reel")
            return [
                h(Button, { emphasis: "quiet", size: "sm", "data-testid": "action" }, () => "Reel"),
                h(Button, { emphasis: "quiet", size: "sm", iconOnly: true, "aria-label": "Reset" }, () => h(RotateCcw, { "aria-hidden": "true" })),
            ];
        if (act === "icon") return h(Button, { emphasis: "quiet", size: "sm", iconOnly: true, "aria-label": "Reset matrix", "data-testid": "action" }, () => h(RotateCcw, { "aria-hidden": "true" }));
        return [];
    };
    const slots: Record<string, () => unknown> = { default: () => h("p", "Body") };
    if (act !== "none") slots.actions = actions;
    createApp({
        render: () =>
            h("main", { style: "padding:16px" }, [
                h(
                    "div",
                    {
                        "data-testid": "column",
                        style: `width:${width}px` + (params.get("size") === "sub" ? ";--configurator-section-size:var(--type-subheading)" : ""),
                    },
                    [h(ConfiguratorLayer, { label: params.get("label") ?? "Physics", ...(sub ? { sub } : {}), defaultOpen: true }, slots)],
                ),
            ]),
    }).mount(app);
}

if (kase === "picker") {
    createApp({
        render: () =>
            h("main", { style: "padding:16px" }, [
                h("div", { "data-testid": "column", style: `width:${width}px` }, [
                    h(EasingPicker, { initial: { mode: "bezier", points: [0.175, 0.885, 0.32, 1.275] } as any }),
                    h("p", { "data-testid": "below" }, "Below the picker"),
                ]),
            ]),
    }).mount(app);
}

//   kfhide  keyframes' desktop easing sidebar: its rule at EasingSidebar.vue:369 (origin/master
//           fae4b7c4), unscoped, hides the literal chip with `button:has(> code)`.
if (kase === "kfhide") {
    style('.easing-sidebar [data-slot="easing-controls"] > button:has(> code) { display: none; }');
    createApp({
        render: () =>
            h("main", { style: "padding:16px" }, [
                h("div", { class: "easing-sidebar", "data-testid": "column", style: `width:${width}px` }, [
                    h(EasingPicker, { initial: { mode: "bezier", points: [0.175, 0.885, 0.32, 1.275] } as any }),
                ]),
            ]),
    }).mount(app);
}

nextTick(() => (read.ready = true));
