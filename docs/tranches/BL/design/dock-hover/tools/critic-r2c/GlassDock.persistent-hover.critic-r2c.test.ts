import { mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import { HOVER_INTENT_MS } from "@glass/components/dock/constants";

/**
 * The round-2 critic's (critic-r2c) cases beside the cure's file and round 1's. The pill as in those files: the
 * root 100 to 300 across and 500 to 552 down. `mirror` lays the end region at the leading edge (108 to 174, the
 * switch 108 to 152) and the face after it (180 to 292), as a right-to-left dock lays them.
 */

const wrappers: VueWrapper[] = [];
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
type Box = [number, number, number, number];
function place(el: Element | null, [l, t, r, b]: Box) {
    if (!el) throw new Error("no element to place");
    (el as HTMLElement).getBoundingClientRect = () => new DOMRect(l, t, r - l, b - t);
}
function mountDock(mirror = false) {
    const wrapper = mount(GlassDock, {
        attachTo: document.body,
        props: { collapse: "closed", backdropMode: "static" },
        slots: {
            default: () => [h("button", { "data-seat": "a" }, "A")],
            collapsed: () => h("span", { class: "face" }, "Today"),
            "persistent-end": () => h("button", { class: "switch", "aria-label": "Dark mode" }),
        },
    });
    wrappers.push(wrapper);
    const root = wrapper.find(".glass-dock").element as HTMLElement;
    place(root, [100, 500, 300, 552]);
    place(root.querySelector(".dock-persistent-end"), mirror ? [108, 506, 174, 546] : [226, 506, 292, 546]);
    return { root, sw: root.querySelector<HTMLElement>(".switch")!, face: root.querySelector<HTMLElement>(".face")! };
}
const expanded = (root: HTMLElement) => root.classList.contains("expanded");
const mouse = (type: string, at: readonly [number, number]) =>
    new MouseEvent(type, { clientX: at[0], clientY: at[1], bubbles: type !== "mouseenter" && type !== "mouseleave" });

afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
});

describe("critic-r2c: the persistent end's part", () => {
    it("an engine that sends the enter before the over still leaves a dock entered on the switch folded", async () => {
        const { root, sw } = mountDock();
        root.dispatchEvent(mouse("mouseenter", [270, 526]));
        sw.dispatchEvent(mouse("mouseover", [270, 526]));
        sw.dispatchEvent(mouse("mousemove", [270, 526]));
        await wait(HOVER_INTENT_MS * 4);
        await nextTick();
        expect(expanded(root)).toBe(false);
    });

    it("an end region laid at the leading edge (right to left) holds its own part; the face after it opens", async () => {
        const { root, sw, face } = mountDock(true);
        sw.dispatchEvent(mouse("mouseover", [104, 526]));
        root.dispatchEvent(mouse("mouseenter", [104, 526]));
        sw.dispatchEvent(mouse("mousemove", [130, 526]));
        await wait(HOVER_INTENT_MS * 4);
        await nextTick();
        expect(expanded(root), "opened on the leading end region").toBe(false);
        face.dispatchEvent(mouse("mouseover", [240, 526]));
        face.dispatchEvent(mouse("mousemove", [240, 526]));
        await wait(HOVER_INTENT_MS + 60);
        await nextTick();
        expect(expanded(root)).toBe(true);
    });
});
