// The round 4 critic's reading page, one case per load (`?case=`). Imports are relative to `src/`.
//   layer  the app and reka's portal target (ConfigProvider's `teleportTo`) inside a shadow
//          root on a host in `body`, `root=closed` or `root=open`; a modal Dialog
//          (`kind=sheet`: a bottom Sheet) opened by a DialogTrigger, holding a plain input.
//          `body` also holds a `<main>` beside the host, which the open modal should hide.
//   bar    a page taller than the screen and a right Sheet (`modal=0` not modal), opened by
//          `window.__open()`; read beside a classic scrollbar.
// The page answers `__focus()` (where focus sits, through the closed root by its kept
// reference), `__content()`, `__at(id)` (a test id's centre, for a real click) and `__hidden()`.
import "../../demo/demo.css";
import { createApp, h, ref } from "vue";
import { ConfigProvider, DialogTrigger } from "reka-ui";
import Dialog from "../../src/components/dialog/Dialog.vue";
import DialogContent from "../../src/components/dialog/DialogContent.vue";
import DialogHeader from "../../src/components/dialog/DialogHeader.vue";
import DialogTitle from "../../src/components/dialog/DialogTitle.vue";
import SheetContent from "../../src/components/sheet/SheetContent.vue";

const params = new URLSearchParams(location.search);
const kase = params.get("case") ?? "layer";
const kind = params.get("kind") ?? "dialog";
document.body.style.cssText = "margin:0;min-height:100vh;background:var(--background)";

const open = ref(false);
const w = window as unknown as Record<string, unknown>;
w.__open = () => (open.value = true);

if (kase === "layer") {
    const page = Object.assign(document.createElement("main"), { textContent: "The page behind" });
    page.dataset.testid = "page";
    const house = document.createElement("x-house");
    document.body.append(page, house);
    const root = house.attachShadow({ mode: params.get("root") === "closed" ? "closed" : "open" });
    for (const sheet of Array.from(document.querySelectorAll("style, link[rel='stylesheet']")))
        root.append(sheet.cloneNode(true));
    const mount = document.createElement("div");
    const teleportTo = Object.assign(document.createElement("div"), { className: "glass-layer" });
    root.append(mount, teleportTo);

    w.__focus = () => {
        const at = document.activeElement === house ? root.activeElement : document.activeElement;
        if (!at) return "null";
        if (at === document.body) return "body";
        return at.getAttribute("data-testid") ?? at.tagName.toLowerCase();
    };
    w.__content = () => root.querySelector('[data-testid="content"]');
    w.__at = (id: string) => {
        const box = root.querySelector(`[data-testid="${id}"]`)?.getBoundingClientRect();
        return box ? { x: box.left + box.width / 2, y: box.top + box.height / 2 } : null;
    };
    w.__hidden = () => page.getAttribute("aria-hidden");
    // Every focus() call, by test id or tag, and where focus sits right after it.
    const calls: string[] = [];
    w.__calls = () => calls;
    const focus = HTMLElement.prototype.focus;
    HTMLElement.prototype.focus = function (this: HTMLElement, o?: FocusOptions) {
        focus.call(this, o);
        calls.push(`${this.getAttribute("data-testid") ?? this.tagName.toLowerCase()}${this.isConnected ? "" : " (detached)"} -> ${(w.__focus as () => string)()}`);
    };

    const Content = kind === "sheet" ? SheetContent : DialogContent;
    createApp({
        setup: () => () =>
            h(ConfigProvider, { teleportTo }, () =>
                h(Dialog, { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
                    h(DialogTrigger, { "data-testid": "trigger" }, () => "Open"),
                    h(Content, kind === "sheet" ? { side: "bottom", "data-testid": "content" } : { "data-testid": "content" }, () => [
                        h(DialogHeader, null, () => h(DialogTitle, () => "Kitchen")),
                        h("input", { "data-testid": "field", "aria-label": "Name" }),
                    ]),
                ]),
            ),
    }).mount(mount);
} else {
    // A styled scrollbar is a classic one in Chromium: it takes room beside the page.
    document.head.append(
        Object.assign(document.createElement("style"), {
            textContent: "::-webkit-scrollbar { width: 15px; } ::-webkit-scrollbar-thumb { background: #999; }",
        }),
    );
    const modal = params.get("modal") !== "0";
    createApp({
        setup: () => () => [
            h("div", { style: "height:260vh" }, "A tall page"),
            h(Dialog, { open: open.value, modal, "onUpdate:open": (v: boolean) => (open.value = v) }, () =>
                h(SheetContent, { side: "right", "data-testid": "content" }, () =>
                    h(DialogHeader, null, () => h(DialogTitle, () => "Filters")),
                ),
            ),
        ],
    }).mount("#app");
}
document.body.dataset.ready = "1";
