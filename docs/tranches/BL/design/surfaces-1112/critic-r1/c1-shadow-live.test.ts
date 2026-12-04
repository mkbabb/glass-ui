// Critic, round 1, row 85: the page behind and the card beside the layer each hold a live
// region, as Home Assistant's tiles do (GlassHome's headline, the lock's and the garage's
// state line, a row's error) and as glass's own dock, LabeledField, Toaster and PagerDots do.
// aria-hidden keeps a live region and hides everything else beside it; the light-DOM control
// reads that. A modal two shadow roots deep must hide the same.
import { afterEach, expect, test } from "vitest";
import { type App, createApp, h, nextTick, shallowRef } from "vue";
import { ConfigProvider } from "reka-ui";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";

const roots: HTMLElement[] = [];
const apps: App[] = [];

afterEach(() => {
    for (const app of apps.splice(0)) app.unmount();
    for (const root of roots.splice(0)) root.remove();
});

const settle = async () => {
    for (let i = 0; i < 4; i++) await nextTick();
    await new Promise((resolve) => setTimeout(resolve, 0));
};

const hidden = (el: Element | null | undefined) => {
    for (let n: Node | null | undefined = el; n; n = n instanceof ShadowRoot ? n.host : n.parentNode)
        if (n instanceof Element && n.getAttribute("aria-hidden") === "true") return true;
    return false;
};

function page() {
    const main = document.createElement("main");
    main.innerHTML = '<button id="page-behind">Page behind</button><p aria-live="polite">Saved</p>';
    document.body.append(main);
    roots.push(main);
    return main.querySelector("#page-behind")!;
}

function mount(at: HTMLElement, teleport: boolean) {
    const shown = shallowRef(false);
    const layer = shallowRef<HTMLElement>();
    const card = shallowRef<HTMLElement>();
    const app = createApp({
        render: () =>
            h(ConfigProvider, teleport && layer.value ? { teleportTo: layer.value } : {}, () =>
                h("div", { class: "glass-root" }, [
                    h("section", { class: "card" }, [
                        h("button", { ref: card }, "Card behind"),
                        h("p", { "aria-live": "polite" }, "3 people home"),
                        h(Dialog, { open: shown.value, "onUpdate:open": (v: boolean) => (shown.value = v) }, () =>
                            shown.value ? h(DialogContent, { motion: "off" }, () => h(DialogTitle, () => "People")) : null,
                        ),
                    ]),
                    h("div", { ref: layer, class: "glass-layer" }),
                ]),
            ),
    });
    apps.push(app);
    app.mount(at);
    return { shown, card };
}

test("two shadow roots deep, with live regions beside it, the page and the card are hidden", async () => {
    const pageBehind = page();
    const outer = document.createElement("div");
    document.body.append(outer);
    roots.push(outer);
    const mid = document.createElement("div");
    outer.attachShadow({ mode: "open" }).append(mid);
    const at = document.createElement("div");
    mid.attachShadow({ mode: "open" }).append(at);
    const { shown, card } = mount(at, true);
    await settle();
    shown.value = true;
    await settle();
    const read = { page: hidden(pageBehind), card: hidden(card.value) };
    console.log("READ c1-shadow-live deep", JSON.stringify(read));
    expect(read.page, "the page behind is hidden").toBe(true);
    expect(read.card, "the card beside the layer is hidden").toBe(true);
});

test("control: a light-DOM dialog with the same live regions hides the page and the card", async () => {
    const pageBehind = page();
    const at = document.createElement("div");
    document.body.append(at);
    roots.push(at);
    const { shown, card } = mount(at, false);
    await settle();
    shown.value = true;
    await settle();
    const read = { page: hidden(pageBehind), card: hidden(card.value) };
    console.log("READ c1-shadow-live light", JSON.stringify(read));
    expect(read.page, "the page behind is hidden").toBe(true);
    expect(read.card, "the card beside the dialog is hidden").toBe(true);
});
