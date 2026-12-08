// A dock never reads `document.fonts` (11.2.1 row 07, carried by W-I.8 RU-242). In
// Chromium reading `ready` lays the page out, and at mount it was the dock's longest
// forced layout. A web font that lands resizes what the carrier's observer already
// watches, and a travel reads a stale box once before it starts (RU-194), so the carrier
// waits on no font, with a ResizeObserver or without one. The stub has no listener
// methods, so a listener on it throws as a read would.

import { afterEach, describe, expect, it } from "vitest";
import { createApp, defineComponent, h, type App } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";

const frame = () => new Promise((resolve) => setTimeout(resolve, 40));

let app: App | null = null;
const realObserver = globalThis.ResizeObserver;

afterEach(() => {
    app?.unmount();
    app = null;
    document.body.innerHTML = "";
    globalThis.ResizeObserver = realObserver;
    delete (document as { fonts?: unknown }).fonts;
});

/** A `document.fonts` whose `ready` counts its reads. */
function countFontReads(): { reads: number } {
    const count = { reads: 0 };
    const fonts = {
        get ready() {
            count.reads++;
            return Promise.resolve(fonts);
        },
    };
    Object.defineProperty(document, "fonts", { configurable: true, get: () => fonts });
    return count;
}

function mount(): void {
    const container = document.createElement("div");
    document.body.append(container);
    const Host = defineComponent(() => () =>
        h(GlassDock, null, {
            default: () => [h("button", { type: "button" }, "Seat")],
            collapsed: () => h("span", "D"),
        }),
    );
    app = createApp(Host);
    app.mount(container);
}

describe("GlassDock — the wait on web fonts", () => {
    it("reads no document.fonts.ready where a ResizeObserver runs", async () => {
        const count = countFontReads();
        mount();
        await frame();
        expect(count.reads).toBe(0);
    });

    it("reads none on a page with no ResizeObserver either", async () => {
        const count = countFontReads();
        globalThis.ResizeObserver = undefined as unknown as typeof ResizeObserver;
        mount();
        await frame();
        expect(count.reads).toBe(0);
    });
});
