// Critic, round 1: one case per load (`?case=`). Imports are relative to `src/`.
//   live    row 85: a modal Dialog two shadow roots deep (Home Assistant's kit), with a live
//           region in the page behind and one in the card beside the layer
//   ring    row 71: a bottom Sheet with no rungs, a full-width Button last in it and a row
//           that bleeds to the plate's edge by a negative margin
//   lift    row 68: a bottom Sheet lifted off the screen's edge (`bottom: 80px`, as keyframes'
//           menubar lift) and a right Sheet set in from its edge (12 px on three sides)
//   nested  row 67: a Dialog holding an Alert and a resting Surface
import "../../demo/demo.css";
import { createApp, h, ref } from "vue";
import { ConfigProvider, DialogTrigger } from "reka-ui";
import Dialog from "../../src/components/dialog/Dialog.vue";
import DialogContent from "../../src/components/dialog/DialogContent.vue";
import DialogHeader from "../../src/components/dialog/DialogHeader.vue";
import DialogTitle from "../../src/components/dialog/DialogTitle.vue";
import SheetContent from "../../src/components/sheet/SheetContent.vue";
import Button from "../../src/components/button/Button.vue";
import Alert from "../../src/components/alert/Alert.vue";
import Surface from "../../src/components/surface/Surface.vue";

const params = new URLSearchParams(location.search);
const kase = params.get("case") ?? "live";
if (params.get("dark") === "1") document.documentElement.classList.add("dark");
document.body.style.cssText = "margin:0;min-height:100vh;background:var(--background)";

function live() {
    const page = document.createElement("main");
    page.innerHTML = '<button>Page behind</button><p aria-live="polite">Saved</p>';
    const outer = document.createElement("div");
    document.body.append(page, outer);
    const mid = document.createElement("div");
    outer.attachShadow({ mode: "open" }).append(mid);
    const at = document.createElement("div");
    mid.attachShadow({ mode: "open" }).append(at);
    const layer = ref<HTMLElement>();
    createApp({
        setup: () => () =>
            h(ConfigProvider, layer.value ? { teleportTo: layer.value } : {}, () =>
                h("div", { class: "glass-root" }, [
                    h("section", [
                        h("button", null, "Card behind"),
                        h("p", { "aria-live": "polite" }, "3 people home"),
                        h(Dialog, null, () => [
                            h(DialogTrigger, { "data-testid": "open" }, () => "People"),
                            h(DialogContent, null, () => [h(DialogTitle, () => "People"), h("button", null, "Done")]),
                        ]),
                    ]),
                    h("div", { ref: layer, class: "glass-layer" }),
                ]),
            ),
    }).mount(at);
}

const sheet = (props: Record<string, unknown>, body: () => unknown[]) =>
    h(Dialog, { defaultOpen: true }, () =>
        h(SheetContent, { "data-testid": "s-content", ...props }, () => [
            h(DialogHeader, null, () => h(DialogTitle, () => "Filters")),
            ...body(),
        ]),
    );

const views: Record<string, () => unknown> = {
    ring: () =>
        sheet({ side: "bottom" }, () => [
            h("p", { "data-testid": "bleed", style: "margin:0 calc(-1 * var(--space-family));padding:10px var(--space-family);background:color-mix(in oklab,var(--foreground) 6%,transparent)" }, "A row that bleeds to the plate's edge"),
            h(Button, { "data-testid": "act", style: "width:100%" }, () => "Apply"),
        ]),
    lift: () =>
        h("div", [
            sheet({ side: params.get("side") ?? "bottom", style: params.get("side") === "right" ? "top:12px;bottom:12px;right:12px" : "bottom:80px" }, () => [
                h("p", { style: "margin:0" }, "Lifted"),
            ]),
        ]),
    nested: () =>
        h(Dialog, { defaultOpen: true }, () =>
            h(DialogContent, { "data-testid": "plate" }, () => [
                h(DialogHeader, null, () => h(DialogTitle, () => "Kitchen")),
                h(Alert, { "data-testid": "alert" }, () => "The window is open."),
                h(Surface, { "data-testid": "surface", style: "padding:12px" }, () => "A resting surface"),
            ]),
        ),
};

if (kase === "live") live();
else createApp({ setup: () => () => views[kase]!() }).mount("#app");
document.body.dataset.ready = "1";
