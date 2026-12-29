// The shortcut registry where there is no window, as on a server rendering a page. It names
// no `window` of its own (its listeners go to VueUse's window, which a server does not have),
// and an open overlay raises no barrier there, since a server never disposes the scope that
// would release it.
import { createApp, effectScope } from "vue";
import { describe, expect, it, vi } from "vitest";

const raised = vi.hoisted(() => ({ count: 0 }));
vi.mock("@glass/composables/keyboard", async (original) => {
    const keyboard = await original<typeof import("@glass/composables/keyboard")>();
    return {
        ...keyboard,
        suspendShortcuts: () => {
            raised.count++;
            return keyboard.suspendShortcuts();
        },
    };
});

async function withoutWindow(run: () => Promise<void>) {
    const kept = Object.getOwnPropertyDescriptor(globalThis, "window")!;
    Reflect.deleteProperty(globalThis, "window");
    try {
        expect("window" in globalThis).toBe(false);
        await run();
    } finally {
        Object.defineProperty(globalThis, "window", kept);
    }
}

describe("the shortcut registry with no window", () => {
    it("takes a shortcut", async () => {
        vi.resetModules();
        const { registerShortcut } = await import("@glass/composables/keyboard");
        await withoutWindow(async () => {
            expect(() => registerShortcut("mod+k", () => {})()).not.toThrow();
        });
    });

    it("raises no barrier for an open overlay", async () => {
        const { useOverlayLayer } = await import("@glass/components/_shared/overlay");
        await withoutWindow(async () => {
            const scope = effectScope();
            raised.count = 0;
            expect(() =>
                createApp({}).runWithContext(() =>
                    scope.run(() =>
                        useOverlayLayer({
                            role: "dialog",
                            open: () => true,
                            modal: () => true,
                            element: () => null,
                            close: () => {},
                        }),
                    ),
                ),
            ).not.toThrow();
            expect(raised.count).toBe(0);
            scope.stop();
        });
    });
});
