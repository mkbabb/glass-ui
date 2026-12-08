import { mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { h, nextTick, ref } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockTrigger from "@glass/components/dock/DockTrigger.vue";
import { HOVER_INTENT_MS } from "@glass/components/dock/constants";
import { Popover, PopoverContent } from "@glass/components/popover";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";

/**
 * The capsule slot: seats that stand in a plate of their own while the dock is open and
 * are hidden in it while it is folded.
 *
 * Unauthored, the slot renders nothing and stamps nothing. Authored, the root carries
 * `data-capsule`, the region is a trailing region with a plate beside it, the pair is one
 * toolbar under the dock's name with one roving stop across the run's seats and the
 * capsule's, and a press on a capsule seat is a press inside the dock. Folded, the
 * capsule is inert and no part of the folded face, its seats are of the dock's face, so
 * what one opened closes as the dock folds, and focus on a capsule seat, or inside what
 * it opened, moves to the folded face. The paint and the motion are the browser
 * witness's.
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
        // The capsule is no part of the folded face, so it is no persistent region of it.
        expect(root.hasAttribute("data-persistent")).toBe(false);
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

    it("folded: the run and the capsule are inert, and the open dock's stop comes back", async () => {
        const { root } = mountDock({ collapse: "closed" }, { capsule, collapsed: () => h("span", "Now") });
        await pastMount();
        await nextTick();
        expect(root.classList.contains("collapsed")).toBe(true);
        expect(root.querySelector(".dock-run")!.hasAttribute("inert")).toBe(true);
        expect(root.querySelector(".dock-capsule")!.hasAttribute("inert")).toBe(true);
        root.querySelector<HTMLElement>(".dock-layer--summary")!.click();
        await nextTick();
        await nextTick();
        expect(root.classList.contains("expanded")).toBe(true);
        expect(root.querySelector(".dock-capsule")!.hasAttribute("inert")).toBe(false);
        expect(stops(root)).toEqual(["r0"]);
    });

    it("Escape on a capsule seat folds the dock and focus moves to the folded face", async () => {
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
        expect(root.querySelector(".dock-capsule")!.hasAttribute("inert")).toBe(true);
        expect(document.activeElement).toBe(root.querySelector(".dock-layer--summary"));
    });

    it("folded to persistent seats, focus on a capsule seat moves to the first persistent seat", async () => {
        const { root, seat, wrapper } = mountDock(
            { collapse: "open" },
            { capsule, "persistent-end": () => declared("p") },
        );
        await nextTick();
        seat("c0").focus();
        (wrapper.vm as unknown as { collapse: () => void }).collapse();
        await nextTick();
        await nextTick();
        expect(root.classList.contains("collapsed")).toBe(true);
        expect(document.activeElement).toBe(seat("p"));
    });
});

describe("a press on the capsule is a press inside the dock", () => {
    it("folded, the capsule is no part of the face: the summary is the dock's disclosure", async () => {
        const { root } = mountDock({ collapse: "closed" }, { capsule });
        await pastMount();
        await nextTick();
        const summary = root.querySelector<HTMLElement>(".dock-layer--summary")!;
        expect(root.querySelector(".dock-capsule")!.hasAttribute("inert")).toBe(true);
        expect(summary.getAttribute("role")).toBe("button");
        expect(summary.getAttribute("tabindex")).toBe("0");
        expect(root.classList.contains("expanded")).toBe(false);
    });

    it("folded, a hover on the face opens the dock wherever the hidden capsule lies", async () => {
        const { root } = mountDock({ collapse: "closed" }, { capsule, collapsed: () => h("span", "Now") });
        await pastMount();
        await nextTick();
        // The folded root 100 to 190 across; the hidden capsule, out of flow at its
        // trailing edge and about as long as the face, 102 to 190.
        const place = (el: Element, left: number, right: number) => {
            (el as HTMLElement).getBoundingClientRect = () => new DOMRect(left, 500, right - left, 52);
        };
        place(root, 100, 190);
        place(root.querySelector(".dock-capsule")!, 102, 190);
        // The pointer stands above the dock, then moves onto the face (RU-3's move test
        // reads client coordinates against the page-wide record).
        const at = { clientX: 145, clientY: 526, screenX: 145, screenY: 526 };
        document.body.dispatchEvent(new MouseEvent("pointermove", { ...at, clientY: 446, bubbles: true }));
        root.dispatchEvent(new MouseEvent("pointerenter", at));
        root.dispatchEvent(new MouseEvent("mouseover", { ...at, bubbles: true }));
        root.dispatchEvent(new MouseEvent("mouseenter", at));
        root.dispatchEvent(new MouseEvent("pointermove", { ...at, bubbles: true }));
        await wait(HOVER_INTENT_MS + 40);
        await nextTick();
        expect(root.classList.contains("expanded")).toBe(true);
    });

    it("open, the pointer that leaves after a capsule press takes the linger, not the fold at once", async () => {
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

describe("what a capsule seat opened closes as the dock folds", () => {
    const settle = async () => {
        for (let i = 0; i < 4; i++) await nextTick();
    };
    // Reka mounts portalled content a task after the open flips.
    const settleOpen = async () => {
        await settle();
        await wait(30);
    };

    // A default Popover on a capsule seat (no `keepDockOpen`, no hold of the host's). The
    // fold hides the seat and makes it inert, so the popover closes on the same edge as
    // one a run seat opened, and focus inside it moves to the folded face.
    it("a popover closes on collapse(), and focus inside it moves to the summary", async () => {
        const open = ref(false);
        const wrapper = mount(GlassDock, {
            attachTo: document.body,
            props: { backdropMode: "static", collapse: "open" },
            slots: {
                default: () => ["r0", "r1"].map(declared),
                collapsed: () => h("span", "Now"),
                capsule: () =>
                    h(Popover, { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
                        h(DockTrigger, { for: "popover", "aria-label": "Music" }, () => "M"),
                        h(PopoverContent, { "aria-label": "Music" }, () =>
                            h("button", { "data-witness": "in-pop" }, "Play"),
                        ),
                    ]),
            },
            global: { stubs: { teleport: false } },
        });
        wrappers.push(wrapper);
        const root = wrapper.find(".glass-dock").element as HTMLElement;
        await settle();
        open.value = true;
        await settleOpen();
        const content = document.querySelector('[data-slot="popover-content"]');
        expect(content).not.toBeNull();
        expect(content!.hasAttribute("data-glass-dock-face")).toBe(true);
        const inside = document.querySelector<HTMLElement>('[data-witness="in-pop"]')!;
        inside.focus();
        expect(document.activeElement).toBe(inside);

        (wrapper.vm as unknown as { collapse: () => void }).collapse();
        await settle();
        expect(root.classList.contains("collapsed")).toBe(true);
        expect(open.value).toBe(false);
        expect(root.querySelector(".dock-capsule")!.hasAttribute("inert")).toBe(true);
        expect(document.activeElement).toBe(root.querySelector(".dock-layer--summary"));
    });

    it("a tooltip on a capsule seat closes on collapse()", async () => {
        const open = ref(false);
        const wrapper = mount(TooltipProvider, {
            attachTo: document.body,
            props: { delayDuration: 0 },
            slots: {
                default: () =>
                    h(GlassDock, { backdropMode: "static", collapse: "open" }, {
                        default: () => ["r0", "r1"].map(declared),
                        collapsed: () => h("span", "Now"),
                        capsule: () =>
                            h(Tooltip, { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
                                h(TooltipTrigger, { asChild: true }, () => declared("c0")),
                                h(TooltipContent, {}, () => "Theme"),
                            ]),
                    }),
            },
        });
        wrappers.push(wrapper);
        const dock = wrapper.findComponent(GlassDock);
        await settle();
        open.value = true;
        await settle();
        expect(open.value).toBe(true);
        (dock.vm as unknown as { collapse: () => void }).collapse();
        await settle();
        expect(open.value).toBe(false);
    });
});
