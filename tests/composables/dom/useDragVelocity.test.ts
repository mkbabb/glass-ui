// The drag's velocity window opens at a press on its host and closes at that pointer's
// release. Another finger's lift, which a slider lets on to the page while its own
// finger still slides, does not close it.
import { mount } from "@vue/test-utils";
import { afterEach, expect, it, vi } from "vitest";
import { defineComponent, h, ref } from "vue";

import { useDragVelocity } from "@glass/composables/dom/useDragVelocity";

function pointer(el: EventTarget, type: string, pointerId?: number): void {
    const init: PointerEventInit = { bubbles: true, cancelable: true, clientX: 10 };
    if (pointerId !== undefined) init.pointerId = pointerId;
    el.dispatchEvent(new PointerEvent(type, init));
}

function mountHost() {
    let dragging = ref(false) as { readonly value: boolean };
    const w = mount(
        defineComponent({
            setup() {
                const host = ref<HTMLElement | null>(null);
                dragging = useDragVelocity({
                    host: () => host.value,
                    respectReducedMotion: false,
                }).dragging;
                return () => h("div", { ref: host });
            },
        }),
        { attachTo: document.body },
    );
    return { w, host: w.element as HTMLElement, dragging: () => dragging.value };
}

afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = "";
});

it("closes at its own pointer's release, not at another finger's", () => {
    const { w, host, dragging } = mountHost();
    pointer(host, "pointerdown", 3);
    expect(dragging()).toBe(true);
    pointer(window, "pointerup", 4);
    pointer(window, "pointercancel", 5);
    expect(dragging()).toBe(true);
    pointer(window, "pointerup", 3);
    expect(dragging()).toBe(false);
    w.unmount();
});

it("closes at a cancel of its own pointer, and at a release with no pointer id", () => {
    const { w, host, dragging } = mountHost();
    pointer(host, "pointerdown", 3);
    pointer(window, "pointercancel", 3);
    expect(dragging()).toBe(false);
    pointer(host, "pointerdown", 6);
    window.dispatchEvent(new Event("pointerup"));
    expect(dragging()).toBe(false);
    w.unmount();
});
