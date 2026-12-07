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

// A live region stays where aria-hidden keeps one, with its ancestors, and what lies beside it
// is hidden (Home Assistant's tiles carry live state lines beside the layer, and the page
// behind carries its own).
const hiddenOnPath = (el: Element | null | undefined) => {
    for (let n: Node | null | undefined = el; n; n = n instanceof ShadowRoot ? n.host : n.parentNode)
        if (n instanceof Element && n.getAttribute("aria-hidden") === "true") return true;
    return false;
};

function mountWithLive(at: HTMLElement, kind: Kind, teleport: boolean) {
    const shown = shallowRef(false);
    const layer = shallowRef<HTMLElement>();
    const press = shallowRef<HTMLElement>();
    const live = shallowRef<HTMLElement>();
    const content = () =>
        kind === "dialog"
            ? h(DialogContent, { motion: "off" }, () => h(DialogTitle, () => "People"))
            : h(SheetContent, { side: "bottom", motion: "off" }, () => h(DialogTitle, () => "People"));
    const app = createApp({
        render: () =>
            h(ConfigProvider, teleport && layer.value ? { teleportTo: layer.value } : {}, () =>
                h("div", { class: "glass-root" }, [
                    h("section", [
                        h("button", { ref: press }, "Card behind"),
                        h("p", { ref: live, "aria-live": "polite" }, "3 people home"),
                        h(Dialog, { open: shown.value, "onUpdate:open": (v: boolean) => (shown.value = v) }, () =>
                            shown.value ? content() : null,
                        ),
                    ]),
                    h("div", { ref: layer, class: "glass-layer" }),
                ]),
            ),
    });
    apps.push(app);
    app.mount(at);
    return { shown, press, live };
}

function pageWithLive() {
    const page = document.createElement("main");
    page.innerHTML = '<button>Page behind</button><p aria-live="polite">Saved</p>';
    document.body.append(page);
    roots.push(page);
    return { press: page.querySelector("button")!, live: page.querySelector("p")! };
}

describe.each([
    ["dialog", 2],
    ["sheet", 2],
    ["dialog", 1],
] as const)("a modal %s %i shadow root(s) deep beside live regions", (kind, depth) => {
    test("keeps each live region and hides what lies beside it, then restores all", async () => {
        const page = pageWithLive();
        const { at } = nested(depth);
        const card = mountWithLive(at, kind, true);
        await settle();
        for (let round = 1; round <= 2; round++) {
            card.shown.value = true;
            await settle();
            const read = {
                page: hiddenOnPath(page.press),
                pageLive: hiddenOnPath(page.live),
                card: hiddenOnPath(card.press.value),
                cardLive: hiddenOnPath(card.live.value),
            };
            expect(read, `round ${round}`).toEqual({ page: true, pageLive: false, card: true, cardLive: false });
            card.shown.value = false;
            await settle();
            for (const el of [page.press, page.live, card.press.value, card.live.value])
                expect(hiddenOnPath(el), `round ${round}: after the close`).toBe(false);
        }
    });
});

test("a light-DOM dialog beside the same live regions hides the same", async () => {
    const page = pageWithLive();
    const at = document.createElement("div");
    document.body.append(at);
    roots.push(at);
    const card = mountWithLive(at, "dialog", false);
    await settle();
    card.shown.value = true;
    await settle();
    expect({
        page: hiddenOnPath(page.press),
        pageLive: hiddenOnPath(page.live),
        card: hiddenOnPath(card.press.value),
        cardLive: hiddenOnPath(card.live.value),
    }).toEqual({ page: true, pageLive: false, card: true, cardLive: false });
});

// Home Assistant's own nesting: the card seven shadow roots down, each level with a sibling,
// and `body` holding the app's host, its scripts and another element. Three opens and closes
// in one page, as its live check read them: the open plate stays in the tree, the page beside
// it is hidden at every level, its live headline is kept, and nothing is left hidden after.
const HA_CHAIN = ["home-assistant", "home-assistant-main", "ha-panel-lovelace", "hui-root", "hui-sections-view", "hui-grid-section", "glass-home"];

function homeAssistant() {
    const top = document.createElement(HA_CHAIN[0]!);
    const handler = document.createElement("action-handler");
    const script = document.createElement("script");
    document.body.append(top, script, handler);
    roots.push(top, script, handler);
    const beside: Element[] = [];
    let host: HTMLElement = top;
    for (let i = 0; i < HA_CHAIN.length; i++) {
        const shadow = host.attachShadow({ mode: "open" });
        const other = document.createElement("aside");
        const next = document.createElement(i + 1 < HA_CHAIN.length ? HA_CHAIN[i + 1]! : "div");
        shadow.append(other, next);
        beside.push(other);
        host = next;
    }
    return { top, handler, beside, at: host };
}

describe.each(["dialog", "sheet"] as const)("a modal %s in Home Assistant's nesting", (kind) => {
    test("three opens and closes: in the tree while open, the page beside it hidden, nothing left after", async () => {
        const errors = vi.spyOn(console, "error");
        const ha = homeAssistant();
        const card = mountWithLive(ha.at, kind, true);
        await settle();
        for (let round = 1; round <= 3; round++) {
            card.shown.value = true;
            await settle();
            const root = ha.at.getRootNode() as ShadowRoot;
            expect(root.querySelector('[role="dialog"]'), `round ${round}: open`).not.toBeNull();
            expect(
                {
                    top: hidden(ha.top),
                    handler: hidden(ha.handler),
                    beside: ha.beside.map(hidden),
                    card: hiddenOnPath(card.press.value),
                    live: hiddenOnPath(card.live.value),
                },
                `round ${round}`,
            ).toEqual({ top: false, handler: true, beside: HA_CHAIN.map(() => true), card: true, live: false });
            card.shown.value = false;
            await settle();
            expect(
                [ha.top, ha.handler, ...ha.beside, card.press.value].map((el) => el?.getAttribute("aria-hidden") ?? null),
                `round ${round}: after the close`,
            ).toEqual([ha.top, ha.handler, ...ha.beside, card.press.value].map(() => null));
        }
        expect(errors.mock.calls.filter((c) => c[0] === "aria-hidden"), "aria-hidden logged nothing").toEqual([]);
    });
});
