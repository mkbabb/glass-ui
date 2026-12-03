// The asks' witness page: an in-flow collapsed dock well below the fold, a HandMark in a
// paragraph, and two hosts that set --hm-ink (one a plain colour, one a color-mix).
// It reads glass from the tree's own src, so the same page serves the base and the cure.
import "../demo/demo.css";
import { createApp, defineComponent, h } from "vue";
import GlassDock from "../src/components/dock/GlassDock.vue";
import DockControl from "../src/components/dock/DockControl.vue";
import HandMark from "../src/components/handmark/HandMark.vue";

const big = "font-size: 28px; line-height: 1.5; margin: 0 0 24px";
// `?intent=<ms>` passes the dock a hoverIntent (a tree without the prop takes it as an attribute).
const intent = Number(new URLSearchParams(location.search).get("intent")) || 0;

const App = defineComponent({
    setup() {
        return () =>
            h("main", { style: "padding: 0 24px" }, [
                h("div", { style: "height: 700px" }),
                h("div", { id: "dock-row", style: "display: flex; justify-content: center; padding: 12px 0" }, [
                    h(
                        GlassDock,
                        { id: "dock", collapse: "closed", fitContent: true, collapsedLabel: "Figure tools", "aria-label": "Figure tools", ...(intent ? { hoverIntent: intent } : {}) },
                        {
                            default: () => [1, 2, 3, 4].map((i) => h(DockControl, { "aria-label": `Tool ${i}` }, () => `T${i}`)),
                            collapsed: () => h("span", { style: "padding: 0 12px" }, "Tools"),
                        },
                    ),
                ]),
                h("div", { style: "height: 300px" }),
                h("p", { id: "p-under", style: big }, [
                    "A ",
                    h(HandMark, { id: "hm-under", shape: "underline" }, () => "marked phrase"),
                    " in a paragraph, and a ",
                    h(HandMark, { id: "hm-link", shape: "underline" }, () => h("a", { id: "link", href: "#here" }, "marked link")),
                    ".",
                ]),
                h("p", { id: "p-ink", style: `${big}; --hm-ink: rgb(200, 30, 120)` }, [
                    "Host ",
                    h(HandMark, { id: "hm-ink", shape: "underline" }, () => "ink"),
                    " and ",
                    h(HandMark, { id: "hm-band", shape: "highlight" }, () => "band"),
                ]),
                h("p", { id: "p-mix", style: `${big}; --hm-ink: color-mix(in oklab, rgb(200, 30, 120) 60%, rgb(20, 80, 200))` }, [
                    "Mixed ",
                    h(HandMark, { id: "hm-mix", shape: "underline" }, () => "ink"),
                    " and ",
                    h(HandMark, { id: "hm-mixband", shape: "highlight" }, () => "band"),
                ]),
                h("p", { id: "p-plain", style: big }, [
                    "Page ",
                    h(HandMark, { id: "hm-plain", shape: "underline" }, () => "ink"),
                    " and ",
                    h(HandMark, { id: "hm-plainband", shape: "highlight" }, () => "band"),
                ]),
                h("div", { style: "height: 2600px" }),
            ]);
    },
});

createApp(App).mount("#app");
(window as unknown as { __m1Ready: boolean }).__m1Ready = true;
