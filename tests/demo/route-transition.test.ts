import { afterEach, describe, expect, it, vi } from "vitest";
import { createMemoryHistory, createRouter } from "vue-router";

import { arrival, installRouteArrivals } from "../../demo/chassis/routeTransition";

const doc = document as unknown as { startViewTransition?: unknown };

function testRouter() {
    const router = createRouter({
        history: createMemoryHistory(),
        routes: [
            { path: "/dock/overview", component: { template: "<div />" } },
            { path: "/dock/layers", component: { template: "<div />" } },
        ],
    });
    installRouteArrivals(router);
    return router;
}

afterEach(() => {
    delete doc.startViewTransition;
    arrival.value = null;
    vi.restoreAllMocks();
});

describe("demo route transitions", () => {
    it("captures neither the first page nor an unchanged route", async () => {
        const router = testRouter();
        const native = vi.fn();
        doc.startViewTransition = native;

        await router.push("/dock/overview");
        await router.push("/dock/overview");

        expect(native).not.toHaveBeenCalled();
        expect(router.currentRoute.value.fullPath).toBe("/dock/overview");
    });

    it("runs a push and a Back in the native transition, and says each arrival once it has finished", async () => {
        const router = testRouter();
        await router.push("/dock/overview");
        vi.spyOn(CSS, "supports").mockReturnValue(false);
        const ends: (() => void)[] = [];
        const native = vi.fn((update: () => void | Promise<void>) => {
            const updateCallbackDone = Promise.resolve(update());
            const finished = updateCallbackDone.then(() => new Promise<void>((end) => ends.push(end)));
            return { finished, updateCallbackDone, ready: updateCallbackDone };
        });
        doc.startViewTransition = native;

        await router.push("/dock/layers");
        expect(native).toHaveBeenCalledTimes(1);
        expect(router.currentRoute.value.fullPath).toBe("/dock/layers");
        await vi.waitFor(() => expect(ends).toHaveLength(1));
        expect(arrival.value).toBeNull();
        ends[0]!();
        await vi.waitFor(() => expect(arrival.value?.path).toBe("/dock/layers"));

        router.back();
        await vi.waitFor(() => expect(ends).toHaveLength(2));
        expect(router.currentRoute.value.fullPath).toBe("/dock/overview");
        ends[1]!();
        await vi.waitFor(() => expect(arrival.value?.path).toBe("/dock/overview"));
    });
});
