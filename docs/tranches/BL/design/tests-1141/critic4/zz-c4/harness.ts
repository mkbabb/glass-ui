// Untracked critic harness (round 4): keyframes' transport dock's shape. A folding dock
// with one `#persistent` seat (Play) and no `#collapsed`, every seat in a glass Tooltip.
import "../../demo/demo.css";
import { createApp, h } from "vue";

import GlassDock from "../../src/components/dock/GlassDock.vue";
import DockControl from "../../src/components/dock/DockControl.vue";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../src/components/tooltip";

const w = window as unknown as Record<string, unknown>;
const seat = (label: string) =>
    h(Tooltip, null, () => [
        h(TooltipTrigger, { asChild: true }, () => h(DockControl, { "aria-label": label, "data-witness": label }, () => label[0])),
        h(TooltipContent, { "data-tip": label }, () => label),
    ]);

const Scene = () =>
    h("div", { style: "padding:8px" }, [
        h(
            "div",
            { style: "position:fixed;inset-inline:0;bottom:16px;display:flex;justify-content:center" },
            h(
                GlassDock,
                { collapse: "closed", fitContent: true },
                {
                    persistent: () => [seat("Play")],
                    default: () => [seat("Channel"), seat("Reset")],
                },
            ),
        ),
        h("button", { "data-witness": "outside", style: "margin:8px" }, "outside"),
    ]);

createApp(() => h(TooltipProvider, null, () => h(Scene))).mount("#app");
w.__ready = true;
