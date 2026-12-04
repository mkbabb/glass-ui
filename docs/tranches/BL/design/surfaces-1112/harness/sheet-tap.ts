// Row 167: presses inside a detented bottom sheet (ladder 0.5 and 0.9, opening at 0.9). A
// <label for> beside a checkbox and a div role="button" row with a click handler, as the ports
// critic's sheet-label cell has them; `det=0` drops the detents (the control).
import "../../demo/demo.css";
import { createApp, h, ref } from "vue";
import Dialog from "../../src/components/dialog/Dialog.vue";
import DialogHeader from "../../src/components/dialog/DialogHeader.vue";
import DialogTitle from "../../src/components/dialog/DialogTitle.vue";
import SheetContent from "../../src/components/sheet/SheetContent.vue";
import { DialogTrigger } from "reka-ui";

const params = new URLSearchParams(location.search);
const detented = params.get("det") !== "0";
const rung = ref(0.9);
const state = { checked: false, rowClicks: 0, rungs: [] as number[], focused: "" };
(window as unknown as { __tap: typeof state }).__tap = state;
document.body.style.cssText = "margin:0;min-height:100vh;background:#f4f1ea";
const btn = "padding:10px 14px;background:#fff;color:#000;border-radius:8px;font:14px sans-serif";

createApp({
    setup: () => () =>
        h("main", { style: "padding:24px" }, [
            h(Dialog, null, () => [
                h(DialogTrigger, { "data-testid": "s-open", style: btn }, () => "Alarms"),
                h(
                    SheetContent,
                    {
                        side: "bottom",
                        ...(detented
                            ? {
                                  detents: [0.5, 0.9],
                                  detent: rung.value,
                                  "onUpdate:detent": (v: number) => {
                                      rung.value = v;
                                      state.rungs.push(v);
                                  },
                              }
                            : {}),
                        "data-testid": "s-content",
                    },
                    () => [
                        h(DialogHeader, null, () => h(DialogTitle, () => "Alarms")),
                        h("div", { style: "display:flex;gap:12px;align-items:center;padding:12px 0" }, [
                            h("input", {
                                id: "cb",
                                type: "checkbox",
                                onChange: (e: Event) => (state.checked = (e.target as HTMLInputElement).checked),
                            }),
                            h("label", { for: "cb", "data-k": "label", style: "font:16px sans-serif;padding:8px 24px" }, "Wake me at seven"),
                        ]),
                        h(
                            "div",
                            {
                                role: "button",
                                tabindex: 0,
                                "data-k": "rowbtn",
                                style: "padding:16px;background:#0001;border-radius:8px;font:16px sans-serif",
                                onClick: () => (state.rowClicks += 1),
                            },
                            "Monday",
                        ),
                        h("input", {
                            type: "text",
                            "data-k": "field",
                            placeholder: "Label",
                            style: "display:block;width:100%;box-sizing:border-box;margin:12px 0;padding:12px;font:16px sans-serif",
                            onFocus: () => (state.focused = "field"),
                        }),
                        h("p", { "data-k": "text", style: "padding:24px 0;font:16px sans-serif" }, "Alarms ring on the days you pick."),
                    ],
                ),
            ]),
        ]),
}).mount("#app");
document.body.dataset.ready = "1";
