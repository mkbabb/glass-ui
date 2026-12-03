// A modal Dialog or Sheet whose layer sits inside nested shadow roots hides only what lies
// outside its content, at every level, and logs nothing (Home Assistant's sheets live two
// shadow roots deep). A light-DOM dialog keeps reka's own hide.
import { afterEach, describe, expect, test, vi } from "vitest";
import { type App, createApp, h, nextTick, shallowRef } from "vue";
import { ConfigProvider } from "reka-ui";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const roots: HTMLElement[] = [];
const apps: App[] = [];

afterEach(() => {
    for (const app of apps.splice(0)) app.unmount();
    for (const root of roots.splice(0)) root.remove();
    vi.restoreAllMocks();
});

const settle = async () => {
    for (let i = 0; i < 4; i++) await nextTick();
    await new Promise((resolve) => setTimeout(resolve, 0));
};

/** A body child holding `depth` nested shadow roots, with a sibling at every level. */
function nested(depth: number) {
    const outer = document.createElement("div");
    outer.id = "outer";
    document.body.append(outer);
    roots.push(outer);
    const beside: Element[] = [];
    let host = outer;
    for (let level = 1; level < depth; level++) {
        const shadow = host.shadowRoot ?? host.attachShadow({ mode: "open" });
        const other = document.createElement("aside");
        const next = document.createElement("div");
        shadow.append(other, next);
        beside.push(other);
        host = next;
    }
    const shadow = host.shadowRoot ?? host.attachShadow({ mode: "open" });
    const at = document.createElement("div");
    shadow.append(at);
    return { outer, at, beside };
}

type Kind = "dialog" | "sheet";

function mountIn(at: HTMLElement, kind: Kind, teleport: boolean) {
    const shown = shallowRef(false);
    const layer = shallowRef<HTMLElement>();
    const behind = shallowRef<HTMLElement>();
    const content = () =>
        kind === "dialog"
            ? h(DialogContent, { motion: "off" }, () => h(DialogTitle, () => "People"))
            : h(SheetContent, { side: "bottom", motion: "off" }, () => h(DialogTitle, () => "People"));
    const app = createApp({
        render: () =>
            h(ConfigProvider, teleport && layer.value ? { teleportTo: layer.value } : {}, () =>
                h("div", { class: "glass-root" }, [
                    h("section", { ref: behind, "data-testid": "behind" }, "the card"),
                    h(Dialog, { open: shown.value, "onUpdate:open": (v: boolean) => (shown.value = v) }, () =>
                        shown.value ? content() : null,
                    ),
                    h("div", { ref: layer, class: "glass-layer" }),
                ]),
            ),
    });
    apps.push(app);
    app.mount(at);
    return { shown, layer, behind };
}

const hidden = (el: Element | null | undefined) => el?.getAttribute("aria-hidden") === "true";

describe.each(["dialog", "sheet"] as const)("a modal %s two shadow roots deep", (kind) => {
    test("hides only what lies outside its content, at every level, and logs nothing", async () => {
        const errors = vi.spyOn(console, "error");
        const page = document.createElement("main");
        document.body.append(page);
        roots.push(page);
        const { outer, at, beside } = nested(2);
        const { shown, layer, behind } = mountIn(at, kind, true);
        await settle();
        for (let round = 1; round <= 3; round++) {
            shown.value = true;
            await settle();
            const root = at.getRootNode() as ShadowRoot;
            const plate = root.querySelector('[role="dialog"]');
            expect(plate, `round ${round}: the open ${kind} is found by role in the layer`).not.toBeNull();
            expect(layer.value!.contains(plate), `round ${round}: in the layer`).toBe(true);
            expect(plate!.getAttribute("aria-modal"), `round ${round}: aria-modal`).toBe("true");
            expect(errors.mock.calls.filter((c) => c[0] === "aria-hidden"), "aria-hidden logged nothing").toEqual([]);
            expect(hidden(outer), `round ${round}: the page holding it is not hidden`).toBe(false);
            expect(hidden(page), `round ${round}: the page behind is hidden`).toBe(true);
            expect(hidden(beside[0]), `round ${round}: beside its host one level in, hidden`).toBe(true);
            expect(hidden(behind.value), `round ${round}: beside its layer, hidden`).toBe(true);
            for (let n: Node | null = plate; n; n = n instanceof ShadowRoot ? n.host : n.parentNode)
                if (n instanceof Element) expect(hidden(n), `round ${round}: on its path, ${n.tagName}`).toBe(false);
            shown.value = false;
            await settle();
            expect(root.querySelector('[role="dialog"]'), `round ${round}: closed`).toBeNull();
            for (const el of [outer, page, beside[0], behind.value])
                expect(hidden(el), `round ${round}: after the close nothing stays hidden`).toBe(false);
        }
    });
});

test("one shadow root deep, the page inside it is hidden too", async () => {
    const page = document.createElement("main");
    document.body.append(page);
    roots.push(page);
    const { outer, at } = nested(1);
    const { shown, behind } = mountIn(at, "dialog", true);
    await settle();
    shown.value = true;
    await settle();
    expect(hidden(outer)).toBe(false);
    expect(hidden(page)).toBe(true);
    expect(hidden(behind.value), "beside its layer, inside the shadow root").toBe(true);
    shown.value = false;
    await settle();
    expect(hidden(page)).toBe(false);
    expect(hidden(behind.value)).toBe(false);
});

test("a light-DOM dialog keeps reka's hide", async () => {
    const page = document.createElement("main");
    document.body.append(page);
    roots.push(page);
    const at = document.createElement("div");
    document.body.append(at);
    roots.push(at);
    const { shown } = mountIn(at, "dialog", false);
    await settle();
    shown.value = true;
    await settle();
    const plate = document.querySelector('[role="dialog"]');
    expect(plate?.getAttribute("aria-modal")).toBe("true");
    expect(hidden(page)).toBe(true);
    expect(page.hasAttribute("data-aria-hidden"), "reka's marker").toBe(true);
    shown.value = false;
    await settle();
    expect(hidden(page)).toBe(false);
});
