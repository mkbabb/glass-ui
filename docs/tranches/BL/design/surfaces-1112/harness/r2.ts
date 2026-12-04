// Round 2's reading page, one case per load (`?case=`). Imports are relative to `src/`.
//   live    row 85: a modal Dialog two shadow roots deep (Home Assistant's kit), a live region
//           in the page behind and one in the card beside the layer, each beside a button
//   ring    row 71: a bottom Sheet with no rungs, a row that bleeds to the plate's edge and a
//           full-width Button last in it
//   lift    row 68: a Sheet at `side=`, flush (`at=0`) or set in `at=` px from its edge;
//           `det=1` gives it rungs, as keyframes' phone sheet has
//   frost   row 64c and LF-9: a glass right Sheet over a striped field
//   chip    LF-2: a pill Chip at each size, a cell and an icon
//   pool    LF-15 with O-390 (e): a light Dialog open over the plain page ground
// `dark=1` puts `.dark` on the root.
import "../../demo/demo.css";
import { createApp, h, ref } from "vue";
import { ConfigProvider, DialogTrigger } from "reka-ui";
import Dialog from "../../src/components/dialog/Dialog.vue";
import DialogContent from "../../src/components/dialog/DialogContent.vue";
import DialogHeader from "../../src/components/dialog/DialogHeader.vue";
import DialogTitle from "../../src/components/dialog/DialogTitle.vue";
import DialogDescription from "../../src/components/dialog/DialogDescription.vue";
import SheetContent from "../../src/components/sheet/SheetContent.vue";
import Button from "../../src/components/button/Button.vue";
import Chip from "../../src/components/chip/Chip.vue";

const params = new URLSearchParams(location.search);
const kase = params.get("case") ?? "live";
if (params.get("dark") === "1") document.documentElement.classList.add("dark");
document.body.style.cssText = "margin:0;min-height:100vh;background:var(--background)";

function live() {
    const page = document.createElement("main");
    page.innerHTML = '<button>Page behind</button><p role="status" aria-live="polite">Saved</p>';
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
                        h("p", { role: "status", "aria-live": "polite" }, "3 people home"),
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

const side = params.get("side") ?? "bottom";
const gap = Number(params.get("at") ?? 0);
const inset: Record<string, string> = {
    bottom: `bottom:${gap}px`,
    top: `top:${gap}px`,
    right: `top:${gap}px;bottom:${gap}px;right:${gap}px`,
    left: `top:${gap}px;bottom:${gap}px;left:${gap}px`,
};

const sheet = (props: Record<string, unknown>, body: () => unknown[]) =>
    h(Dialog, { defaultOpen: true }, () =>
        h(SheetContent, { "data-testid": "s-content", ...props }, () => [
            h(DialogHeader, null, () => h(DialogTitle, () => "Filters")),
            ...body(),
        ]),
    );

const stripes =
    "position:fixed;inset:0;background:repeating-linear-gradient(90deg,#000 0 12px,#fff 12px 24px)";

const views: Record<string, () => unknown> = {
    ring: () =>
        sheet({ side: "bottom" }, () => [
            h(
                "p",
                {
                    "data-testid": "bleed",
                    style: "margin:0 calc(-1 * var(--space-family));padding:10px var(--space-family);background:color-mix(in oklab,var(--foreground) 6%,transparent)",
                },
                "A row that bleeds to the plate's edge",
            ),
            h(Button, { "data-testid": "act", style: "width:100%" }, () => "Apply"),
        ]),
    lift: () =>
        sheet(
            {
                side,
                ...(params.get("det") === "1" ? { detents: [0.5, 1] } : {}),
                style: gap > 0 ? inset[side] : undefined,
            },
            () => [h("p", { style: "margin:0" }, "Lifted")],
        ),
    chip: () =>
        h("div", { style: "display:flex;gap:12px;align-items:center;padding:24px" }, [
            ...(["xs", "sm", "md", "lg"] as const).map((size) =>
                h(Chip, { size, "data-testid": `chip-${size}` }, () => "Morning"),
            ),
            h(Chip, { size: "lg", shape: "cell", "data-testid": "chip-cell" }, () => "Cell"),
            h(Chip, { size: "lg", shape: "icon", "data-testid": "chip-icon", "aria-label": "Sun" }, () => "☀"),
        ]),
    pool: () =>
        h(Dialog, { defaultOpen: true }, () =>
            h(DialogContent, { "data-testid": "d-content" }, () => [
                h(DialogHeader, null, () => [h(DialogTitle, () => "Leave the room?"), h(DialogDescription, () => "The lights stay as they are.")]),
                h(Button, null, () => "Leave"),
            ]),
        ),
    frost: () =>
        h("div", [
            h("div", { style: stripes }),
            sheet({ side: "right", surface: "glass" }, () => [h("p", { style: "margin:0" }, "Frost")]),
        ]),
};

if (kase === "live") live();
else createApp({ setup: () => () => views[kase]!() }).mount("#app");
document.body.dataset.ready = "1";
