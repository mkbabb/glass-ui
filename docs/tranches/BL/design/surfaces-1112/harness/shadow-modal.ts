// Row 85: glass's modal Dialog or Sheet whose layer sits `depth` shadow roots deep, as Home
// Assistant's card kit holds it (a ConfigProvider teleporting into a layer in the card's shadow
// root). `kind` is dialog or sheet. Beside the layer is the card's own button; in `main`, the
// page's. Imports are relative to `src/`.
import { createApp, h, ref } from "vue";
import { ConfigProvider, DialogTrigger } from "reka-ui";
import Dialog from "../../src/components/dialog/Dialog.vue";
import DialogContent from "../../src/components/dialog/DialogContent.vue";
import DialogTitle from "../../src/components/dialog/DialogTitle.vue";
import SheetContent from "../../src/components/sheet/SheetContent.vue";

const params = new URLSearchParams(location.search);
const depth = Number(params.get("depth") ?? 2);
const kind = params.get("kind") ?? "dialog";

const page = document.createElement("main");
page.innerHTML = "<button>Page behind</button>";
const outer = document.createElement("div");
outer.id = "outer";
document.body.append(page, outer);
let host: HTMLElement = outer;
for (let level = 1; level < depth; level++) {
    const shadow = host.attachShadow({ mode: "open" });
    const next = document.createElement("div");
    shadow.append(next);
    host = next;
}
const at = document.createElement("div");
host.attachShadow({ mode: "open" }).append(at);

const layer = ref<HTMLElement>();
createApp({
    setup: () => () =>
        h(ConfigProvider, layer.value ? { teleportTo: layer.value } : {}, () =>
            h("div", [
                h("button", null, "Card behind"),
                h(Dialog, null, () => [
                    h(DialogTrigger, { "data-testid": "open" }, () => "People"),
                    h(kind === "sheet" ? SheetContent : DialogContent, kind === "sheet" ? { side: "bottom" } : {}, () => [
                        h(DialogTitle, () => "People"),
                        h("button", null, "Done"),
                    ]),
                ]),
                h("div", { ref: layer, class: "glass-layer" }),
            ]),
        ),
}).mount(at);
document.body.dataset.ready = "1";
