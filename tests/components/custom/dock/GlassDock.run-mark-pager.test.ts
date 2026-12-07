// A PagerDots in a dock is never the run's destination.
//
// The run's mark glides one selected plate onto the current seat on the
// run's coordinates. A PagerDots in the `group` register marks its current dot with
// `aria-current="true"`, which is a position inside the pager, not a destination of the
// dock, so the plate must not glide onto it. The pager's pips and targets size by one
// rule, so a rail its parent squeezes keeps each tap on its pip and stays in its box; and
// the dock's content-box fill clip does not reach a consumer's capsule.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";
import PagerDots from "@glass/components/pager-dots/PagerDots.vue";

const frame = (): Promise<void> => new Promise((r) => requestAnimationFrame(() => r()));

async function settle(): Promise<void> {
    await nextTick();
    await nextTick();
    await frame();
    await nextTick();
}

function dockWithPager(currentTab: number | null) {
    return mount(GlassDock, {
        props: { collapse: "open" as const },
        slots: {
            default: () => [
                ...["A", "B"].map((label, i) =>
                    h(
                        DockControl,
                        { shape: "tab", "aria-current": currentTab === i ? "page" : undefined },
                        () => label,
                    ),
                ),
                h(PagerDots, { count: 4 }),
            ],
        },
        attachTo: document.body,
    });
}

const markOf = (run: Element): Element | null => run.querySelector(":scope > .dock-run-mark");

const strip = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, "");

describe("PagerDots in a dock", () => {
    // happy-dom computes no `overflow` from the stylesheet (it reads ""), which the run
    // mark would take for a scroller around the dot. A browser reads `visible` for the
    // pager root, so the dot sits on the run's coordinates there; resolve it the same way.
    beforeEach(() => {
        const real = window.getComputedStyle.bind(window);
        vi.spyOn(window, "getComputedStyle").mockImplementation((el, pseudo) => {
            const cs = real(el, pseudo);
            return new Proxy(cs, {
                get(target, prop) {
                    const value = Reflect.get(target, prop, target);
                    if ((prop === "overflowX" || prop === "overflowY") && value === "")
                        return "visible";
                    return typeof value === "function" ? value.bind(target) : value;
                },
            });
        });
    });
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("never draws the run's mark on the pager's current dot", async () => {
        const wrapper = dockWithPager(null);
        await settle();
        expect(document.querySelector('[data-slot="pager-dots"] [aria-current="true"]')).not.toBeNull();
        const run = wrapper.find(".dock-run").element as HTMLElement;
        expect(markOf(run)).toBeNull();
        wrapper.unmount();
    });

    it("still draws the mark on a real destination beside the pager", async () => {
        const wrapper = dockWithPager(1);
        await settle();
        const run = wrapper.find(".dock-run").element as HTMLElement;
        expect(markOf(run)).not.toBeNull();
        wrapper.unmount();
    });

    it("sizes the bed's pips and the targets by one rule, and never pins the rail", () => {
        const sfc = strip(
            readFileSync(resolve(process.cwd(), "src/components/pager-dots/PagerDots.vue"), "utf8"),
        );
        const rail = sfc.match(/\n\s*\.pager-dots\s*\{([^}]*)\}/)?.[1] ?? "";
        expect(rail).not.toMatch(/flex:\s*none/);
        expect(rail).not.toMatch(/min-inline-size:\s*max-content/);
        for (const sel of ["goo-dot", "pager-dot"]) {
            const cell = sfc.match(new RegExp(`\\n\\s*\\.${sel}\\s*\\{([^}]*)\\}`))?.[1] ?? "";
            expect(cell).toMatch(/flex:\s*0 1 var\(--pager-hit-cell\)/);
            expect(cell).toMatch(/min-inline-size:\s*0/);
        }
    });

    it("clips only the dock's own icon control to its content box", () => {
        const css = strip(
            readFileSync(resolve(process.cwd(), "src/styles/glass/glass-capsule.css"), "utf8"),
        );
        const clips = [...css.matchAll(/([^{}]+)\{[^{}]*background-clip:\s*content-box/g)].map(
            (m) => m[1]!.trim().replace(/\s+/g, " "),
        );
        // W-I.8 RU-94, restated at M0: a dock control composes no hover capsule, so the clip
        // is keyed on the declared seat.
        expect(clips).toEqual([".glass-dock .dock-icon-button[data-glass-dock-seat]"]);
    });
});
