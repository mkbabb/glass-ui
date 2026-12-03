// The round-3 critic's witness page: the lane's page (an in-flow collapsed dock below the
// fold, HandMarks in paragraphs, hosts that set --hm-ink), plus two layouts:
//   ?inner=1   the page sits in its own scroller (100vh, overflow auto), so the dock comes
//              under a resting pointer by an inner scroller's scroll, not the window's;
//   ?late=<ms> the dock is fixed to the screen and mounts <ms> after load (a route that
//              brings a dock in under a resting pointer).
//   ?intent=<ms> passes the dock a hoverIntent.
// It reads glass from the tree's own src, so the same page serves each stack.
import "../demo/demo.css";
import { createApp, defineComponent, h, ref } from "vue";
import GlassDock from "../src/components/dock/GlassDock.vue";
import DockControl from "../src/components/dock/DockControl.vue";
import HandMark from "../src/components/handmark/HandMark.vue";

const q = new URLSearchParams(location.search);
const intent = Number(q.get("intent")) || 0;
const inner = q.get("inner") === "1";
const late = Number(q.get("late")) || 0;
const big = "font-size: 28px; line-height: 1.5; margin: 0 0 24px";

const dock = (style = "") =>
    h(
        GlassDock,
        {
            id: "dock",
            style,
            collapse: "closed",
            fitContent: true,
            collapsedLabel: "Figure tools",
            "aria-label": "Figure tools",
            ...(intent ? { hoverIntent: intent } : {}),
        },
        {
            default: () => [1, 2, 3, 4].map((i) => h(DockControl, { "aria-label": `Tool ${i}` }, () => `T${i}`)),
            collapsed: () => h("span", { style: "padding: 0 12px" }, "Tools"),
        },
    );

const App = defineComponent({
    setup() {
        const shown = ref(!late);
        if (late) setTimeout(() => (shown.value = true), late);
        return () => {
            const body = [
                h("div", { style: "height: 700px" }),
                h("div", { id: "dock-row", style: "display: flex; justify-content: center; padding: 12px 0" }, late ? [] : [dock()]),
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
                h("p", { id: "p-plain", style: big }, [
                    "Page ",
                    h(HandMark, { id: "hm-plain", shape: "underline" }, () => "ink"),
                    " and ",
                    h(HandMark, { id: "hm-plainband", shape: "highlight" }, () => "band"),
                ]),
                h("div", { style: "height: 2600px" }),
            ];
            const main = inner
                ? h("main", { id: "scroller", style: "height: 100vh; overflow: auto; padding: 0 24px" }, body)
                : h("main", { style: "padding: 0 24px" }, body);
            return late && shown.value
                ? [main, dock("position: fixed; top: 380px; left: 50%; translate: -50% 0; z-index: 10")]
                : [main];
        };
    },
});

if (inner) document.documentElement.style.overflow = "hidden";
createApp(App).mount("#app");
(window as unknown as { __m1Ready: boolean }).__m1Ready = true;
