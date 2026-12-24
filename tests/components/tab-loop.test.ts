// Tab goes round an overlay by the stops focus can reach: a control in a closed region isn't one.
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { loopTab } from "@glass/components/_shared/overlay";

const checked = Object.getOwnPropertyDescriptor(Element.prototype, "checkVisibility");
beforeEach(() => {
    // The browser's own answer, for the one thing the sheet would tell it here.
    Object.defineProperty(Element.prototype, "checkVisibility", {
        configurable: true,
        value(this: Element) {
            return !this.closest("[hidden]");
        },
    });
});
afterEach(() => {
    if (checked) Object.defineProperty(Element.prototype, "checkVisibility", checked);
    else delete (Element.prototype as Partial<Element>).checkVisibility;
    document.body.innerHTML = "";
});

function plate(html: string) {
    const el = document.createElement("div");
    el.innerHTML = html;
    el.addEventListener("keydown", loopTab);
    document.body.append(el);
    const press = (from: string, init: KeyboardEventInit = {}) => {
        el.querySelector<HTMLElement>(`#${from}`)!.focus();
        const event = new KeyboardEvent("keydown", { key: "Tab", bubbles: true, cancelable: true, ...init });
        document.activeElement!.dispatchEvent(event);
        return { at: document.activeElement!.id, taken: event.defaultPrevented };
    };
    return { el, press };
}

const CLOSED = (id: string) => `<div hidden="until-found"><button id="${id}">x</button></div>`;

describe("loopTab", () => {
    it("passes over a closed region at either end", () => {
        const { press } = plate(`${CLOSED("up")}<button id="a">a</button><button id="b">b</button>${CLOSED("down")}`);
        expect(press("b")).toEqual({ at: "a", taken: true });
        expect(press("a", { shiftKey: true })).toEqual({ at: "b", taken: true });
    });

    it("leaves every other press to the browser", () => {
        const { press } = plate(`<button id="a">a</button><button id="b">b</button>`);
        expect(press("a").taken).toBe(false);
        expect(press("b", { shiftKey: true }).taken).toBe(false);
        expect(press("b", { ctrlKey: true }).taken).toBe(false);
    });

    it("passes over an inert part and a disabled one, and stays where one stop is left", () => {
        const { press } = plate(`<button id="a">a</button><div inert><button>x</button></div><button disabled>y</button>`);
        expect(press("a")).toEqual({ at: "a", taken: true });
    });

    it("counts a focusable mark in a drawing", () => {
        const { press } = plate(`<button id="a">a</button><svg><circle id="dot" tabindex="0" /></svg>`);
        expect(press("dot").at).toBe("a");
        expect(press("a", { shiftKey: true }).at).toBe("dot");
    });

    it("answers once, in the inner of two overlays", () => {
        const { el, press } = plate(`<button id="a">a</button><div id="in"><button id="b">b</button></div>`);
        el.querySelector("#in")!.addEventListener("keydown", (e) => loopTab(e as KeyboardEvent));
        expect(press("b").at).toBe("b");
    });
});
