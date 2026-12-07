// Whether focus sits inside a plate, across shadow roots. happy-dom does not retarget focus
// across a shadow root, so each tree's `activeElement` is set as a browser reports it: the
// document names the outermost host, each shadow root the next host down, the last the field.
import { afterEach, describe, expect, it } from "vitest";
import { holdsFocus } from "@glass/components/_shared/overlay/focus-return";

const undo: (() => void)[] = [];
afterEach(() => {
    for (const u of undo.splice(0)) u();
    document.body.innerHTML = "";
});

function activeIn(tree: Document | ShadowRoot, el: Element | null) {
    Object.defineProperty(tree, "activeElement", { configurable: true, get: () => el });
    undo.push(() => delete (tree as unknown as Record<string, unknown>).activeElement);
}

/** A web component: a host whose open shadow root holds an input. */
function field() {
    const host = document.createElement("x-field");
    const root = host.attachShadow({ mode: "open" });
    const input = document.createElement("input");
    root.append(input);
    return { host, root, input };
}

describe("holdsFocus", () => {
    it("a plate in the page holding a web component's field", () => {
        const plate = document.createElement("div");
        const f = field();
        plate.append(f.host);
        document.body.append(plate);
        activeIn(document, f.host);
        activeIn(f.root, f.input);
        expect(holdsFocus(plate)).toBe(true);
    });

    it("a plate in the page, the focused web component beside it", () => {
        const plate = document.createElement("div");
        const f = field();
        document.body.append(plate, f.host);
        activeIn(document, f.host);
        activeIn(f.root, f.input);
        expect(holdsFocus(plate)).toBe(false);
    });

    it("a plate inside a shadow root holding a web component's field", () => {
        const house = document.createElement("x-house");
        const layer = house.attachShadow({ mode: "open" });
        const plate = document.createElement("div");
        const f = field();
        plate.append(f.host);
        layer.append(plate);
        document.body.append(house);
        activeIn(document, house);
        activeIn(layer, f.host);
        activeIn(f.root, f.input);
        expect(holdsFocus(plate)).toBe(true);
    });

    it("a plate inside a shadow root, focus on a field beside it in the same root", () => {
        const house = document.createElement("x-house");
        const layer = house.attachShadow({ mode: "open" });
        const plate = document.createElement("div");
        const beside = document.createElement("input");
        layer.append(plate, beside);
        document.body.append(house);
        activeIn(document, house);
        activeIn(layer, beside);
        expect(holdsFocus(plate)).toBe(false);
    });
});
