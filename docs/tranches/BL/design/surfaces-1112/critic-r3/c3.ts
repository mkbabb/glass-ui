// The round 3 critic's reading page, one case per load (`?case=`). Imports are relative to `src/`.
//   inset  a detented bottom sheet set in from its edge (`bottom: 80px` inline, as keyframes
//          lifts its phone sheet above its transport band), rungs 0.36 and 1, `scroll`, not
//          modal (as keyframes'), a header, twenty rows and a footer with an action. It mounts
//          closed; `window.__open()` opens it at 0.36.
//   wc     a light-DOM modal Dialog (`kind=sheet`: a bottom Sheet) opened by a DialogTrigger,
//          holding a web component (`<x-field>`, an input inside an open shadow root)
// `lift=` sets the inset in px (default 80); `dark=1` puts `.dark` on the root.
import "../../demo/demo.css";
import { createApp, h, ref } from "vue";
import Dialog from "../../src/components/dialog/Dialog.vue";
import DialogHeader from "../../src/components/dialog/DialogHeader.vue";
import DialogFooter from "../../src/components/dialog/DialogFooter.vue";
import DialogTitle from "../../src/components/dialog/DialogTitle.vue";
import SheetContent from "../../src/components/sheet/SheetContent.vue";
import Button from "../../src/components/button/Button.vue";
import { DialogTrigger } from "reka-ui";
import DialogContent from "../../src/components/dialog/DialogContent.vue";

const params = new URLSearchParams(location.search);
const lift = Number(params.get("lift") ?? 80);
if (params.get("dark") === "1") document.documentElement.classList.add("dark");
document.body.style.cssText = "margin:0;min-height:100vh;background:var(--background)";

const open = ref(false);
const detent = ref<number | null>(0.36);
(window as unknown as { __open: () => void }).__open = () => (open.value = true);

class XField extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" }).innerHTML = '<input aria-label="Name" />';
    }
}
if (!customElements.get("x-field")) customElements.define("x-field", XField);

const wc = () => () =>
    h(Dialog, null, () => [
        h(DialogTrigger, { "data-testid": "trigger" }, () => "Open"),
        h(
            params.get("kind") === "sheet" ? SheetContent : DialogContent,
            params.get("kind") === "sheet" ? { side: "bottom", "data-testid": "s-content" } : { "data-testid": "d-content" },
            () => [h(DialogHeader, null, () => h(DialogTitle, () => "Kitchen")), h("x-field")],
        ),
    ]);

createApp({
    setup: () => params.get("case") === "wc" ? wc() : () =>
        h(
            Dialog,
            { open: open.value, modal: false, "onUpdate:open": (v: boolean) => (open.value = v) },
            () =>
                h(
                    SheetContent,
                    {
                        side: "bottom",
                        detents: [0.36, 1],
                        detent: detent.value,
                        "onUpdate:detent": (v: number | null) => (detent.value = v),
                        scroll: true,
                        style: { bottom: `${lift}px` },
                        "data-testid": "s-content",
                    },
                    () => [
                        h(DialogHeader, null, () => h(DialogTitle, () => "Controls")),
                        h(
                            "div",
                            null,
                            Array.from({ length: 20 }, (_, i) =>
                                h("p", { style: "margin:0;padding:8px 0" }, `Row ${i + 1}`),
                            ),
                        ),
                        h(DialogFooter, null, () => h(Button, { "data-testid": "act" }, () => "Done")),
                    ],
                ),
        ),
}).mount("#app");
