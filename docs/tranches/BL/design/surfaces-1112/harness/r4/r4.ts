// Round 3's reading page (the lane's fourth set of cells), one case per load (`?case=`).
// Imports are relative to `src/`.
//   kb     Home Assistant's phone sheet over a phone keyboard, as its `tiles/keyboard.ts` and
//          `tiles/sheet.ts` build it (live master 8d76c2d6e): a listener on the visual viewport's
//          resize and pan, registered before the sheet mounts, sets a ref; the ref is bound on
//          the SheetContent's own style as `--keyboard`; the site's rule stands the plate on it
//          (`bottom: var(--keyboard, 0px)`). The page cannot raise a keyboard, so the cell sets
//          `window.__keyboard` (the px the keyboard would cover) and fires the visual viewport's
//          resize, which is what a keyboard sends. `at=` is the keyboard at the open, `det=1`
//          gives the sheet Home Assistant's rungs (0.55 and 1).
//   root   the same sheet placed by `--keyboard` on the root, with no listener of the site's:
//          the cell moves it and then resizes the window, as a turn or a resize would.
//   floor  a flush bottom sheet on rungs 0.12, 0.5 and 1 at 0.12, below its floor: a header,
//          a line of body and a footer with an action (`rung=` opens it at another rung).
// `dark=1` puts `.dark` on the root.
import "../../demo/demo.css";
import { createApp, h, ref } from "vue";
import Dialog from "../../src/components/dialog/Dialog.vue";
import DialogHeader from "../../src/components/dialog/DialogHeader.vue";
import DialogTitle from "../../src/components/dialog/DialogTitle.vue";
import DialogFooter from "../../src/components/dialog/DialogFooter.vue";
import SheetContent from "../../src/components/sheet/SheetContent.vue";
import Button from "../../src/components/button/Button.vue";

const params = new URLSearchParams(location.search);
const kase = params.get("case") ?? "kb";
const at = Number(params.get("at") ?? 0);
const rungs = params.get("det") === "1" ? [0.55, 1] : undefined;
if (params.get("dark") === "1") document.documentElement.classList.add("dark");
document.body.style.cssText = "margin:0;min-height:100vh;background:var(--background)";
const style = document.createElement("style");
style.textContent = `[data-slot="sheet-content"].kb { bottom: var(--keyboard, 0px); }`;
document.head.append(style);

const w = window as unknown as { __keyboard: number };
w.__keyboard = at;
const keyboard = ref(kase === "kb" ? at : 0);
if (kase === "kb") {
    const view = window.visualViewport!;
    const measure = () => (keyboard.value = w.__keyboard);
    view.addEventListener("resize", measure);
    view.addEventListener("scroll", measure);
} else {
    document.documentElement.style.setProperty("--keyboard", `${at}px`);
}

const detent = ref<number | null>(rungs ? rungs[0]! : null);
const floorRung = ref<number | null>(Number(params.get("rung") ?? 0.12));
const floor = () =>
    h(Dialog, { defaultOpen: true }, () =>
        h(
            SheetContent,
            {
                side: "bottom",
                detents: [0.12, 0.5, 1],
                detent: floorRung.value,
                "onUpdate:detent": (v: number | null) => (floorRung.value = v),
                "data-testid": "s-content",
            },
            () => [
                h(DialogHeader, null, () => h(DialogTitle, () => "Filters")),
                h("div", { "data-testid": "body" }, "Three people are home."),
                h(DialogFooter, null, () =>
                    h(Button, { "data-testid": "act" }, () => "Done"),
                ),
            ],
        ),
    );
const kb = () =>
    h(Dialog, { defaultOpen: true }, () =>
        h(
            SheetContent,
            {
                side: "bottom",
                class: "kb",
                detents: rungs,
                detent: rungs ? detent.value : undefined,
                "onUpdate:detent": (v: number | null) => (detent.value = v),
                style:
                    kase === "kb" && keyboard.value !== 0
                        ? { "--keyboard": `${keyboard.value}px` }
                        : undefined,
                "data-testid": "s-content",
            },
            () => [
                h(DialogHeader, null, () => h(DialogTitle, () => "Kitchen")),
                h("p", null, "Three people are home."),
                h("label", null, ["Name ", h("input", { "data-testid": "field" })]),
            ],
        ),
    );
createApp({ setup: () => (kase === "floor" ? floor : kb) }).mount("#app");
