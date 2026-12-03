// Home Assistant's phone sheet, as its tile builds it (frontend/src/tiles/sheet.ts at a2c896719):
// glass's modal Dialog holding a SheetContent on the bottom edge, detents 0.55 and 1, the opaque
// plate, a DialogHeader with its title, and a body of rows. `held=1` is the house's held sheet:
// the host refuses every close (it ignores update:open false). Imports are relative to `src/`.
import "../../demo/demo.css";
import { createApp, h, ref } from "vue";
import Dialog from "../../src/components/dialog/Dialog.vue";
import DialogHeader from "../../src/components/dialog/DialogHeader.vue";
import DialogTitle from "../../src/components/dialog/DialogTitle.vue";
import SheetContent from "../../src/components/sheet/SheetContent.vue";
import { DialogTrigger } from "reka-ui";

const params = new URLSearchParams(location.search);
const held = params.get("held") === "1";
const open = ref(false);
const rung = ref(0.55);
document.body.style.cssText = "margin:0;min-height:100vh;background:#f4f1ea";
const btn = "padding:10px 14px;background:#fff;color:#000;border-radius:8px;font:14px sans-serif";

createApp({
    setup: () => () =>
        h("main", { style: "padding:24px" }, [
            h(
                Dialog,
                {
                    open: open.value,
                    "onUpdate:open": (v: boolean) => {
                        if (v || !held) open.value = v;
                        (window as unknown as { __asks: boolean[] }).__asks.push(v);
                    },
                },
                () => [
                    h(DialogTrigger, { "data-testid": "s-open", style: btn }, () => "People"),
                    h(
                        SheetContent,
                        {
                            side: "bottom",
                            surface: "opaque",
                            detents: [0.55, 1],
                            detent: rung.value,
                            "onUpdate:detent": (v: number) => (rung.value = v),
                            "data-testid": "s-content",
                        },
                        () => [
                            h(DialogHeader, { "data-testid": "s-head" }, () => h(DialogTitle, () => "People")),
                            h(
                                "div",
                                { "data-testid": "s-body", style: "overflow-y:auto;flex:1;min-height:0" },
                                Array.from({ length: 30 }, (_, i) => h("p", { style: "margin:0;padding:10px 0" }, `Person ${i + 1}`)),
                            ),
                        ],
                    ),
                ],
            ),
        ]),
}).mount("#app");
(window as unknown as { __asks: boolean[] }).__asks = [];
document.body.dataset.ready = "1";
