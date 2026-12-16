// O-32 A-2—the click-integrity guard's persistent arm. A press that begins mid-morph
// is deferred because the layer swap may have put a different control under a
// stationary pointer. The #persistent / #persistent-end regions never swap and are
// never a crossfade pane, so a press there that lands its click on the same control
// passes. A full-layer press mid-morph is still swallowed.

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockTrigger from "@glass/components/dock/DockTrigger.vue";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from "@glass/components/menu";

function mountDock() {
    const onFull = vi.fn();
    const onPersistent = vi.fn();
    const onPersistentEnd = vi.fn();
    const Host = defineComponent({
        setup() {
            return () =>
                h(
                    GlassDock,
                    { collapse: "open" },
                    {
                        default: () => [
                            h("button", { "data-testid": "full", onClick: onFull }, "Full"),
                        ],
                        persistent: () =>
                            h(
                                "button",
                                { "data-testid": "persistent", onClick: onPersistent },
                                [h("span", { "data-testid": "persistent-glyph" }, "S")],
                            ),
                        "persistent-end": () =>
                            h(
                                "button",
                                { "data-testid": "persistent-end", onClick: onPersistentEnd },
                                "E",
                            ),
                    },
                );
        },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    return { wrapper, onFull, onPersistent, onPersistentEnd };
}

describe("GlassDock click integrity — a press begun mid-morph", () => {
    let priorMotionTempo = "";

    beforeEach(() => {
        priorMotionTempo = document.documentElement.style.getPropertyValue("--motion-tempo");
        document.documentElement.style.setProperty("--motion-tempo", "0.01");
    });

    afterEach(() => {
        if (priorMotionTempo) {
            document.documentElement.style.setProperty("--motion-tempo", priorMotionTempo);
        } else {
            document.documentElement.style.removeProperty("--motion-tempo");
        }
        document.body.innerHTML = "";
    });

    async function settledDockMidMorph() {
        const mounted = mountDock();
        await new Promise((resolve) => setTimeout(resolve, 50));
        await mounted.wrapper.vm.$nextTick();
        const root = mounted.wrapper.get<HTMLElement>(".glass-dock").element;
        expect(root.hasAttribute("data-morphing")).toBe(false);
        // The morph-in-flight state the guard reads—the hover-expand FLIP's marker.
        root.setAttribute("data-morphing", "");
        return mounted;
    }

    it("passes a same-control press inside #persistent", async () => {
        const { wrapper, onPersistent } = await settledDockMidMorph();
        const control = wrapper.get<HTMLElement>("[data-testid='persistent']");
        expect(control.element.closest(".dock-persistent")).not.toBeNull();
        await control.trigger("pointerdown", { button: 0 });
        await control.trigger("click");
        expect(onPersistent).toHaveBeenCalledOnce();
        wrapper.unmount();
    });

    it("passes a press on the glyph whose click lands on its #persistent button", async () => {
        const { wrapper, onPersistent } = await settledDockMidMorph();
        await wrapper.get("[data-testid='persistent-glyph']").trigger("pointerdown", { button: 0 });
        await wrapper.get("[data-testid='persistent']").trigger("click");
        expect(onPersistent).toHaveBeenCalledOnce();
        wrapper.unmount();
    });

    it("passes a same-control press inside #persistent-end", async () => {
        const { wrapper, onPersistentEnd } = await settledDockMidMorph();
        const control = wrapper.get<HTMLElement>("[data-testid='persistent-end']");
        await control.trigger("pointerdown", { button: 0 });
        await control.trigger("click");
        expect(onPersistentEnd).toHaveBeenCalledOnce();
        wrapper.unmount();
    });

    it("still swallows a same-control press on the full layer (the swap race)", async () => {
        const { wrapper, onFull } = await settledDockMidMorph();
        const control = wrapper.get<HTMLElement>("[data-testid='full']");
        await control.trigger("pointerdown", { button: 0 });
        await control.trigger("click");
        expect(onFull).not.toHaveBeenCalled();
        wrapper.unmount();
    });

    it("still swallows a #persistent press whose click lands on a different control", async () => {
        const { wrapper, onPersistent, onFull } = await settledDockMidMorph();
        await wrapper.get("[data-testid='persistent']").trigger("pointerdown", { button: 0 });
        await wrapper.get("[data-testid='full']").trigger("click");
        expect(onFull).not.toHaveBeenCalled();
        expect(onPersistent).not.toHaveBeenCalled();
        wrapper.unmount();
    });
});

// atlas U/B7 D-5 — the deferral is scoped to the race it defends: a stationary pointer the
// hover dwell opened the dock under. A phone sheet opened by its owner (or by a press inside
// the dock) is aimed at, not raced: a row pressed and clicked mid-morph is a genuine
// activation. 10.1.1 swallowed it for the whole 840 ms settle window.
describe("GlassDock click integrity — the re-aim arm", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    function mountClosed() {
        const onFull = vi.fn();
        const dockRef = { value: null as null | { expand: () => void } };
        const Host = defineComponent({
            setup() {
                return () =>
                    h(
                        GlassDock,
                        {
                            collapse: "closed",
                            orientation: "vertical",
                            ref: (r: unknown) => (dockRef.value = r as { expand: () => void }),
                        },
                        {
                            default: () => [h("button", { "data-testid": "full", onClick: onFull }, "Row")],
                            collapsed: () => h("button", { "data-testid": "summary" }, "≡"),
                        },
                    );
            },
        });
        const wrapper = mount(Host, { attachTo: document.body });
        return { wrapper, onFull, dockRef };
    }

    function pointer(el: Element, type: string, pointerType: string, at = { x: 0, y: 0 }) {
        const event = new Event(type, { bubbles: true, cancelable: true });
        Object.defineProperty(event, "pointerType", { value: pointerType });
        Object.defineProperty(event, "clientX", { value: at.x });
        Object.defineProperty(event, "clientY", { value: at.y });
        el.dispatchEvent(event);
    }

    it("passes a mid-morph row tap after the owner opened the dock", async () => {
        const { wrapper, onFull, dockRef } = mountClosed();
        await wrapper.vm.$nextTick();
        dockRef.value!.expand();
        await wrapper.vm.$nextTick();
        const root = wrapper.get<HTMLElement>(".glass-dock").element;
        root.setAttribute("data-morphing", "");
        const row = wrapper.get<HTMLElement>("[data-testid='full']").element;
        pointer(row, "pointerdown", "touch");
        row.click();
        expect(onFull).toHaveBeenCalledOnce();
        wrapper.unmount();
    });

    it("still defers a mid-morph press where the pointer stood when the hover opened the dock", async () => {
        const { wrapper, onFull, dockRef } = mountClosed();
        await wrapper.vm.$nextTick();
        const root = wrapper.get<HTMLElement>(".glass-dock").element;
        pointer(root, "pointermove", "mouse", { x: 40, y: 20 });
        dockRef.value!.expand();
        await wrapper.vm.$nextTick();
        root.setAttribute("data-morphing", "");
        const row = wrapper.get<HTMLElement>("[data-testid='full']").element;
        pointer(row, "pointerdown", "mouse", { x: 41, y: 21 });
        row.click();
        expect(onFull).not.toHaveBeenCalled();
        wrapper.unmount();
    });

    it("still swallows a mid-morph click that lands on a different control", async () => {
        const { wrapper, onFull, dockRef } = mountClosed();
        await wrapper.vm.$nextTick();
        dockRef.value!.expand();
        await wrapper.vm.$nextTick();
        wrapper.get<HTMLElement>(".glass-dock").element.setAttribute("data-morphing", "");
        pointer(wrapper.get("[data-testid='summary']").element, "pointerdown", "touch");
        wrapper.get<HTMLElement>("[data-testid='full']").element.click();
        expect(onFull).not.toHaveBeenCalled();
        wrapper.unmount();
    });
});

// The capsule is hidden while the dock is folded and comes in as the dock opens, so a press
// begun on one of its seats as a hover opens the dock is the same race as a run seat's: the
// pointer stood on the folded dock, and the seat came in under it.
describe("GlassDock click integrity — a capsule seat pressed as the dock opens", () => {
    let priorMotionTempo = "";

    beforeEach(() => {
        priorMotionTempo = document.documentElement.style.getPropertyValue("--motion-tempo");
        document.documentElement.style.setProperty("--motion-tempo", "0.01");
    });

    afterEach(() => {
        if (priorMotionTempo) {
            document.documentElement.style.setProperty("--motion-tempo", priorMotionTempo);
        } else {
            document.documentElement.style.removeProperty("--motion-tempo");
        }
        document.body.innerHTML = "";
    });

    async function hoverOpenedMidMorph() {
        const onRun = vi.fn();
        const onCapsule = vi.fn();
        const dockRef = { value: null as null | { expand: () => void } };
        const Host = defineComponent({
            setup() {
                return () =>
                    h(
                        GlassDock,
                        {
                            collapse: "closed",
                            ref: (r: unknown) => (dockRef.value = r as { expand: () => void }),
                        },
                        {
                            default: () => [h("button", { "data-testid": "run", onClick: onRun }, "Run")],
                            capsule: () => [
                                h("button", { "data-testid": "capsule", onClick: onCapsule }, "Cap"),
                            ],
                            collapsed: () => h("span", "Face"),
                        },
                    );
            },
        });
        const wrapper = mount(Host, { attachTo: document.body });
        await new Promise((resolve) => setTimeout(resolve, 30));
        const root = wrapper.get<HTMLElement>(".glass-dock").element;
        await wrapper.get(".glass-dock").trigger("pointermove", { clientX: 40, clientY: 10 });
        dockRef.value!.expand();
        await wrapper.vm.$nextTick();
        root.setAttribute("data-morphing", "");
        return { wrapper, onRun, onCapsule };
    }

    it("defers the click of a capsule seat pressed where the pointer stood", async () => {
        const { wrapper, onCapsule } = await hoverOpenedMidMorph();
        const seat = wrapper.get<HTMLElement>("[data-testid='capsule']");
        expect(seat.element.closest(".dock-capsule")).not.toBeNull();
        await seat.trigger("pointerdown", { button: 0, clientX: 40, clientY: 10 });
        await seat.trigger("click");
        expect(onCapsule).not.toHaveBeenCalled();
        wrapper.unmount();
    });

    it("defers a run seat's click under the same press", async () => {
        const { wrapper, onRun } = await hoverOpenedMidMorph();
        const seat = wrapper.get<HTMLElement>("[data-testid='run']");
        await seat.trigger("pointerdown", { button: 0, clientX: 40, clientY: 10 });
        await seat.trigger("click");
        expect(onRun).not.toHaveBeenCalled();
        wrapper.unmount();
    });
});

// A seat that acts on the press itself, as glass's own menu and select triggers do, acts
// before any click the guard holds. So while a hover opens a capsule dock and the pointer
// stays where it stood, the root carries the race mark, under which the capsule takes no
// pointer (capsule.css) and the press lands on the dock. A move off that spot is a new aim.
// happy-dom computes no `pointer-events` from a stylesheet, so the cases read the capsule's
// rule that sets it to `none` and ask whether the capsule matches it.
const NO_POINTER =
    readFileSync(resolve(process.cwd(), "src/components/dock/styles/capsule.css"), "utf8")
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .match(/([^{}]+)\{\s*pointer-events:\s*none;\s*\}/)?.[1]
        ?.trim() ?? "";

describe("GlassDock click integrity — a capsule menu seat as a hover opens the dock", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    async function openedMidMorph(by: "hover" | "press") {
        const dockRef = { value: null as null | { expand: () => void; collapse: () => void } };
        const Host = defineComponent({
            setup() {
                return () =>
                    h(
                        GlassDock,
                        {
                            collapse: "closed",
                            ref: (r: unknown) => (dockRef.value = r as typeof dockRef.value),
                        },
                        {
                            default: () => [h("button", { "data-testid": "run" }, "Run")],
                            capsule: () =>
                                h(DropdownMenu, null, () => [
                                    h(
                                        DockTrigger,
                                        { for: "dropdown", "data-testid": "menu-seat", "aria-label": "Music" },
                                        () => "M",
                                    ),
                                    h(DropdownMenuContent, null, () =>
                                        h(DropdownMenuItem, null, () => "Play"),
                                    ),
                                ]),
                            collapsed: () => h("span", { "data-testid": "face" }, "Face"),
                        },
                    );
            },
        });
        const wrapper = mount(Host, { attachTo: document.body });
        await new Promise((resolve) => setTimeout(resolve, 30));
        const root = wrapper.get<HTMLElement>(".glass-dock").element;
        await wrapper.get(".glass-dock").trigger("pointermove", { clientX: 40, clientY: 10 });
        if (by === "hover") dockRef.value!.expand();
        else wrapper.get<HTMLElement>(".dock-layer--summary").element.click();
        await wrapper.vm.$nextTick();
        expect(root.classList.contains("expanded")).toBe(true);
        root.setAttribute("data-morphing", "");
        const seat = wrapper.get<HTMLElement>("[data-testid='menu-seat']").element;
        const capsule = seat.closest(".dock-capsule")!;
        return { wrapper, root, capsule, dockRef };
    }

    it("takes the capsule off the pointer while it stays where the hover opened the dock", async () => {
        const { wrapper, root, capsule } = await openedMidMorph("hover");
        expect(NO_POINTER).not.toBe("");
        expect(capsule.matches(NO_POINTER)).toBe(true);
        root.removeAttribute("data-morphing");
        expect(capsule.matches(NO_POINTER)).toBe(false);
        wrapper.unmount();
    });

    it("gives the capsule back once the pointer moves to aim", async () => {
        const { wrapper, capsule } = await openedMidMorph("hover");
        await wrapper.get(".glass-dock").trigger("pointermove", { clientX: 43, clientY: 12 });
        expect(capsule.matches(NO_POINTER)).toBe(true);
        await wrapper.get(".glass-dock").trigger("pointermove", { clientX: 48, clientY: 10 });
        expect(capsule.matches(NO_POINTER)).toBe(false);
        wrapper.unmount();
    });

    it("leaves the capsule live when a press opened the dock, and as the dock folds", async () => {
        const pressed = await openedMidMorph("press");
        expect(pressed.capsule.matches(NO_POINTER)).toBe(false);
        pressed.wrapper.unmount();
        const { wrapper, capsule, dockRef } = await openedMidMorph("hover");
        dockRef.value!.collapse();
        await wrapper.vm.$nextTick();
        expect(capsule.matches(NO_POINTER)).toBe(false);
        wrapper.unmount();
    });
});

// Under Reduce Motion the dock's glass eases open on the reduced clock and the capsule's seats
// fade in where they land; the carrier marks that ease `data-morphing`, as it marks a morph, so
// the capsule stays off the pointer for it too.
// A finger never hovers, so a dock its long press pinned open is no hover's race: the
// capsule stays live for the next tap, which is aimed. A dock with no capsule carries no
// mark.
describe("GlassDock click integrity — the capsule's race under a fade and a finger", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    function touch(el: Element, type: string, at = { x: 300, y: 10 }) {
        const event = new Event(type, { bubbles: true, cancelable: true, composed: true });
        Object.defineProperties(event, {
            pointerType: { value: "touch" },
            isPrimary: { value: true },
            pointerId: { value: 7 },
            clientX: { value: at.x },
            clientY: { value: at.y },
            button: { value: 0 },
        });
        el.dispatchEvent(event);
    }

    it("takes the capsule off the pointer through the Reduce Motion ease of a hover open", async () => {
        const dockRef = { value: null as null | { expand: () => void } };
        const Host = defineComponent({
            setup: () => () =>
                h(
                    GlassDock,
                    { collapse: "closed", ref: (r: unknown) => (dockRef.value = r as typeof dockRef.value) },
                    {
                        default: () => [h("button", "Run")],
                        capsule: () => [h("button", { "data-testid": "cap" }, "Cap")],
                        collapsed: () => h("span", "Face"),
                    },
                ),
        });
        const wrapper = mount(Host, { attachTo: document.body });
        await new Promise((resolve) => setTimeout(resolve, 30));
        const root = wrapper.get<HTMLElement>(".glass-dock").element;
        await wrapper.get(".glass-dock").trigger("pointermove", { clientX: 40, clientY: 10 });
        dockRef.value!.expand();
        await wrapper.vm.$nextTick();
        root.setAttribute("data-morphing", "");
        const capsule = wrapper.get("[data-testid='cap']").element.closest(".dock-capsule")!;
        expect(capsule.matches(NO_POINTER)).toBe(true);
        root.removeAttribute("data-morphing");
        expect(capsule.matches(NO_POINTER)).toBe(false);
        wrapper.unmount();
    });

    it("leaves the capsule live in a dock a finger's long press opened", async () => {
        const Host = defineComponent({
            setup: () => () =>
                h(
                    GlassDock,
                    { collapse: "closed" },
                    {
                        default: () => [h("button", "Run")],
                        "persistent-end": () => h("button", { "data-testid": "gear" }, "G"),
                        capsule: () => [h("button", { "data-testid": "cap" }, "Cap")],
                    },
                ),
        });
        const wrapper = mount(Host, { attachTo: document.body });
        await new Promise((resolve) => setTimeout(resolve, 30));
        const root = wrapper.get<HTMLElement>(".glass-dock").element;
        const gear = wrapper.get("[data-testid='gear']").element;
        touch(gear, "pointerdown");
        await new Promise((resolve) => setTimeout(resolve, 520));
        await wrapper.vm.$nextTick();
        expect(root.classList.contains("expanded")).toBe(true);
        touch(gear, "pointerup");
        root.setAttribute("data-morphing", "");
        const capsule = wrapper.get("[data-testid='cap']").element.closest(".dock-capsule")!;
        expect(capsule.matches(NO_POINTER)).toBe(false);
        wrapper.unmount();
    });

    it("writes the race mark only on a dock with a capsule", async () => {
        const dockRef = { value: null as null | { expand: () => void } };
        const Host = defineComponent({
            setup: () => () =>
                h(
                    GlassDock,
                    { collapse: "closed", ref: (r: unknown) => (dockRef.value = r as typeof dockRef.value) },
                    {
                        default: () => [h("button", "Run")],
                        collapsed: () => h("span", "Face"),
                    },
                ),
        });
        const wrapper = mount(Host, { attachTo: document.body });
        await new Promise((resolve) => setTimeout(resolve, 30));
        const root = wrapper.get<HTMLElement>(".glass-dock").element;
        await wrapper.get(".glass-dock").trigger("pointermove", { clientX: 40, clientY: 10 });
        dockRef.value!.expand();
        await wrapper.vm.$nextTick();
        expect(root.classList.contains("expanded")).toBe(true);
        expect(root.hasAttribute("data-press-race")).toBe(false);
        wrapper.unmount();
    });
});
