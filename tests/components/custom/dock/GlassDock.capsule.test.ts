import { mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import { HOVER_INTENT_MS } from "@glass/components/dock/constants";

/**
 * The capsule slot: seats that sit inside the folded face and stand in a plate of their
 * own while the dock is open.
 *
 * Unauthored, the slot renders nothing and stamps nothing. Authored, the root carries
 * `data-capsule`, the region is a trailing persistent region with a plate beside it, the
 * pair is one toolbar under the dock's name with one roving stop across the run's seats
 * and the capsule's, and a press on a capsule seat is a press inside the dock. The paint
 * and the motion are the browser witness's.
 */

const wrappers: VueWrapper[] = [];
afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
});

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const pastMount = async () => {
    const t = Date.now();
    while (Date.now() <= t) await wait(1);
};

function pointer(type: string, init: { pointerType?: string } = {}): Event {
    const event = new Event(type, { bubbles: true, cancelable: true, composed: true });
    Object.defineProperties(event, {
        pointerType: { value: init.pointerType ?? "mouse" },
        isPrimary: { value: true },
        clientX: { value: 10 },
        clientY: { value: 10 },
        button: { value: 0 },
    });
    return event;
}

const moveIn = (el: Element) =>
    el.dispatchEvent(new MouseEvent("pointermove", { bubbles: true, clientX: 1 + Math.random() * 999, clientY: 10 }));

const declared = (name: string) =>
    h("button", { "data-glass-dock-seat": "", "data-seat": name, "aria-label": name }, name);

function mountDock(
    props: Record<string, unknown>,
    slots: Record<string, () => unknown>,
    attrs: Record<string, unknown> = {},
) {
    const wrapper = mount(GlassDock, {
        attachTo: document.body,
        props: { backdropMode: "static", ...props },
        attrs,
        slots: { default: () => ["r0", "r1", "r2"].map(declared), ...slots },
    });
    wrappers.push(wrapper);
    const root = wrapper.find(".glass-dock").element as HTMLElement;
    const seat = (name: string) => root.querySelector<HTMLElement>(`[data-seat="${name}"]`)!;
    return { wrapper, root, seat };
}

const capsule = () => ["c0", "c1"].map(declared);

describe("unauthored", () => {
    it("renders no capsule and stamps nothing: the run is the toolbar", async () => {
        const { root } = mountDock({ collapse: "open" }, {}, { "aria-label": "Sections" });
        await nextTick();
        expect(root.hasAttribute("data-capsule")).toBe(false);
        expect(root.querySelector(".dock-capsule")).toBeNull();
        expect(root.querySelector(".dock-capsule-plate")).toBeNull();
        expect(root.querySelectorAll(".dock-plate")).toHaveLength(1);
        expect(root.getAttribute("role")).toBeNull();
        expect(root.querySelector(".dock-run")!.getAttribute("role")).toBe("toolbar");
        expect(root.style.getPropertyValue("--dock-capsule-px")).toBe("");
    });

    it("keeps a trailing persistent region as it was", () => {
        const { root } = mountDock({ collapse: "open" }, { "persistent-end": () => declared("p") });
        const end = root.querySelector(".dock-persistent-end")!;
        expect(end.parentElement!.classList.contains("dock-controls")).toBe(true);
        expect(end.nextElementSibling).toBeNull();
    });
});

describe("authored", () => {
    it("marks the root and renders the region and its plate", () => {
        const { root } = mountDock({ collapse: "open" }, { capsule });
        expect(root.getAttribute("data-capsule")).toBe("");
        expect(root.hasAttribute("data-persistent")).toBe(true);
        const region = root.querySelector(".dock-capsule")!;
        expect(region.classList.contains("dock-persistent")).toBe(true);
        expect(region.classList.contains("dock-persistent-end")).toBe(false);
        const plates = root.querySelectorAll(".dock-plate");
        expect(plates).toHaveLength(2);
        // The dock's own plate is the root's child and the first match; the capsule's
        // follows its region.
        expect(plates[0]!.parentElement).toBe(root);
        expect(plates[1]!.classList.contains("dock-capsule-plate")).toBe(true);
        expect(plates[1]!.getAttribute("aria-hidden")).toBe("true");
        expect(region.nextElementSibling).toBe(plates[1]);
    });

    it("the pair is one toolbar under the dock's name", async () => {
        const { root } = mountDock({ collapse: "open" }, { capsule }, {
            "aria-label": "Sections, search and day or night",
        });
        await nextTick();
        expect(root.getAttribute("role")).toBe("toolbar");
        expect(root.getAttribute("aria-orientation")).toBe("horizontal");
        expect(root.getAttribute("aria-label")).toBe("Sections, search and day or night");
        const run = root.querySelector(".dock-run")!;
        expect(run.getAttribute("role")).toBeNull();
        expect(run.getAttribute("aria-orientation")).toBeNull();
        expect(root.querySelectorAll('[role="toolbar"]')).toHaveLength(0);
    });

    it("a vertical pair is a vertical toolbar", async () => {
        const { root } = mountDock({ collapse: "open", orientation: "vertical" }, { capsule });
        await nextTick();
        expect(root.getAttribute("role")).toBe("toolbar");
        expect(root.getAttribute("aria-orientation")).toBe("vertical");
    });

    it("an undeclared child in the capsule claims the role nowhere, and a host's role stands", async () => {
        const { root } = mountDock(
            { collapse: "open" },
            { capsule: () => h("span", [declared("c0")]) },
            { role: "group" },
        );
        await nextTick();
        expect(root.getAttribute("role")).toBe("group");
        expect(root.getAttribute("aria-orientation")).toBeNull();
        expect(root.querySelector(".dock-run")!.getAttribute("role")).toBeNull();
    });

    it("the trailing persistent region stays on the dock, before the capsule", () => {
        const { root } = mountDock({ collapse: "open" }, { capsule, "persistent-end": () => declared("p") });
        const end = root.querySelector(".dock-persistent-end")!;
        expect(end.nextElementSibling!.classList.contains("dock-capsule")).toBe(true);
    });
});

describe("one roving stop for the pair", () => {
    const stops = (root: HTMLElement) =>
        [...root.querySelectorAll<HTMLElement>("[data-seat]")]
            .filter((el) => el.getAttribute("tabindex") === "0")
            .map((el) => el.dataset.seat);

    it("open: one stop, the arrows cross the gap, Home and End are the pair's ends, no wrap", async () => {
        const { root, seat } = mountDock({ collapse: "open" }, { capsule });
        await nextTick();
        expect(stops(root)).toEqual(["r0"]);
        const press = async (from: string, key: string) => {
            seat(from).dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
            await nextTick();
            return (document.activeElement as HTMLElement | null)?.dataset.seat;
        };
        expect(await press("r2", "ArrowRight")).toBe("c0");
        expect(await press("c0", "ArrowLeft")).toBe("r2");
        expect(await press("r0", "End")).toBe("c1");
        expect(await press("c1", "ArrowRight")).toBe("c1");
        expect(await press("c1", "Home")).toBe("r0");
        expect(stops(root)).toEqual(["r0"]);
    });

    it("folded: the run is inert and the stop stands among the capsule's seats", async () => {
        const { root } = mountDock({ collapse: "closed" }, { capsule });
        await nextTick();
        await nextTick();
        expect(root.classList.contains("collapsed")).toBe(true);
        expect(stops(root)).toEqual(["c0"]);
        expect(root.querySelector('[data-seat="c1"]')!.getAttribute("tabindex")).toBe("-1");
    });

    it("Escape on a capsule seat folds the dock and focus stays on the seat", async () => {
        const { root, seat } = mountDock({ collapse: "closed" }, { capsule, collapsed: () => h("span", "Now") });
        await pastMount();
        root.querySelector<HTMLElement>(".dock-layer--summary")!.click();
        await nextTick();
        await nextTick();
        expect(root.classList.contains("expanded")).toBe(true);
        seat("c1").focus();
        seat("c1").dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
        await nextTick();
        await nextTick();
        expect(root.classList.contains("collapsed")).toBe(true);
        expect(document.activeElement).toBe(seat("c1"));
    });
});

describe("a press on the capsule is a press inside the dock", () => {
    it("folded, a capsule seat's press is the seat's: the dock stays folded", async () => {
        const clicks: string[] = [];
        const { root, seat } = mountDock(
            { collapse: "closed" },
            {
                capsule: () =>
                    h("button", { "data-glass-dock-seat": "", "data-seat": "c0", onClick: () => clicks.push("c0") }),
            },
        );
        await pastMount();
        root.dispatchEvent(new MouseEvent("mouseenter"));
        moveIn(root);
        seat("c0").dispatchEvent(pointer("pointerdown"));
        seat("c0").dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
        seat("c0").dispatchEvent(pointer("pointerup"));
        seat("c0").click();
        await wait(HOVER_INTENT_MS + 200);
        await nextTick();
        expect(clicks).toEqual(["c0"]);
        expect(root.classList.contains("expanded")).toBe(false);
    });

    it("open, the pointer that leaves after a capsule press takes the idle window, not the fold at once", async () => {
        const { root, seat } = mountDock({ collapse: "closed" }, { capsule, collapsed: () => h("span", "Now") });
        root.dispatchEvent(new MouseEvent("mouseenter"));
        moveIn(root);
        await wait(HOVER_INTENT_MS + 20);
        await nextTick();
        expect(root.classList.contains("expanded")).toBe(true);
        seat("c0").dispatchEvent(pointer("pointerdown"));
        seat("c0").dispatchEvent(pointer("pointerup"));
        seat("c0").click();
        await wait(10);
        root.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: document.body }));
        await wait(300);
        await nextTick();
        expect(root.classList.contains("expanded")).toBe(true);
    });

    it("open, a trailing persistent seat's press still folds at once on the leave", async () => {
        const { root, seat } = mountDock(
            { collapse: "closed" },
            { capsule, collapsed: () => h("span", "Now"), "persistent-end": () => declared("p") },
        );
        root.dispatchEvent(new MouseEvent("mouseenter"));
        moveIn(root);
        await wait(HOVER_INTENT_MS + 20);
        await nextTick();
        expect(root.classList.contains("expanded")).toBe(true);
        seat("p").dispatchEvent(pointer("pointerdown"));
        seat("p").dispatchEvent(pointer("pointerup"));
        seat("p").click();
        await wait(10);
        root.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: document.body }));
        await nextTick();
        expect(root.classList.contains("expanded")).toBe(false);
    });
});
