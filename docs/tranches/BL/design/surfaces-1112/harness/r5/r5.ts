// Round 4 (build seat): where focus goes as a Dialog or Sheet closes while a web component in
// its content holds it. Imports are relative to `src/`. One case per load:
//   where=light    the app in the page
//   where=shadow   the app and the layer reka's portal takes (ConfigProvider's `teleportTo`)
//                  inside an open shadow root, as Home Assistant's card holds glass
//   kind=dialog    a DialogContent; kind=sheet: a bottom SheetContent
//   field=x-field  an input in an open shadow root; x-deep: an x-field inside another open
//                  root (two roots inside the content); x-closed: an input in a closed root
//   case=back      modal; the field takes focus by a click, then Escape
//   case=outside   not modal; an x-field beside the opener, outside the content, takes focus,
//                  which dismisses the dialog
// The page answers `__focus()` (where focus sits, through every root, the closed one by its
// kept reference), `__content()`, and `__input(id)`: the centre of the input inside the web
// component with that test id, for a real click (the host stretches across the plate, so its
// own centre is empty).
import "../../demo/demo.css";
import { createApp, h, ref } from "vue";
import { ConfigProvider, DialogTrigger } from "reka-ui";
import Dialog from "../../src/components/dialog/Dialog.vue";
import DialogContent from "../../src/components/dialog/DialogContent.vue";
import DialogHeader from "../../src/components/dialog/DialogHeader.vue";
import DialogTitle from "../../src/components/dialog/DialogTitle.vue";
import SheetContent from "../../src/components/sheet/SheetContent.vue";

const params = new URLSearchParams(location.search);
const where = params.get("where") ?? "light";
const kind = params.get("kind") ?? "dialog";
const field = params.get("field") ?? "x-field";
const outside = params.get("case") === "outside";
document.body.style.cssText = "margin:0;min-height:100vh;background:var(--background)";

const HOSTS = "x-field, x-deep, x-closed { display: inline-block; }";
const closedRoots = new WeakMap<Element, ShadowRoot>();

class XField extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" }).innerHTML = '<input aria-label="Name" />';
    }
}
class XDeep extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" }).innerHTML = `<style>${HOSTS}</style><x-field></x-field>`;
    }
}
class XClosed extends HTMLElement {
    constructor() {
        super();
        const root = this.attachShadow({ mode: "closed" });
        root.innerHTML = '<input aria-label="Code" />';
        closedRoots.set(this, root);
    }
}
customElements.define("x-field", XField);
customElements.define("x-deep", XDeep);
customElements.define("x-closed", XClosed);

let mount: HTMLElement = document.getElementById("app")!;
let scope: Document | ShadowRoot = document;
let teleportTo: HTMLElement | undefined;
if (where === "shadow") {
    const house = document.createElement("x-house");
    document.body.append(house);
    const root = house.attachShadow({ mode: "open" });
    // The page's styles, copied in, so the plate inside is styled as on the page.
    for (const sheet of Array.from(document.querySelectorAll("style, link[rel='stylesheet']")))
        root.append(sheet.cloneNode(true));
    mount = document.createElement("div");
    teleportTo = Object.assign(document.createElement("div"), { className: "glass-layer" });
    root.append(mount, teleportTo);
    scope = root;
}
(scope === document ? document.head : (scope as ShadowRoot)).append(
    Object.assign(document.createElement("style"), { textContent: HOSTS }),
);

/** Where focus sits: the opener, the field in the content, the outside field, or a tag. */
function focusAt(): string {
    let at: Element | null = document.activeElement;
    for (;;) {
        const next = at ? (at.shadowRoot ?? closedRoots.get(at))?.activeElement : null;
        if (!next) break;
        at = next;
    }
    if (!at) return "null";
    if (at === document.body) return "body";
    if (at.getAttribute("data-testid") === "trigger") return "trigger";
    for (let n: Element | null = at; n; n = ((n.getRootNode() as ShadowRoot).host as Element | undefined) ?? null) {
        const id = n.getAttribute("data-testid");
        if (id === "field" || id === "outside") return at.tagName === "INPUT" ? id : `${id} host`;
    }
    return at.tagName.toLowerCase();
}

const open = ref(false);
const w = window as unknown as {
    __focus: () => string;
    __content: () => Element | null;
    __close: () => void;
    __input: (id: string) => { x: number; y: number } | null;
};
w.__focus = focusAt;
w.__content = () => scope.querySelector('[data-testid="content"]');
w.__close = () => (open.value = false);
w.__input = (id) => {
    let at: Element | null | undefined = scope.querySelector(`[data-testid="${id}"]`);
    while (at && at.tagName !== "INPUT") {
        const root: ShadowRoot | undefined = at.shadowRoot ?? closedRoots.get(at);
        at = root?.querySelector("input, x-field");
    }
    const box = at?.getBoundingClientRect();
    return box ? { x: box.left + box.width / 2, y: box.top + box.height / 2 } : null;
};

const Content = kind === "sheet" ? SheetContent : DialogContent;
createApp({
    setup: () => () =>
        h(ConfigProvider, teleportTo ? { teleportTo } : {}, () =>
            h(
                Dialog,
                { open: open.value, modal: !outside, "onUpdate:open": (v: boolean) => (open.value = v) },
                () => [
                    h(DialogTrigger, { "data-testid": "trigger" }, () => "Open"),
                    outside ? h("x-field", { "data-testid": "outside" }) : null,
                    h(Content, kind === "sheet" ? { side: "bottom", "data-testid": "content" } : { "data-testid": "content" }, () => [
                        h(DialogHeader, null, () => h(DialogTitle, () => "Kitchen")),
                        h(field, { "data-testid": "field" }),
                    ]),
                ],
            ),
        ),
}).mount(mount);
document.body.dataset.ready = "1";
