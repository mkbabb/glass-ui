// The round-3 critic's probe of commit 103 through the real chain (not ModalOverlay's prop
// alone): a live modal Dialog's spring must land its scrim at exactly 1, or the veil keeps
// its inline opacity and `transition: none` at rest and the switch's fade cannot reach it.
// Then a close must hand the veil back to the spring in its first moving frame.
// Copied into the critic tree's tests/components/dialog/ to run; not part of any patch.
import { mount, type VueWrapper } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@glass/components/dialog";

const mounted: VueWrapper[] = [];
afterEach(() => {
    for (const w of mounted.splice(0)) w.unmount();
    vi.restoreAllMocks();
});

function mountDialog(open: ReturnType<typeof ref<boolean>>, root: Record<string, unknown> = {}) {
    const Host = defineComponent({
        setup: () => () =>
            h(Dialog, { open: open.value, ...root }, () => [
                h(DialogContent, { class: "crit-dialog" }, () => [
                    h(DialogTitle, { class: "sr-only" }, () => "Critic dialog"),
                    h(DialogDescription, { class: "sr-only" }, () => "Veil at rest."),
                    h("p", "body"),
                ]),
            ]),
    });
    const w = mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } });
    mounted.push(w);
    return w;
}

const veil = () => document.querySelector(".glass-focus-veil") as HTMLElement | null;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
async function until(pred: () => boolean, ms = 3000) {
    const t0 = performance.now();
    while (performance.now() - t0 < ms) {
        if (pred()) return true;
        await sleep(8);
    }
    return pred();
}

function reduce(on: boolean) {
    const mm = (q: string) =>
        ({
            matches: on && q.includes("prefers-reduced-motion: reduce"),
            media: q,
            onchange: null,
            addEventListener: () => {},
            removeEventListener: () => {},
            addListener: () => {},
            removeListener: () => {},
            dispatchEvent: () => false,
        }) as unknown as MediaQueryList;
    vi.spyOn(window, "matchMedia").mockImplementation(mm);
}

for (const motion of ["allowed", "reduced"] as const) {
    describe(`a live modal Dialog's veil (${motion} motion)`, () => {
        it("holds no inline opacity or transition once the open lands, and the spring's again on the close", async () => {
            reduce(motion === "reduced");
            const open = ref(true);
            mountDialog(open);
            await nextTick();
            expect(veil()).not.toBeNull();
            // While the scrim comes in, the veil rides it.
            const landed = await until(() => veil()!.style.opacity === "");
            const atRest = { opacity: veil()!.style.opacity, transition: veil()!.style.transition };
            expect(landed, `veil inline at rest: ${JSON.stringify(atRest)}`).toBe(true);
            expect(atRest.transition).toBe("");
            await sleep(120);
            expect(veil()!.style.opacity).toBe("");
            // The close: the first moving frame hands the veil the scrim's opacity again.
            open.value = false;
            await nextTick();
            const moving = await until(() => {
                const v = veil();
                return v === null || v.style.opacity !== "";
            }, 1500);
            expect(moving).toBe(true);
            const v = veil();
            if (v) {
                expect(Number(v.style.opacity)).toBeLessThan(1);
                expect(v.style.transition).toBe("none");
            }
        });
    });
}
