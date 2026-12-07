// A CardHeader reads scroll only while it shrinks, and only its host's: one that does not
// shrink adds no scroll listener, where the page's own scroll used to stand in for the host
// it does not have, and one given `shrink` or losing it after it mounts starts or stops.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { nextTick } from "vue";
import { CardHeader } from "@glass/components/card";

const frame = () => new Promise((r) => setTimeout(r, 0));
const scrolls = (spy: { mock: { calls: unknown[][] } }) =>
    spy.mock.calls.filter(([type]) => type === "scroll").length;

afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = "";
});

async function header(shrink: boolean) {
    const host = document.createElement("div");
    host.className = "card-scroll-host";
    document.body.append(host);
    const spies = {
        host: vi.spyOn(host, "addEventListener"),
        hostOff: vi.spyOn(host, "removeEventListener"),
        document: vi.spyOn(document, "addEventListener"),
        window: vi.spyOn(window, "addEventListener"),
    };
    const wrapper = mount(CardHeader, {
        props: { shrink },
        slots: { default: "Title" },
        attachTo: host,
    });
    await nextTick();
    await frame();
    return { wrapper, spies };
}

describe("CardHeader's scroll reading", () => {
    it("a header that does not shrink listens nowhere", async () => {
        const { spies } = await header(false);
        expect([
            scrolls(spies.document),
            scrolls(spies.window),
            scrolls(spies.host),
        ]).toEqual([0, 0, 0]);
    });

    it("a header that shrinks listens on its host", async () => {
        const { spies } = await header(true);
        expect([scrolls(spies.document), scrolls(spies.window)]).toEqual([0, 0]);
        expect(scrolls(spies.host)).toBeGreaterThan(0);
    });

    it("a header given shrink after it mounts starts listening on its host", async () => {
        const { wrapper, spies } = await header(false);
        await wrapper.setProps({ shrink: true });
        await frame();
        expect([scrolls(spies.document), scrolls(spies.window)]).toEqual([0, 0]);
        expect(scrolls(spies.host)).toBeGreaterThan(0);
    });

    it("a header that loses shrink stops listening, and listens nowhere else", async () => {
        const { wrapper, spies } = await header(true);
        await wrapper.setProps({ shrink: false });
        await frame();
        expect([scrolls(spies.document), scrolls(spies.window)]).toEqual([0, 0]);
        expect(scrolls(spies.hostOff)).toBeGreaterThan(0);
    });
});
