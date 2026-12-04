// Critic, round 1, row 85's second fault (from the third close the page stays hidden) in the
// light DOM, where reka's hide still runs: five opens and closes, the spring exit on (motion live),
// as a site mounts it with the content always rendered.
import { afterEach, expect, test } from "vitest";
import { type App, createApp, h, nextTick, shallowRef } from "vue";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";

const roots: HTMLElement[] = [];
const apps: App[] = [];
afterEach(() => {
    for (const app of apps.splice(0)) app.unmount();
    for (const root of roots.splice(0)) root.remove();
});
const settle = async (ms = 0) => {
    for (let i = 0; i < 4; i++) await nextTick();
    await new Promise((resolve) => setTimeout(resolve, ms));
};

for (const motion of ["off", "live"] as const)
    test(`light DOM, motion ${motion}: after each of five closes the page is back`, async () => {
        const page = document.createElement("main");
        page.innerHTML = "<button>Page behind</button>";
        document.body.append(page);
        roots.push(page);
        const at = document.createElement("div");
        document.body.append(at);
        roots.push(at);
        const shown = shallowRef(false);
        const app = createApp({
            render: () =>
                h(Dialog, { open: shown.value, "onUpdate:open": (v: boolean) => (shown.value = v) }, () =>
                    h(DialogContent, motion === "off" ? { motion: "off" } : {}, () => h(DialogTitle, () => "People")),
                ),
        });
        apps.push(app);
        app.mount(at);
        await settle();
        const after: (string | null)[] = [];
        for (let round = 1; round <= 5; round++) {
            shown.value = true;
            await settle(50);
            shown.value = false;
            await settle(700);
            after.push(page.getAttribute("aria-hidden"));
        }
        console.log("READ c1-light-rounds", motion, JSON.stringify(after));
        expect(after).toEqual([null, null, null, null, null]);
    });
