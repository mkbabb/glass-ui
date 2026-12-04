// Round-6 critic's break attempts on 149's two round-6 changes: the posture hold through a
// two-finger rest, and the tap that ends itself where an element above the slider holds
// the pointer. Copied into a critic tree for the run and removed after.
import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Slider } from "@glass/components/slider";
import {
    provideDockContext,
    type DockContext,
    type DockHoldKind,
} from "@glass/components/dock/composables/dockContext";

const RECT = { x: 0, y: 0, left: 0, top: 0, right: 200, bottom: 20, width: 200, height: 20 };
const frame = async () => {
    for (let i = 0; i < 2; i++) await new Promise((r) => requestAnimationFrame(r));
    await nextTick();
};
let base = 500;
function pointer(el: EventTarget, type: string, x: number, y: number, id: number, pointerType = "touch"): void {
    const event = new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        pointerId: id,
        pointerType,
        clientX: x,
        clientY: y,
        button: 0,
        buttons: type === "pointerup" || type === "pointercancel" ? 0 : 1,
    });
    Object.defineProperty(event, "isTrusted", { value: true });
    el.dispatchEvent(event);
}

async function mountInDock() {
    const holds: string[] = [];
    const log = { update: [] as number[][], commit: [] as number[][], grab: 0, release: 0 };
    const value = ref([50]);
    const ctx = {
        id: "spy-dock",
        orientation: ref("horizontal"),
        keepOpen: (kind?: DockHoldKind) => holds.push(`+${kind ?? "posture"}`),
        release: (kind?: DockHoldKind) => holds.push(`-${kind ?? "posture"}`),
        held: ref(false),
    } as unknown as DockContext;
    const Host = defineComponent({
        setup() {
            provideDockContext(ctx);
            return () =>
                h(Slider, {
                    modelValue: value.value,
                    "aria-label": "Volume",
                    "onUpdate:modelValue": (v: number[] | undefined) => {
                        if (!v) return;
                        value.value = v;
                        log.update.push([...v]);
                    },
                    onValueCommit: (v: number[]) => log.commit.push([...v]),
                    onGrab: () => log.grab++,
                    onRelease: () => log.release++,
                });
        },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    await frame();
    return { wrapper, root: wrapper.element as HTMLElement, holds, log, value };
}

describe("round 6, the two-finger rest", () => {
    beforeEach(() => {
        base += 10;
        vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(RECT as DOMRect);
    });
    afterEach(() => {
        vi.restoreAllMocks();
        document.body.innerHTML = "";
    });

    it("gives the dock back when the page's pan cancels both resting fingers", async () => {
        const { wrapper, root, holds, log } = await mountInDock();
        pointer(root, "pointerdown", 150, 10, base);
        pointer(root, "pointerdown", 40, 10, base + 1);
        pointer(root, "pointercancel", 40, 40, base + 1);
        expect(holds).toEqual(["+posture"]);
        pointer(root, "pointercancel", 150, 40, base);
        expect(holds).toEqual(["+posture", "-posture"]);
        expect(log).toEqual({ update: [], commit: [], grab: 0, release: 0 });
        wrapper.unmount();
    });

    it("SITES: a palm of three contacts leaves the value, and keeps the dock until the last lifts", async () => {
        const { wrapper, root, holds, log } = await mountInDock();
        pointer(root, "pointerdown", 150, 10, base);
        pointer(root, "pointerdown", 120, 10, base + 1);
        pointer(root, "pointerdown", 30, 10, base + 2);
        // The third contact lifts first, with the other two still down.
        pointer(root, "pointerup", 30, 10, base + 2);
        await frame();
        const afterThird = { holds: [...holds], log: JSON.parse(JSON.stringify(log)) };
        pointer(root, "pointerup", 120, 10, base + 1);
        pointer(root, "pointerup", 150, 10, base);
        await frame();
        // Recorded either way; the expectations are SITES' two promises.
        console.log("THREE-CONTACT", JSON.stringify({ afterThird, end: { holds, log } }));
        expect(afterThird.log.update, "the value is left alone").toEqual([]);
        expect(afterThird.holds.filter((x) => x.endsWith("posture")), "the dock is held while two still rest").toEqual(["+posture"]);
        wrapper.unmount();
    });

    it("unmounting under two resting fingers gives the dock back and leaves no window listener acting", async () => {
        const { wrapper, root, holds } = await mountInDock();
        pointer(root, "pointerdown", 150, 10, base);
        pointer(root, "pointerdown", 40, 10, base + 1);
        wrapper.unmount();
        expect(holds).toEqual(["+posture", "-posture"]);
        pointer(window, "pointerup", 40, 10, base + 1);
        pointer(window, "pointerup", 150, 10, base);
        expect(holds).toEqual(["+posture", "-posture"]);
    });
});

describe("round 6, a tap inside an element that holds the pointer", () => {
    beforeEach(() => {
        base += 10;
        vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(RECT as DOMRect);
    });
    afterEach(() => {
        vi.restoreAllMocks();
        document.body.innerHTML = "";
    });

    function captureMocks() {
        const capture = new Map<number, Element>();
        const state = { released: false };
        vi.spyOn(Element.prototype, "setPointerCapture").mockImplementation(function (this: Element, id: number) {
            if (!state.released) capture.set(id, this);
        });
        vi.spyOn(Element.prototype, "hasPointerCapture").mockImplementation(function (this: Element, id: number) {
            return capture.get(id) === this;
        });
        vi.spyOn(Element.prototype, "releasePointerCapture").mockImplementation(function (this: Element, id: number) {
            if (capture.get(id) === this) capture.delete(id);
        });
        return { capture, state };
    }

    async function mountWrapped(withDock: boolean) {
        const holds: string[] = [];
        const log = { update: [] as number[][], commit: [] as number[][], grab: 0, release: 0, order: [] as string[] };
        const value = ref([75]);
        const ctx = {
            id: "spy-dock",
            orientation: ref("horizontal"),
            keepOpen: (kind?: DockHoldKind) => holds.push(`+${kind ?? "posture"}`),
            release: (kind?: DockHoldKind) => holds.push(`-${kind ?? "posture"}`),
            held: ref(false),
        } as unknown as DockContext;
        const Host = defineComponent({
            setup() {
                if (withDock) provideDockContext(ctx);
                return () =>
                    h("div", { onPointerdownCapture: (e: PointerEvent) => (e.currentTarget as Element).setPointerCapture(e.pointerId) }, [
                        h(Slider, {
                            modelValue: value.value,
                            "aria-label": "Time",
                            "onUpdate:modelValue": (v: number[] | undefined) => {
                                if (!v) return;
                                value.value = v;
                                log.update.push([...v]);
                                log.order.push("update");
                            },
                            onValueCommit: (v: number[]) => {
                                log.commit.push([...v]);
                                log.order.push("commit");
                            },
                            onGrab: () => {
                                log.grab++;
                                log.order.push("grab");
                            },
                            onRelease: () => {
                                log.release++;
                                log.order.push("release");
                            },
                        }),
                    ]);
            },
        });
        const wrapper = mount(Host, { attachTo: document.body });
        await frame();
        const rail = wrapper.element as HTMLElement;
        const root = rail.querySelector('[data-slot="slider"]') as HTMLElement;
        return { wrapper, rail, root, holds, log, value };
    }

    it("a tap on the value it already shows: no commit, one grab and one release, and the thumb follows the model after", async () => {
        const { state } = captureMocks();
        const { wrapper, rail, root, log, value } = await mountWrapped(false);
        state.released = false;
        const end = () => (state.released = true);
        window.addEventListener("pointerup", end, { capture: true, once: true });
        pointer(root, "pointerdown", 150, 10, base);
        pointer(rail, "pointerup", 150, 10, base);
        await frame();
        expect({ commit: log.commit, grab: log.grab, release: log.release }).toEqual({ commit: [], grab: 1, release: 1 });
        value.value = [40];
        await frame();
        expect(root.querySelector('[role="slider"]')?.getAttribute("aria-valuenow")).toBe("40");
        wrapper.unmount();
    });

    it("in a dock: the hand's hold and the posture both end with the tap", async () => {
        const { state } = captureMocks();
        const { wrapper, rail, root, holds, log } = await mountWrapped(true);
        state.released = false;
        window.addEventListener("pointerup", () => (state.released = true), { capture: true, once: true });
        pointer(root, "pointerdown", 50, 10, base);
        expect(holds).toEqual(["+posture"]);
        pointer(rail, "pointerup", 50, 10, base);
        await frame();
        expect(log.order).toEqual(["grab", "update", "commit", "release"]);
        expect(holds).toEqual(["+posture", "+grasp", "-posture", "-grasp"]);
        expect(root.hasAttribute("data-held")).toBe(false);
        wrapper.unmount();
    });

    it("a tap whose release the root does see after the tap ended (no wrapper) emits release once", async () => {
        const { state } = captureMocks();
        const { wrapper, root, log } = await mountWrapped(false);
        // No wrapper capture: undo the wrapper's capture so the release targets the slider.
        state.released = false;
        window.addEventListener("pointerup", () => (state.released = true), { capture: true, once: true });
        pointer(root, "pointerdown", 50, 10, base);
        const track = root.querySelector(".slider-track") as HTMLElement;
        pointer(track, "pointerup", 50, 10, base);
        pointer(track, "lostpointercapture", 50, 10, base);
        await frame();
        expect({ commit: log.commit, grab: log.grab, release: log.release }).toEqual({ commit: [[25]], grab: 1, release: 1 });
        wrapper.unmount();
    });
});
