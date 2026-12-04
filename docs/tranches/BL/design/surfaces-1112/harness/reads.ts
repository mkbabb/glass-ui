// The surfaces lane's reading page, one case per load (`?case=`):
//   dialog   a Dialog open, holding a header, a Card and a bare quiet plate (row 67)
//   command  a CommandDialog open (row 67)
//   card     a resting Card on the page ground, its title and description (row 200)
//   shadow   a box casting `--shadow-color` (row 218)
//   slide    a Sheet with no detents (`side=`, `tall=1` for a body taller than the screen;
//            rows 65 and 207; `stripes=1` puts a striped field behind it, for the sampler)
// `dark=1` puts `.dark` on the root. Imports are relative to `src/`.
import "../../demo/demo.css";
import { createApp, h, ref } from "vue";
import Dialog from "../../src/components/dialog/Dialog.vue";
import DialogContent from "../../src/components/dialog/DialogContent.vue";
import DialogHeader from "../../src/components/dialog/DialogHeader.vue";
import DialogTitle from "../../src/components/dialog/DialogTitle.vue";
import DialogDescription from "../../src/components/dialog/DialogDescription.vue";
import SheetContent from "../../src/components/sheet/SheetContent.vue";
import Card from "../../src/components/card/Card.vue";
import CardHeader from "../../src/components/card/CardHeader.vue";
import CardTitle from "../../src/components/card/CardTitle.vue";
import CardDescription from "../../src/components/card/CardDescription.vue";
import CardContent from "../../src/components/card/CardContent.vue";
import CommandDialog from "../../src/components/command/CommandDialog.vue";
import { DialogTrigger } from "reka-ui";

const params = new URLSearchParams(location.search);
const kase = params.get("case") ?? "dialog";
if (params.get("dark") === "1") document.documentElement.classList.add("dark");
document.body.style.cssText = "margin:0;min-height:100vh;background:var(--background)";
const btn = "padding:10px 14px;background:#fff;color:#000;border-radius:8px;font:14px sans-serif";

const card = () =>
    h(Card, { "data-testid": "card", style: "max-width:28rem" }, () => [
        h(CardHeader, null, () => [
            h(CardTitle, null, () => "Kitchen"),
            h(CardDescription, { "data-testid": "desc" }, () => "Three lights on, the window open since noon."),
        ]),
        h(CardContent, { style: "min-height:96px" }, () => h("span", { "data-testid": "blank" })),
    ]);

const open = ref(kase === "dialog" || kase === "command");
const views: Record<string, () => unknown> = {
    dialog: () =>
        h(Dialog, { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () =>
            h(DialogContent, { "data-testid": "plate" }, () => [
                h(DialogHeader, null, () => [
                    h(DialogTitle, null, () => "Kitchen"),
                    h(DialogDescription, null, () => "The room's lights and windows."),
                ]),
                card(),
                h("div", { class: "glass-quiet", "data-testid": "quiet", style: "padding:12px" }, "A bare quiet plate"),
            ]),
        ),
    command: () =>
        h(CommandDialog, { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () =>
            h("div", { style: "padding:12px" }, "No commands"),
        ),
    card: () => h("main", { style: "padding:48px" }, card()),
    shadow: () =>
        h("main", { style: "padding:48px" }, h("div", { "data-testid": "cast", style: "width:80px;height:80px;box-shadow:0 0 0 4px var(--shadow-color)" })),
    slide: () =>
        h("main", { style: params.get("stripes") === "1" ? "padding:24px;min-height:100vh;background:repeating-linear-gradient(90deg,#000 0 12px,#fff 12px 24px)" : "padding:24px" }, [
            h(Dialog, null, () => [
                h(DialogTrigger, { "data-testid": "s-open", style: btn }, () => "Filters"),
                h(SheetContent, { side: params.get("side") ?? "right", "data-testid": "s-content" }, () => [
                    h(DialogHeader, null, () => h(DialogTitle, () => "Filters")),
                    h(
                        "div",
                        { style: "display:grid;gap:12px" },
                        Array.from({ length: params.get("tall") === "1" ? 40 : 6 }, (_, i) =>
                            h("p", { style: "margin:0;padding:10px 0;font:16px sans-serif" }, `Filter ${i + 1}`),
                        ),
                    ),
                ]),
            ]),
        ]),
};

createApp({ setup: () => () => views[kase]!() }).mount("#app");
document.body.dataset.ready = "1";
