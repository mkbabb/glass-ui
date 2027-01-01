// A bottom sheet's leading header shares the ✕'s row only while it shows. The stylesheet
// reads that from `data-unshown`: a rule that tests the `style` attribute in a `:has()` makes
// every inline style write on the page look back over its ancestors. The sheet marks its
// leading header while it is drawn, and a server marks one its markup hides.
import { mount, type VueWrapper } from "@vue/test-utils";
import postcss from "postcss";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, defineComponent, h, nextTick, reactive, vShow, withDirectives, type VNode } from "vue";
import { renderToString } from "vue/server-renderer";
import { Dialog, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const live = new Set<MutationObserver>();
let drawn: VueWrapper | null = null;
beforeEach(() => {
    const { observe, disconnect } = MutationObserver.prototype;
    vi.spyOn(MutationObserver.prototype, "observe").mockImplementation(function (this: MutationObserver, node, init) {
        if ((node as Element).matches?.('[data-slot="sheet-content-region"], [data-slot="dialog-header"]')) live.add(this);
        observe.call(this, node, init);
    });
    vi.spyOn(MutationObserver.prototype, "disconnect").mockImplementation(function (this: MutationObserver) {
        live.delete(this);
        disconnect.call(this);
    });
});
afterEach(() => {
    drawn?.unmount();
    drawn = null;
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    live.clear();
});

const title = () => h(DialogTitle, null, () => "Filters");
const shown = (node: VNode, value: boolean) => withDirectives(node, [[vShow, value]]);
const settle = async () => {
    for (let i = 0; i < 4; i++) await nextTick();
    await new Promise((done) => setTimeout(done));
};
const header = () => document.querySelector<HTMLElement>('[data-slot="dialog-header"]')!;
const marked = () => header().hasAttribute("data-unshown");

type State = { open: boolean; shows: boolean; second: boolean; late: boolean };
async function sheet(props: Record<string, unknown> = {}, from: Partial<State> = {}) {
    const s = reactive<State>({ open: true, shows: true, second: false, late: false, ...from });
    const Harness = defineComponent({
        setup: () => () =>
            h(Dialog, { open: s.open, "onUpdate:open": (v: boolean) => (s.open = v) }, () =>
                h(SheetContent, { side: "bottom", detents: [0.5, 1], motion: "off", ...props }, () => [
                    s.late ? null : s.second
                        ? shown(h(DialogHeader, { key: "b" }, title), false)
                        : shown(h(DialogHeader, { key: "a" }, title), s.shows),
                ]),
            ),
    });
    drawn?.unmount();
    drawn = mount(Harness, { attachTo: document.body, global: { stubs: { teleport: false } } });
    await settle();
    return s;
}

describe("a bottom sheet's leading header, shown or hidden", () => {
    it("is marked when it opens hidden, and unmarked when it opens shown", async () => {
        await sheet({}, { shows: false });
        expect(marked()).toBe(true);
        await sheet();
        expect(marked()).toBe(false);
    });

    it("follows v-show, a style written by hand, a header put in its place and a late one", async () => {
        const s = await sheet({}, { late: true });
        s.late = false;
        await settle();
        await vi.waitFor(() => expect(marked(), "late, shown").toBe(false));
        s.shows = false;
        await settle();
        await vi.waitFor(() => expect(marked(), "v-show off").toBe(true));
        s.shows = true;
        await settle();
        await vi.waitFor(() => expect(marked(), "v-show on").toBe(false));
        header().style.display = "none";
        await settle();
        await vi.waitFor(() => expect(marked(), "by hand").toBe(true));
        header().style.display = "";
        await settle();
        s.second = true;
        await settle();
        await vi.waitFor(() => expect(marked(), "replaced by a hidden one").toBe(true));
    });

    it("is watched only while a bottom sheet with a grip is open", async () => {
        const s = await sheet({}, { open: false });
        expect(live.size, "closed").toBe(0);
        s.open = true;
        await settle();
        expect(live.size, "open").toBe(1);
        s.open = false;
        await settle();
        expect(live.size, "closed again").toBe(0);
        for (const props of [{ detents: undefined }, { side: "end" }]) {
            await sheet(props);
            expect(live.size, JSON.stringify(props)).toBe(0);
        }
    });
});

describe("a header's server markup", () => {
    const render = async (node: () => VNode) => {
        for (const name of ["window", "document", "HTMLElement", "Element", "Node"]) vi.stubGlobal(name, undefined);
        try {
            return await renderToString(createSSRApp({ render: node }));
        } finally {
            vi.unstubAllGlobals();
        }
    };
    const Own = defineComponent({ setup: () => () => h(DialogHeader, null, title) });
    const bare = (attrs: Record<string, unknown> = {}) => h(DialogHeader, attrs);
    for (const [name, node, want] of [
        ["v-show off", () => shown(bare(), false), true],
        ["v-show off on a site's own header", () => shown(h(Own), false), true],
        ["an inline display: none", () => bare({ style: { display: "none" } }), true],
        ["the same as text", () => bare({ style: "color:red;display:none" }), true],
        ["v-show on", () => shown(bare(), true), false],
        ["a style of another kind", () => bare({ style: "display:grid" }), false],
        ["a property of its own, --x-display: none", () => bare({ style: "--x-display: none" }), false],
        ["the same as an object", () => bare({ style: { "--x-display": "none" } }), false],
        ["no style", () => bare(), false],
    ] as const)
        it(`${want ? "marks" : "leaves"} ${name}`, async () => {
            const wrapped = () => h(Dialog, null, () => node());
            expect((await render(wrapped)).includes("data-unshown")).toBe(want);
        });
});

describe("the sheet's stylesheet", () => {
    it("shares the row for a header that is first and not marked, in all four rules", () => {
        const css = postcss.parse(readFileSync(join(process.cwd(), "src/components/sheet/styles.css"), "utf8"));
        const rules: string[] = [];
        css.walkRules((rule) => {
            if (/:has\(\s*>\s*\[data-slot="sheet-content-region"\]/.test(rule.selector)) rules.push(rule.selector);
        });
        expect(rules).toHaveLength(4);
        for (const selector of rules) expect(selector).toContain("[data-unshown]");
    });
});
