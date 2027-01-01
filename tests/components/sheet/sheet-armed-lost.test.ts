// A press on a detented sheet's grip, header or settled body is armed until it moves past the
// slop or ends. A context menu or a native drag keeps a mouse's release from the page (WebKit
// sends none after a menu), so one the page leaves uncancelled ends the press as its release
// would: a pointer that moves on with no button drags nothing, and a drag under way settles on
// a rung. One the page cancels keeps the press, and the press's release ends it. A finger's
// press keeps its drag through a long press's menu.
import { afterEach, describe, expect, it, vi } from "vitest";
import { effectScope, nextTick, ref } from "vue";

vi.mock("@glass/composables/motion/spring/exitClock", async (importOriginal) => {
    const real = await importOriginal<typeof import("@glass/composables/motion/spring/exitClock")>();
    return { ...real, readExitClock: () => ({ ms: 80, ease: (k: number) => k }) };
});

import { useSheetSlide } from "@glass/components/sheet/detents/use";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
afterEach(() => {
    document.body.innerHTML = "";
});

async function openSheet() {
    const open = ref(false);
    const scope = effectScope();
    const api = scope.run(() =>
        useSheetSlide({
            open,
            side: () => "bottom",
            ladder: () => [0.55, 1],
            detent: ref<number | null>(0.55),
            requestClose: () => {},
        }, null),
    )!;
    const host = document.createElement("div");
    const handle = document.createElement("div");
    handle.dataset.slot = "sheet-detent-handle";
    host.append(handle);
    document.body.append(host);
    host.addEventListener("pointerdown", api.onPointerdown);
    open.value = true;
    await wait(300);
    const at = (type: string, y: number, buttons = 1, pointerType = "mouse") =>
        handle.dispatchEvent(
            new PointerEvent(type, { pointerId: 1, button: 0, buttons, pointerType, clientX: 100, clientY: y, bubbles: true }),
        );
    return { api, scope, handle, at };
}

const LOST = [
    ["context menu", () => new MouseEvent("contextmenu", { bubbles: true, cancelable: true })],
    ["native drag", () => new DragEvent("dragstart", { bubbles: true, cancelable: true })],
] as const;

describe("an armed press on a detented sheet", () => {
    for (const [kind, make] of LOST) {
        it(`ends on a ${kind} the page leaves uncancelled`, async () => {
            const { api, scope, handle, at } = await openSheet();
            try {
                const t0 = api.t.value;
                at("pointerdown", 400);
                handle.dispatchEvent(make());
                await wait(0);
                // The release never comes; the pointer moves on with no button held.
                for (const y of [380, 340, 300]) {
                    at("pointermove", y, 0);
                    await nextTick();
                }
                expect([api.dragging.value, api.t.value]).toEqual([false, t0]);
            } finally {
                scope.stop();
            }
        });

        it(`stays armed under a ${kind} the page cancels, until its release`, async () => {
            const { api, scope, handle, at } = await openSheet();
            const cancel = (e: Event) => e.preventDefault();
            document.addEventListener(make().type, cancel);
            try {
                at("pointerdown", 400);
                handle.dispatchEvent(make());
                await wait(0);
                at("pointermove", 380);
                await nextTick();
                expect(api.dragging.value).toBe(true);
                at("pointerup", 380, 0);
                expect(api.dragging.value).toBe(false);
            } finally {
                document.removeEventListener(make().type, cancel);
                scope.stop();
            }
        });

        it(`settles a drag under way on a ${kind} the page leaves uncancelled`, async () => {
            const { api, scope, handle, at } = await openSheet();
            try {
                at("pointerdown", 400);
                at("pointermove", 380);
                await nextTick();
                expect(api.dragging.value).toBe(true);
                handle.dispatchEvent(make());
                await wait(0);
                expect(api.dragging.value).toBe(false);
                const held = api.t.value;
                at("pointermove", 200, 0);
                await nextTick();
                expect(api.t.value).toBe(held);
                await wait(600);
                expect(api.t.value).toBeCloseTo(0.55, 2);
            } finally {
                scope.stop();
            }
        });

        it(`keeps a finger's press through a ${kind} the page leaves uncancelled`, async () => {
            const { api, scope, handle, at } = await openSheet();
            try {
                at("pointerdown", 400, 1, "touch");
                handle.dispatchEvent(make());
                await wait(0);
                at("pointermove", 380, 1, "touch");
                await nextTick();
                expect(api.dragging.value).toBe(true);
                at("pointerup", 380, 0, "touch");
            } finally {
                scope.stop();
            }
        });
    }
});
