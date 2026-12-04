// Row 85 with a second modal: a Dialog opened from inside a modal Sheet, both two shadow roots
// deep in the same layer. While the Dialog is open the Sheet beside it is hidden; as it closes
// the Sheet returns; as the Sheet closes nothing is left hidden. Then the same with the Sheet
// closed first.
import { afterEach, describe, expect, it } from "vitest";
import { createApp, h, nextTick, shallowRef, type App } from "vue";
import { ConfigProvider } from "reka-ui";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const apps: App[] = [];
const roots: Element[] = [];
afterEach(() => {
    for (const app of apps.splice(0)) app.unmount();
    for (const root of roots.splice(0)) root.remove();
});
const settle = async () => {
    for (let i = 0; i < 4; i++) await nextTick();
    await new Promise((resolve) => setTimeout(resolve, 0));
};
const hiddenOnPath = (el: Element | null | undefined) => {
    for (let n: Node | null | undefined = el; n; n = n instanceof ShadowRoot ? n.host : n.parentNode)
        if (n instanceof Element && n.getAttribute("aria-hidden") === "true") return true;
    return false;
};

function mount() {
    const page = document.createElement("main");
    page.innerHTML = "<button>Page behind</button>";
    const outer = document.createElement("div");
    document.body.append(page, outer);
    roots.push(page, outer);
    const mid = document.createElement("div");
    outer.attachShadow({ mode: "open" }).append(mid);
    const at = document.createElement("div");
    mid.attachShadow({ mode: "open" }).append(at);
    const sheet = shallowRef(false);
    const confirm = shallowRef(false);
    const layer = shallowRef<HTMLElement>();
    const app = createApp({
        render: () =>
            h(ConfigProvider, layer.value ? { teleportTo: layer.value } : {}, () =>
                h("div", { class: "glass-root" }, [
                    h("button", null, "Card behind"),
                    h(Dialog, { open: sheet.value, "onUpdate:open": (v: boolean) => (sheet.value = v) }, () =>
                        sheet.value
                            ? h(SheetContent, { side: "bottom", motion: "off", "data-testid": "sheet" }, () => [
                                  h(DialogTitle, () => "Lights"),
                                  h(Dialog, { open: confirm.value, "onUpdate:open": (v: boolean) => (confirm.value = v) }, () =>
                                      confirm.value
                                          ? h(DialogContent, { motion: "off", "data-testid": "confirm" }, () => h(DialogTitle, () => "Turn all off?"))
                                          : null,
                                  ),
                              ])
                            : null,
                    ),
                    h("div", { ref: layer, class: "glass-layer" }),
                ]),
            ),
    });
    apps.push(app);
    app.mount(at);
    const root = at.getRootNode() as ShadowRoot;
    const q = (s: string) => root.querySelector(s);
    return { page, root, q, sheet, confirm };
}

describe("a Dialog opened from a modal Sheet, two shadow roots deep", () => {
    for (const order of ["confirm first", "sheet first"] as const) {
        it(`hides the Sheet while the Dialog is open; closing (${order}) leaves nothing hidden`, async () => {
            const m = mount();
            await settle();
            m.sheet.value = true;
            await settle();
            m.confirm.value = true;
            await settle();
            const open = {
                sheet: hiddenOnPath(m.q('[data-testid="sheet"]')),
                confirm: hiddenOnPath(m.q('[data-testid="confirm"]')),
                page: hiddenOnPath(m.page),
            };
            if (order === "confirm first") {
                m.confirm.value = false;
                await settle();
            } else {
                m.sheet.value = false;
                await settle();
            }
            const mid = {
                sheet: hiddenOnPath(m.q('[data-testid="sheet"]')),
                confirm: hiddenOnPath(m.q('[data-testid="confirm"]')),
                page: hiddenOnPath(m.page),
            };
            m.sheet.value = false;
            m.confirm.value = false;
            await settle();
            const left = Array.from(m.root.querySelectorAll("[aria-hidden='true']"))
                .filter((el) => !el.closest("svg") && el.tagName !== "svg")
                .map((el) => `${el.tagName.toLowerCase()}.${el.className}`);
            const pageAfter = hiddenOnPath(m.page);
            console.log(`C2 nested ${order} ${JSON.stringify({ open, mid, left, pageAfter })}`);
            expect(open).toEqual({ sheet: true, confirm: false, page: true });
            if (order === "confirm first") expect(mid).toEqual({ sheet: false, confirm: false, page: true });
            expect(left).toEqual([]);
            expect(pageAfter).toBe(false);
        });
    }
});
