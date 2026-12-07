// A dock mounted inside an open shadow root keeps its seat presses. On `document` and
// `window` a press inside a shadow root is retargeted to the outermost host, which the
// dock does not contain, so a test against `event.target` read the dock's own seat press
// as a press outside and folded the dock. The press is read from its composed path.
//
// happy-dom does not retarget a composed event at the document, so the press is
// dispatched as the document sees it: on the host, carrying the composed path the engine
// would give it (the seat, up through the shadow root and the host). The browser witness
// (docs, dock-frames) presses a real shadow-rooted dock in both engines.

import { afterEach, describe, expect, it } from "vitest";
import { createApp, defineComponent, h, type App } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";

const frame = () => new Promise((resolve) => setTimeout(resolve, 40));

function press(target: EventTarget, path?: EventTarget[]): void {
    const event = new PointerEvent("pointerdown", {
        bubbles: true,
        composed: true,
        button: 0,
        pointerType: "mouse",
        isPrimary: true,
    });
    if (path) Object.defineProperty(event, "composedPath", { value: () => path });
    target.dispatchEvent(event);
}

/** The composed path of a press on `el` inside a shadow root, as the engine builds it. */
function pathOf(el: Node): EventTarget[] {
    const path: EventTarget[] = [];
    let node: Node | null = el;
    while (node) {
        path.push(node);
        node = node instanceof ShadowRoot ? node.host : node.parentNode;
    }
    path.push(window);
    return path;
}

let app: App | null = null;

afterEach(() => {
    app?.unmount();
    app = null;
    document.body.innerHTML = "";
});

function mountInShadow() {
    const host = document.createElement("div");
    document.body.append(host);
    const shadow = host.attachShadow({ mode: "open" });
    const container = document.createElement("div");
    shadow.append(container);
    const Host = defineComponent(() => () =>
        h(GlassDock, { collapse: "open" }, {
            default: () => [h("button", { "data-testid": "seat", type: "button" }, "Seat")],
            collapsed: () => h("span", "D"),
        }),
    );
    app = createApp(Host);
    app.mount(container);
    const dock = shadow.querySelector<HTMLElement>(".glass-dock")!;
    const seat = shadow.querySelector<HTMLButtonElement>("[data-testid='seat']")!;
    return { host, dock, seat };
}

describe("GlassDock — a dock inside a shadow root", () => {
    it("keeps its posture on a press on its own seat", async () => {
        const { host, dock, seat } = mountInShadow();
        await frame();
        expect(dock.classList.contains("expanded")).toBe(true);

        press(host, pathOf(seat));
        await frame();
        expect(dock.classList.contains("expanded"), "a seat press is inside the dock").toBe(true);
    });

    it("folds on a press outside it", async () => {
        const { dock } = mountInShadow();
        await frame();
        const outside = document.createElement("button");
        document.body.append(outside);

        press(outside);
        await frame();
        expect(dock.classList.contains("collapsed"), "a press on the page is outside").toBe(true);
    });
});
