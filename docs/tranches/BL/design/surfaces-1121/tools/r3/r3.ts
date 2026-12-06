// The 11.2.1 surfaces lane, round 3: one page, one case per load (`?case=`). Imports are
// relative to the tree's `src/`. Each case leaves its readings on `window.__read()`.
//   stretch  fourier's gallery card: an opaque Card whose one action is a button stretched
//            over it; site=1 adds the one rule the fourier note gives
//   layer    a ConfiguratorLayer with a long label, a mono sub-label and an action, in a
//            column (width=)
//   row      a ConfiguratorRow with a label, a sub-label, a mono token name and its reset,
//            in a column (width=)
//   easing   an EasingPicker in a column (width=), its literal the copy control
import "../../demo/demo.css";
import { createApp, h, nextTick } from "vue";
import Card from "../../src/components/card/Card.vue";
import CardContent from "../../src/components/card/CardContent.vue";
import Configurator from "../../src/components/configurator/Configurator.vue";
import ConfiguratorLayer from "../../src/components/configurator/ConfiguratorLayer.vue";
import ConfiguratorRow from "../../src/components/configurator/ConfiguratorRow.vue";
import EasingPicker from "../../src/components/easing/EasingPicker.vue";
import Button from "../../src/components/button/Button.vue";

const params = new URLSearchParams(location.search);
const kase = params.get("case") ?? "stretch";
if (params.get("dark") === "1") document.documentElement.classList.add("dark");
document.body.style.cssText = "margin:0;min-height:100vh;background:var(--background)";
const read: Record<string, unknown> = {};
(window as any).__read = () => read;
const style = (text: string) => document.head.append(Object.assign(document.createElement("style"), { textContent: text }));
const app = document.getElementById("app")!;
const width = Number(params.get("width") ?? 320);

if (kase === "stretch") {
    style(
        ".r3-open{display:flex;flex-direction:column;gap:8px;text-align:start;background:none;border:0;padding:0;font:inherit;color:inherit}" +
            ".r3-open::after{content:'';position:absolute;inset:0;border-radius:inherit}" +
            ".r3-media{display:block;aspect-ratio:4/3;background:linear-gradient(135deg,#c33,#36c)}",
    );
    // The fourier note's rule, as fourier would write it: unlayered, in the site's sheet.
    if (params.get("site") === "1") style(".r3-card:has(.r3-open:focus-visible) { --card-cast-rung: var(--glass-shadow-floating); }");
    createApp({
        render: () =>
            h("main", { style: "padding:24px;max-width:320px" }, [
                h(Card, { surface: "opaque", class: "r3-card", "data-testid": "card", style: "position:relative" }, () =>
                    h(CardContent, () =>
                        h("button", { type: "button", class: "r3-open", "data-testid": "open" }, [h("span", { class: "r3-media" }), h("span", "Augustin-Louis Cauchy")]),
                    ),
                ),
            ]),
    }).mount(app);
}

if (kase === "layer") {
    createApp({
        render: () =>
            h("main", { style: "padding:16px" }, [
                h("div", { "data-testid": "column", style: `width:${width}px` }, [
                    h(Configurator, null, () => [
                        h(
                            ConfiguratorLayer,
                            { label: params.get("label") ?? "Spring Keyframes", sub: params.get("sub") ?? "--keyframes-spring-stiffness", "data-testid": "layer" },
                            {
                                actions: () => h(Button, { size: "sm", "data-testid": "action" }, () => "To keyframes"),
                                default: () => h("p", "Body"),
                            },
                        ),
                    ]),
                ]),
            ]),
    }).mount(app);
}

if (kase === "row") {
    createApp({
        render: () =>
            h("main", { style: "padding:16px" }, [
                h("div", { "data-testid": "column", style: `width:${width}px` }, [
                    h(
                        ConfiguratorRow,
                        { label: "Stiffness of the spring", sub: "per frame", name: "--keyframes-spring-stiffness", canReset: true, "data-testid": "row" },
                        () => h("input", { "aria-label": "Stiffness", style: "width:100%" }),
                    ),
                ]),
            ]),
    }).mount(app);
}

if (kase === "easing") {
    createApp({
        render: () =>
            h("main", { style: "padding:16px" }, [
                h("div", { "data-testid": "column", style: `width:${width}px` }, [
                    h(EasingPicker, { initial: { mode: "bezier", points: [0.175, 0.885, 0.32, 1.275] } as any }),
                ]),
            ]),
    }).mount(app);
}

nextTick(() => (read.ready = true));
