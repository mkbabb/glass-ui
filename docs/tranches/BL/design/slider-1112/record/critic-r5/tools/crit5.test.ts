// Critic r5: round 5's new edges, read on each head and each cure (copied in for the run,
// then removed). The browser's events are trusted, so the helper marks its events so.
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
function pointer(el: EventTarget, type: string, x: number, pointerType: string, id: number): void {
    const event = new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        pointerId: id,
        pointerType,
        clientX: x,
        clientY: 10,
        button: 0,
        buttons: type === "pointerup" ? 0 : 1,
    });
    Object.defineProperty(event, "isTrusted", { value: true });
    el.dispatchEvent(event);
}

async function mountInDock(props: Record<string, unknown> = {}) {
    const holds: string[] = [];
    const show = ref(true);
    const ctx = {
        id: "spy-dock",
        orientation: ref("horizontal"),
        keepOpen: (kind?: DockHoldKind) => holds.push(`+${kind ?? "posture"}`),
        release: (kind?: DockHoldKind) => holds.push(`-${kind ?? "posture"}`),
        held: ref(false),
    } as unknown as DockContext;
    const log = { grab: 0, release: 0 };
    const Host = defineComponent({
        setup() {
            provideDockContext(ctx);
            return () =>
                h("div", [
                    show.value
                        ? h(Slider, {
                              modelValue: [50],
                              "aria-label": "Volume",
                              onGrab: () => log.grab++,
                              onRelease: () => log.release++,
                              ...props,
                          })
                        : null,
                ]);
        },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    await frame();
    const root = wrapper.element.querySelector('[data-slot="slider"]') as HTMLElement;
    return { wrapper, root, holds, show, log };
}

describe("critic r5", () => {
    beforeEach(() => {
        vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(RECT as DOMRect);
    });
    afterEach(() => {
        vi.restoreAllMocks();
        document.body.innerHTML = "";
    });

    it("gives every token back when the slider unmounts under a resting finger", async () => {
        const { wrapper, root, holds, show } = await mountInDock();
        pointer(root, "pointerdown", 150, "touch", 41);
        root.dispatchEvent(new Event("touchstart", { bubbles: true }));
        show.value = false;
        await nextTick();
        const taken = holds.filter((x) => x.startsWith("+")).length;
        const given = holds.filter((x) => x.startsWith("-")).length;
        expect({ holds, balanced: taken === given }).toMatchObject({ balanced: true });
        wrapper.unmount();
    });

    it("takes no token for a press on a disabled slider", async () => {
        const { wrapper, root, holds } = await mountInDock({ disabled: true });
        pointer(root, "pointerdown", 150, "touch", 42);
        root.dispatchEvent(new Event("touchstart", { bubbles: true }));
        pointer(window, "pointermove", 165, "touch", 42);
        pointer(root, "pointerup", 165, "touch", 42);
        await nextTick();
        expect(holds).toEqual([]);
        wrapper.unmount();
    });

    it("a mouse hold whose release never reached the window ends at the next press's release", async () => {
        // A release a page stops on its way to the window. The head ends the hold at
        // whatever release comes next; the reading here is what each build does.
        const { wrapper, root, holds } = await mountInDock();
        pointer(root, "pointerdown", 150, "mouse", 1);
        // The release is lost (no window pointerup for pointer 1).
        pointer(root, "pointerdown", 120, "mouse", 1);
        pointer(window, "pointerup", 120, "mouse", 1);
        await nextTick();
        expect(holds).toEqual(["+grasp", "-grasp"]);
        wrapper.unmount();
    });

    it("a touch hold whose release a wrapper stops ends at the next release on the page", async () => {
        // No site at origin/master stops a pointerup above a slider; the reading shows
        // what each build does if one did. The head ends the hold at any later release.
        const { wrapper, root, holds } = await mountInDock();
        root.parentElement!.addEventListener("pointerup", (e) => e.stopPropagation());
        pointer(root, "pointerdown", 150, "touch", 51);
        pointer(window, "pointermove", 165, "touch", 51);
        pointer(root, "pointerup", 165, "touch", 51);
        await nextTick();
        // A tap elsewhere on the page by another finger.
        pointer(document.body, "pointerdown", 10, "touch", 52);
        pointer(document.body, "pointerup", 10, "touch", 52);
        await nextTick();
        const grasp = holds.filter((x) => x.endsWith("grasp"));
        expect(grasp).toEqual(["+grasp", "-grasp"]);
        wrapper.unmount();
    });
});
