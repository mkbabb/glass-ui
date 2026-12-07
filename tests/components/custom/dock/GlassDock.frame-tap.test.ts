// An open dock folds when a tap goes into a frame on the page. The frame's document takes
// the press, so this document never sees it; the window's blur does, with the frame as
// the page's active element (through a shadow root, when the frame is in one). After a
// mouse press on a hover dock, and on a blur that leaves focus where it was, nothing
// folds; a press dock, which has no leave, folds after a mouse press too.
//
// happy-dom moves no focus into a frame on a press, so each case focuses the frame's
// element and sends the window's blur, as an engine does on the tap.

import { afterEach, describe, expect, it } from "vitest";
import { createApp, defineComponent, h, type App } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";

const frame = () => new Promise((resolve) => setTimeout(resolve, 40));

function press(target: EventTarget, pointerType: string): void {
    target.dispatchEvent(
        new PointerEvent("pointerdown", { bubbles: true, composed: true, button: 0, pointerType, isPrimary: true }),
    );
}

let app: App | null = null;

afterEach(() => {
    app?.unmount();
    app = null;
    document.body.innerHTML = "";
});

function mount(inside = false, props: Record<string, unknown> = { collapse: "open" }) {
    const container = document.createElement("div");
    document.body.append(container);
    const page = document.createElement("iframe");
    page.setAttribute("title", "map");
    document.body.append(page);
    const Host = defineComponent(() => () =>
        h(GlassDock, props, {
            default: () => [
                h("button", { "data-testid": "seat", type: "button" }, "Seat"),
                inside ? h("iframe", { "data-testid": "own", title: "own" }) : null,
            ],
            collapsed: () => h("span", "D"),
        }),
    );
    app = createApp(Host);
    app.mount(container);
    const dock = document.querySelector<HTMLElement>(".glass-dock")!;
    const seat = document.querySelector<HTMLButtonElement>("[data-testid='seat']")!;
    const own = document.querySelector<HTMLIFrameElement>("[data-testid='own']");
    return { dock, seat, page, own };
}

/** What an engine does on a tap inside `el`: focus moves into it, the window blurs. */
function tapInto(el: HTMLElement): void {
    el.setAttribute("tabindex", "-1");
    el.focus();
    window.dispatchEvent(new FocusEvent("blur"));
}

describe("GlassDock — a tap that goes into a frame", () => {
    it("folds an open dock after a finger's press", async () => {
        const { dock, seat, page } = mount();
        await frame();
        expect(dock.classList.contains("expanded")).toBe(true);
        press(seat, "touch");
        tapInto(page);
        await frame();
        expect(dock.classList.contains("collapsed"), "the tap is outside the dock").toBe(true);
    });

    it("keeps it open after a mouse press", async () => {
        const { dock, seat, page } = mount();
        await frame();
        press(seat, "mouse");
        tapInto(page);
        await frame();
        expect(dock.classList.contains("expanded"), "a mouse dock folds on its leave").toBe(true);
    });

    it("keeps it open on a blur that leaves focus where it was", async () => {
        const { dock, seat } = mount();
        await frame();
        press(seat, "touch");
        seat.focus();
        window.dispatchEvent(new FocusEvent("blur"));
        await frame();
        expect(dock.classList.contains("expanded"), "switching apps is not a tap").toBe(true);
    });

    it("keeps it open for a frame inside the dock", async () => {
        const { dock, seat, own } = mount(true);
        await frame();
        press(seat, "touch");
        tapInto(own!);
        await frame();
        expect(dock.classList.contains("expanded"), "the frame is the dock's own").toBe(true);
    });

    it("folds an open dock when the frame sits inside a shadow root", async () => {
        const { dock, seat } = mount();
        const host = document.createElement("div");
        document.body.append(host);
        const inner = document.createElement("iframe");
        inner.setAttribute("title", "inner");
        host.attachShadow({ mode: "open" }).append(inner);
        await frame();
        press(seat, "touch");
        tapInto(inner);
        await frame();
        expect(document.activeElement, "the page sees the host").toBe(host);
        expect(dock.classList.contains("collapsed"), "the frame is outside the dock").toBe(true);
    });

    it("folds a press dock after a mouse press", async () => {
        const { dock, seat, page } = mount(false, { collapse: "open", expandOn: "press" });
        await frame();
        expect(dock.classList.contains("expanded")).toBe(true);
        press(seat, "mouse");
        tapInto(page);
        await frame();
        expect(dock.classList.contains("collapsed"), "a press dock has no leave to fold on").toBe(true);
    });
});
