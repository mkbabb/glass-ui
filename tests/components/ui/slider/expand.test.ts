// The expanded view is on by default. Its body (the track and the thumbs) is a manual
// popover, so while the slider is in use it floats in the top layer over the root's box,
// and the shell, the track's ground, grows round the band there. `expand` false keeps the
// slider at rest with neither; `loupe` changes nothing. The root's box is the root's in
// every case.
import { readFileSync } from "node:fs";
import { mount } from "@vue/test-utils";
import { KeepAlive, defineComponent, h, nextTick, ref } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Slider } from "@glass/components/slider";

const css = readFileSync("src/components/slider/styles.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

describe("the expanded view", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    const cases: [string, Record<string, unknown>, boolean][] = [
        ["by default", {}, true],
        ["with expand false", { expand: false }, false],
        ["with the loupe", { loupe: true }, true],
    ];

    for (const [name, props, on] of cases) {
        it(`${name}: ${on ? "a floating body and a shell" : "neither"}`, async () => {
            const wrapper = mount(Slider, {
                props: { modelValue: [40], "aria-label": "Level", ...props },
                attachTo: document.body,
            });
            await nextTick();
            const root = wrapper.element as HTMLElement;
            const body = root.querySelector(".slider-body");
            expect(body).not.toBeNull();
            expect(body?.getAttribute("popover") ?? null).toBe(on ? "manual" : null);
            expect(root.querySelectorAll(".slider-shell")).toHaveLength(on ? 1 : 0);
            expect(root.hasAttribute("data-expand")).toBe(on);
            // The track and every thumb are the body's; reka's form input stays the root's.
            expect(body?.querySelector(".slider-track")).not.toBeNull();
            expect(body?.querySelectorAll(".slider-thumb")).toHaveLength(1);
            wrapper.unmount();
        });
    }

    it("says the value while held when the site gives valueText, inside the floating body", async () => {
        const text = (value: number) => `${value}%`;
        for (const [props, readouts] of [
            [{ valueText: text }, 1],
            [{}, 0],
            [{ valueText: text, expand: false }, 0],
        ] as const) {
            const wrapper = mount(Slider, {
                props: { modelValue: [40], "aria-label": "Level", ...props },
                attachTo: document.body,
            });
            await nextTick();
            const root = wrapper.element as HTMLElement;
            const readout = root.querySelectorAll(".slider-body > .slider-readout");
            expect(readout).toHaveLength(readouts);
            // The readout's appearance is a third motion on a press: the root says so.
            expect(root.getAttribute("data-motion-count")).toBe(readouts ? "3" : null);
            if (readouts) {
                expect(readout[0].textContent).toBe("40%");
                expect(readout[0].getAttribute("aria-hidden")).toBe("true");
            }
            wrapper.unmount();
        }
    });

    it("rides the readout inside the slider's own box where it fits, and holds a wider one centred, inside the slider's row and the screen", () => {
        expect(css).toMatch(
            /--slider-spare: calc\(\s*var\(--slider-travel\) \+ var\(--slider-track-height, 0\.375rem\) - var\(--slider-readout-len\)\s*\);/,
        );
        // Between the band's two ends where it fits; centred on the band where it is wider;
        // then inside the room the script reads beside the band.
        expect(css).toMatch(
            /--slider-ride: calc\(\s*var\(--slider-sign\) \*\s*clamp\(\s*-1 \* var\(--slider-room-start, 0px\),\s*clamp\(\s*min\(0px, var\(--slider-spare\) \/ 2\),\s*var\(--slider-half\) \+ var\(--slider-pa, 0\) \* var\(--slider-travel\) -\s*var\(--slider-readout-len\) \/ 2,\s*max\(var\(--slider-spare\), var\(--slider-spare\) \/ 2\)\s*\),\s*var\(--slider-spare\) \+ var\(--slider-room-end, 0px\)\s*\)/,
        );
    });

    it("a resting mouse marks the root, and a finger does not", async () => {
        const wrapper = mount(Slider, {
            props: { modelValue: [40], "aria-label": "Level" },
            attachTo: document.body,
        });
        await nextTick();
        const root = wrapper.element as HTMLElement;
        root.dispatchEvent(new PointerEvent("pointerenter", { pointerType: "touch" }));
        await nextTick();
        expect(root.hasAttribute("data-hover")).toBe(false);
        root.dispatchEvent(new PointerEvent("pointerenter", { pointerType: "mouse" }));
        await nextTick();
        expect(root.hasAttribute("data-hover")).toBe(true);
        root.dispatchEvent(new PointerEvent("pointerleave", { pointerType: "mouse" }));
        await nextTick();
        expect(root.hasAttribute("data-hover")).toBe(false);
        wrapper.unmount();
    });

    it("grows g/2 under a resting mouse after 120 ms, and g on a press or Tab, on one 200 ms clock", () => {
        expect(css).toMatch(/--slider-open: calc\(var\(--slider-g\) \* var\(--slider-open-k\)\);/);
        expect(css).toMatch(/\[data-hover\] \{[^}]*--slider-open-k: 0\.5;[^}]*--slider-grow-delay: 120ms;/);
        expect(css).toMatch(/:is\(\[data-held\], \[data-pressed\], \[data-focus-key\]\) \{[^}]*--slider-open-k: 1;/);
        expect(css).toMatch(/transition: clip-path var\(--duration-fast\) var\(--ease-out\) var\(--slider-grow-delay\);/);
        // The floating body takes no pointer, so the page's hit test answers at the root's
        // box; the margin past the root takes the drag while in use, unless the page has a
        // layer over the root beside it, and nothing once use ends.
        expect(css).toMatch(/\.slider-body:popover-open \{[^}]*pointer-events: none;/);
        expect(css).toMatch(/\.slider-body:popover-open > \.slider-shell::before \{[^}]*clip-path: var\(--slider-reach, inset\(50%\)\);/);
        expect(css).toMatch(/\[data-hover\]\):not\(\[data-reach-off\]\)\s*\.slider-body:popover-open\s*> \.slider-shell::before \{\s*pointer-events: auto;/);
    });

    it("keeps each corner in one token: the band's and the grown ground's", () => {
        expect(css).toMatch(/--slider-radius: var\(--slider-half\);/);
        expect(css).toMatch(/--slider-body-radius: calc\(var\(--slider-radius\) \+ var\(--slider-g\)\);/);
        // Geometry reads the band's half height, never a corner.
        const geometry = css.replace(/border-radius:[^;]*;|round calc\([^;]*;|round var\(--slider-radius\)\)|--slider-body-radius:[^;]*;|--slider-radius:[^;]*;/g, "");
        expect(geometry).not.toMatch(/var\(--slider-(radius|body-radius)\)/);
    });

    it("lands when a KeepAlive puts it away in use, and floats again on its next hover", async () => {
        const shown = ref(true);
        const Other = defineComponent({ render: () => h("p", "other") });
        const Host = defineComponent({
            setup: () => () =>
                h(KeepAlive, null, [shown.value ? h(Slider, { modelValue: [40], "aria-label": "Level" }) : h(Other)]),
        });
        const wrapper = mount(Host, { attachTo: document.body });
        await nextTick();
        const root = wrapper.find(".glass-slider").element as HTMLElement;
        const body = root.querySelector(".slider-body") as HTMLElement;
        // The test's DOM has no popover and no animation list: the body's popover is a flag.
        const page = document as Document & { getAnimations?: () => Animation[] };
        const listed = typeof page.getAnimations === "function";
        if (!listed) page.getAnimations = () => [];
        let open = false;
        Object.assign(body, { showPopover: () => void (open = true), hidePopover: () => void (open = false) });
        const matches = body.matches.bind(body);
        body.matches = ((selector: string) => (selector === ":popover-open" ? open : matches(selector))) as typeof body.matches;
        const frames = vi.spyOn(window, "requestAnimationFrame");
        const settle = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
        root.dispatchEvent(new PointerEvent("pointerenter", { pointerType: "mouse" }));
        await nextTick();
        await settle(50);
        expect(open).toBe(true);
        shown.value = false;
        await nextTick();
        expect(open).toBe(false);
        expect(root.hasAttribute("data-hover")).toBe(false);
        // No frame loop runs on the slider while it is put away.
        await settle(50);
        const before = frames.mock.calls.length;
        await settle(100);
        expect(frames.mock.calls.length).toBe(before);
        shown.value = true;
        await nextTick();
        expect(root.hasAttribute("data-hover")).toBe(false);
        root.dispatchEvent(new PointerEvent("pointerenter", { pointerType: "mouse" }));
        await nextTick();
        await settle(50);
        expect(root.hasAttribute("data-hover")).toBe(true);
        expect(open).toBe(true);
        frames.mockRestore();
        if (!listed) delete (page as { getAnimations?: () => Animation[] }).getAnimations;
        wrapper.unmount();
    });

    it("anchors its body to its root where the engine anchors, with a name of its own", async () => {
        expect(css).toMatch(/@supports \(anchor-name: --a\) \{\s*\.slider-body:popover-open:not\(\[data-placed\]\) \{\s*inset: anchor\(top\) auto auto anchor\(left\);/);
        const a = mount(Slider, { props: { modelValue: [40], "aria-label": "A" }, attachTo: document.body });
        const b = mount(Slider, { props: { modelValue: [40], "aria-label": "B" }, attachTo: document.body });
        await nextTick();
        const page = document as Document & { getAnimations?: () => Animation[] };
        const listed = typeof page.getAnimations === "function";
        if (!listed) page.getAnimations = () => [];
        const names: string[] = [];
        for (const w of [a, b]) {
            const root = w.element as HTMLElement;
            const body = root.querySelector<HTMLElement>(".slider-body")!;
            const name = () => [root.style.getPropertyValue("anchor-name"), body.style.getPropertyValue("position-anchor")];
            // At rest nothing is named: inside a fieldset Chromium drew no slider that was.
            expect(name()).toEqual(["", ""]);
            let open = false;
            Object.assign(body, { showPopover: () => void (open = true), hidePopover: () => void (open = false) });
            const matches = body.matches.bind(body);
            body.matches = ((selector: string) => (selector === ":popover-open" ? open : matches(selector))) as typeof body.matches;
            root.dispatchEvent(new PointerEvent("pointerenter", { pointerType: "mouse" }));
            await new Promise((ok) => setTimeout(ok, 50));
            expect(open).toBe(true);
            expect(name()[0]).toMatch(/^--glass-slider-\d+$/);
            expect(name()[1]).toBe(name()[0]);
            names.push(name()[0]!);
        }
        if (!listed) delete (page as { getAnimations?: () => Animation[] }).getAnimations;
        expect(names[1]).not.toBe(names[0]);
        for (const w of [a, b]) {
            w.unmount();
        }
    });

    it("is placed by script while a box round it moves, and asks that box alone, never the page", async () => {
        const page = vi.fn(() => []);
        vi.stubGlobal("CSSTransition", class {});
        const own = Object.getOwnPropertyDescriptor(document, "getAnimations");
        Object.defineProperty(document, "getAnimations", { configurable: true, value: page });
        const mover = document.body.appendChild(document.createElement("div"));
        const slide = { playState: "running", effect: { target: mover, getKeyframes: () => [{ translate: "0 8px" }] } };
        mover.getAnimations = () => [slide as unknown as Animation];
        const wrapper = mount(Slider, { props: { modelValue: [40], "aria-label": "Level" }, attachTo: mover });
        await nextTick();
        const root = wrapper.element as HTMLElement;
        const body = root.querySelector<HTMLElement>(".slider-body")!;
        let open = false;
        Object.assign(body, { showPopover: () => void (open = true), hidePopover: () => void (open = false) });
        const matches = body.matches.bind(body);
        body.matches = ((selector: string) => (selector === ":popover-open" ? open : matches(selector))) as typeof body.matches;
        root.dispatchEvent(new PointerEvent("pointerenter", { pointerType: "mouse" }));
        await new Promise((ok) => setTimeout(ok, 50));
        expect(open).toBe(true);
        expect(body.hasAttribute("data-placed")).toBe(true);
        slide.playState = "finished";
        await new Promise((ok) => setTimeout(ok, 50));
        expect(body.hasAttribute("data-placed")).toBe(false);
        expect(page).not.toHaveBeenCalled();
        wrapper.unmount();
        if (own) Object.defineProperty(document, "getAnimations", own);
        else delete (document as Partial<Document>).getAnimations;
        vi.unstubAllGlobals();
    });
});
