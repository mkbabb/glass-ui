// Critic round 3: the edge-anchor dock of the 10.1.3 harness, with each seat wrapped in a
// glass Tooltip as the sites' docks wrap theirs.
import "../../demo/demo.css";
import { createApp, defineComponent, h } from "vue";

import GlassDock from "../../src/components/dock/GlassDock.vue";
import DockControl from "../../src/components/dock/DockControl.vue";
import DockSeparator from "../../src/components/dock/DockSeparator.vue";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../src/components/tooltip";

const params = new URLSearchParams(location.search);
const current = params.get("current");
const glyph = () =>
    h("svg", { viewBox: "0 0 24 24", width: 24, height: 24, "aria-hidden": "true" }, [
        h("circle", { cx: 12, cy: 12, r: 8, fill: "none", stroke: "currentColor", "stroke-width": 2 }),
    ]);
const seat = (label: string) =>
    h(Tooltip, null, () => [
        h(TooltipTrigger, { asChild: true }, () =>
            h(
                DockControl,
                { "aria-label": label, "data-witness": label, "aria-current": current === label ? "page" : undefined },
                glyph,
            ),
        ),
        h(TooltipContent, { "data-tip": label }, () => label),
    ]);

const Scene = defineComponent(() => () =>
    h(TooltipProvider, null, () =>
        h("div", { style: "padding:8px" }, [
            h(
                "div",
                {
                    "data-witness": "stage",
                    style: "position:relative;block-size:560px;border-radius:12px;background:color-mix(in srgb, var(--foreground) 6%, transparent)",
                },
                h(
                    "div",
                    { style: "position:absolute;top:0.5rem;right:0.5rem;z-index:var(--z-controls)" },
                    h(
                        GlassDock,
                        { fitContent: true },
                        {
                            default: () => [
                                seat("View layers"),
                                h(DockSeparator),
                                seat("Publish to Gallery"),
                                seat("Equation"),
                                seat("Export frame"),
                                h(DockSeparator),
                                seat("Fullscreen"),
                            ],
                            collapsed: () => h("span", { "data-witness": "summary" }, glyph()),
                        },
                    ),
                ),
            ),
            h("button", { "data-witness": "outside", style: "margin:8px" }, "outside"),
        ]),
    ),
);
createApp(Scene).mount("#app");
(window as unknown as { __ready?: boolean }).__ready = true;
