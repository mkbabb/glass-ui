// Round 3 critic: a light-DOM modal Dialog or Sheet holding a web component (an input inside
// an open shadow root). With focus on that input, the close moves focus to the opener as it
// starts, as it does for a plain input in the content.
import { afterEach, describe, expect, it } from "vitest";
import { createApp, h, nextTick, shallowRef, type App } from "vue";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

class XField extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" }).innerHTML = '<input aria-label="Name" />';
    }
}
if (!customElements.get("x-field")) customElements.define("x-field", XField);

const apps: App[] = [];
afterEach(() => {
    for (const app of apps.splice(0)) app.unmount();
    document.body.innerHTML = "";
});

const settle = async () => {
    for (let i = 0; i < 4; i++) await nextTick();
    await new Promise((resolve) => setTimeout(resolve, 0));
};

const deepActive = () => {
    let a: Element | null = document.activeElement;
    while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement;
    return a;
};

describe.each(["dialog", "sheet"] as const)("a light-DOM %s holding a web component", (kind) => {
    for (const inner of [true, false])
        it(`returns focus to its opener as the close starts (focus ${inner ? "inside the web component" : "on a plain input"})`, async () => {
            const open = shallowRef(false);
            const at = document.createElement("div");
            document.body.append(at);
            const app = createApp({
                render: () =>
                    h(Dialog, { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
                        h(DialogTrigger, { id: "opener" }, () => "Open"),
                        h(kind === "sheet" ? SheetContent : DialogContent, kind === "sheet" ? { side: "bottom" } : {}, () => [
                            h(DialogTitle, () => "Kitchen"),
                            h("x-field"),
                            h("input", { id: "plain" }),
                        ]),
                    ]),
            });
            apps.push(app);
            app.mount(at);
            await settle();
            const opener = document.getElementById("opener") as HTMLElement;
            opener.focus();
            open.value = true;
            await settle();
            const field = inner
                ? (document.querySelector("x-field")!.shadowRoot!.querySelector("input") as HTMLElement)
                : (document.getElementById("plain") as HTMLElement);
            field.focus();
            expect(deepActive(), "focus is on the field").toBe(field);
            open.value = false;
            await nextTick();
            await nextTick();
            const content = document.querySelector('[role="dialog"]');
            expect(content, "the content is still mounted, leaving").not.toBeNull();
            expect(deepActive(), "focus on the opener as the close starts").toBe(opener);
        });
});
