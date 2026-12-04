// The round 2 critic's reading page, one case per load (`?case=`). Imports are relative to `src/`.
//   floor  row 68 beside the detented floor: a flush bottom sheet with rungs at its lowest
//          rung (0.12), a header, a body and a footer with an action
//   lift   row 68 after the open: a bottom sheet without rungs whose bottom follows
//          `--keyboard` on the root, as Home Assistant's phone sheet does; `at=` sets it
//          before the open
//   clip   row 71: a short bottom sheet without rungs whose first row holds a menu drawn
//          above it (`position: absolute`, not portalled)
//   p0     row 71: a bottom sheet without rungs, `class="p-0"`, with forty rows
import "../../demo/demo.css";
import { createApp, h, ref } from "vue";
import Dialog from "../../src/components/dialog/Dialog.vue";
import DialogHeader from "../../src/components/dialog/DialogHeader.vue";
import DialogFooter from "../../src/components/dialog/DialogFooter.vue";
import DialogTitle from "../../src/components/dialog/DialogTitle.vue";
import SheetContent from "../../src/components/sheet/SheetContent.vue";
import Button from "../../src/components/button/Button.vue";

const params = new URLSearchParams(location.search);
const kase = params.get("case") ?? "floor";
if (params.get("dark") === "1") document.documentElement.classList.add("dark");
document.body.style.cssText = "margin:0;min-height:100vh;background:var(--background)";
const style = document.createElement("style");
style.textContent = `[data-slot="sheet-content"].kb { bottom: var(--keyboard, 0px); }`;
document.head.append(style);
document.documentElement.style.setProperty("--keyboard", `${Number(params.get("at") ?? 0)}px`);

const head = () => h(DialogHeader, null, () => h(DialogTitle, () => "Filters"));

const views: Record<string, () => unknown> = {
    floor: () => {
        const detent = ref<number | null>(0.12);
        return () =>
            h(Dialog, { defaultOpen: true }, () =>
                h(
                    SheetContent,
                    {
                        side: "bottom",
                        detents: [0.12, 0.5, 1],
                        detent: detent.value,
                        "onUpdate:detent": (v: number | null) => (detent.value = v),
                        "data-testid": "s-content",
                    },
                    () => [
                        head(),
                        h("div", { "data-testid": "body" }, "Three people are home."),
                        h(DialogFooter, null, () => h(Button, { "data-testid": "act" }, () => "Done")),
                    ],
                ),
            );
    },
    lift: () => () =>
        h(Dialog, { defaultOpen: true }, () =>
            h(SheetContent, { side: "bottom", class: "kb", "data-testid": "s-content" }, () => [
                head(),
                h("p", null, "Three people are home."),
            ]),
        ),
    clip: () => () =>
        h(Dialog, { defaultOpen: true }, () =>
            h(SheetContent, { side: "bottom", "data-testid": "s-content" }, () => [
                h("div", { style: "position:relative" }, [
                    h("div", {
                        "data-testid": "menu",
                        style: "position:absolute;left:24px;bottom:calc(100% + 8px);width:160px;height:40px;background:#c00",
                    }),
                    h(DialogTitle, () => "Filters"),
                ]),
                h("p", null, "Three people are home."),
            ]),
        ),
    fit: () => () =>
        h(Dialog, { defaultOpen: true }, () =>
            h(SheetContent, { side: params.get("side") ?? "bottom", "data-testid": "s-content" }, () => [
                h(DialogHeader, null, () => [h(DialogTitle, () => "Filters"), h("p", { "data-testid": "desc" }, "Pick what to show.")]),
                h("p", { "data-testid": "para", style: "margin-block:12px" }, "Three people are home."),
                h(DialogFooter, null, () => [h(Button, { variant: "ghost" }, () => "Cancel"), h(Button, { "data-testid": "act" }, () => "Done")]),
            ]),
        ),
    p0: () => () =>
        h(Dialog, { defaultOpen: true }, () =>
            h(SheetContent, { side: "bottom", class: "p-0", "data-testid": "s-content" }, () => [
                head(),
                ...Array.from({ length: 40 }, (_, i) =>
                    h("div", { "data-row": i, style: "height:44px;background:#c00;border-bottom:1px solid #fff" }, `Row ${i}`),
                ),
            ]),
        ),
};

createApp({ setup: views[kase]! }).mount("#app");
