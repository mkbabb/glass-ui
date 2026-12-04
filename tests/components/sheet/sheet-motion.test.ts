// The side sheet's spring-mount convergence.
//
// The former CSS `slide-*` keyframe restarted an interrupted exit from the
// resting-open origin, so a reverse-mid-enter snapped the sheet to fully-open
// then slid out (the V6 FAIL-1). The side sheet now rides the shared spring
// (`useSpringMount` → velocity-preserving re-target), driving a `translate`
// LONGHAND on the surface and an opacity synced from the SAME scalar on the scrim.
//
// These units pin the derivation surface: the two pure helpers (R1's longhand
// bug + the clamp) and SheetContent's arming (it slides via the spring; the
// `slide-*`/`sheet-animate` keyframes are gone). The interruption trace + momentum are
// native debt on the V8 sweep.
//
// AMENDED by W-DIALOG: the side surface is `SheetContent` again, so the `placement`
// fork and the `springPreset` routing clauses die with the props they exercised — a
// sheet has no centre branch to gate, and MOTION-CANON gives the surface ONE curve.
// The scrim-sync + keyframe-deletion clauses are the substance and they stay.

import { mount } from "@vue/test-utils";
import { computed, defineComponent, h, nextTick, ref } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
    scrimDetentRamp,
    sheetEntryShear,
    sheetSlideTransform,
    scrimOpacity,
} from "@glass/components/sheet/motion";
import * as springMountModule from "@glass/composables/motion/spring/useSpringMount";
import * as detentsModule from "@glass/components/sheet/detents/use";
import { SheetContent, scrimDetentOpacity } from "@glass/components/sheet";
import {
    Dialog,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from "@glass/components/dialog";

describe("sheetSlideTransform — a translate LONGHAND, never a transform fn", () => {
    it("emits an off-edge longhand pair per placement at p=1", () => {
        expect(sheetSlideTransform("right", 1)).toBe("100% 0");
        expect(sheetSlideTransform("left", 1)).toBe("-100% 0");
        expect(sheetSlideTransform("bottom", 1)).toBe("0 100%");
        expect(sheetSlideTransform("top", 1)).toBe("0 -100%");
    });

    it("is at rest (zero magnitude) at p=0 for every placement", () => {
        expect(sheetSlideTransform("right", 0)).toBe("0% 0");
        expect(sheetSlideTransform("left", 0)).toBe("0% 0");
        expect(sheetSlideTransform("bottom", 0)).toBe("0 0%");
        expect(sheetSlideTransform("top", 0)).toBe("0 0%");
    });

    it("is a longhand pair, NOT a translateX()/translateY() transform function", () => {
        for (const p of ["right", "left", "bottom", "top"] as const) {
            const v = sheetSlideTransform(p, 0.42);
            expect(v).not.toMatch(/translate[XY]?\(/);
            // A `translate` longhand is one or two <length-percentage> tokens.
            expect(v).toMatch(/^-?[\d.]+% (0|-?[\d.]+%)$|^0 -?[\d.]+%$/);
        }
    });

    it("leaves p unclamped so the overshoot IS the settle", () => {
        // p can transiently go < 0 (entrance overshoot) — the helper must not clamp.
        expect(sheetSlideTransform("right", -0.015)).toBe("-1.5% 0");
    });

    it("travels the box and its gap to the edge, so a sheet set in from it leaves wholly", () => {
        expect(sheetSlideTransform("right", 1, 20)).toBe("calc(1 * (100% + 20px)) 0");
        expect(sheetSlideTransform("left", 1, 20)).toBe("calc(-1 * (100% + 20px)) 0");
        expect(sheetSlideTransform("bottom", 0.5, 12)).toBe("0 calc(0.5 * (100% + 12px))");
        expect(sheetSlideTransform("top", 0.5, 12)).toBe("0 calc(-0.5 * (100% + 12px))");
        expect(sheetSlideTransform("right", 1, 0)).toBe("100% 0");
    });
});

describe("scrimOpacity (position → clamped opacity)", () => {
    it("maps open→1, dismissed→0", () => {
        expect(scrimOpacity(0)).toBe(1);
        expect(scrimOpacity(1)).toBe(0);
        expect(scrimOpacity(0.25)).toBe(0.75);
    });

    it("clamps the spring overshoot to [0,1]", () => {
        expect(scrimOpacity(-0.02)).toBe(1); // entrance overshoot (p<0)
        expect(scrimOpacity(1.02)).toBe(0); // dismiss overshoot (p>1)
    });
});

describe("scrimDetentOpacity (rung scalar → opacity)", () => {
    it("is the public law as it ships: one argument, 0.28 at 0", () => {
        expect(scrimDetentOpacity(0)).toBe(0.28);
        expect(scrimDetentOpacity(-0.02)).toBe(0.28);
        expect(scrimDetentOpacity(0.5)).toBeCloseTo(0.28 + 0.44 * 0.5, 12);
        expect(scrimDetentOpacity(1.03)).toBeCloseTo(0.72, 12);
    });
});

describe("scrimDetentRamp (the law on the way in and out)", () => {
    it("scales the law to 0 below its floor", () => {
        expect(scrimDetentRamp(0, 0.4)).toBe(0);
        expect(scrimDetentRamp(-0.02, 0.4)).toBe(0);
        expect(scrimDetentRamp(0.2, 0.4)).toBeCloseTo((0.28 + 0.44 * 0.2) / 2, 12);
        expect(scrimDetentRamp(0.01, 1)).toBeLessThan(0.01);
    });

    it("is the law at and above its floor, and wherever the floor is 0", () => {
        for (const t of [0.4, 0.7, 1]) expect(scrimDetentRamp(t, 0.4)).toBeCloseTo(0.28 + 0.44 * t, 12);
        expect(scrimDetentRamp(0, 0)).toBe(0.28);
        expect(scrimDetentRamp(0.1, 0)).toBeCloseTo(0.28 + 0.44 * 0.1, 12);
    });
});

// The floor the sheet hands the ramp, and the side plate's slide past its edge with it,
// read through the sheet with its engine stood in by refs a test moves.
describe("a detented sheet's way in and way out", () => {
    const LAW = (t: number) => 0.28 + 0.44 * t;
    let done = () => {};
    afterEach(() => {
        done();
        done = () => {};
    });

    async function mountDetented(first = 0.4) {
        const t = ref(0);
        const stand = {
            t,
            size: computed(() => t.value),
            opacity: ref<number | null>(null),
            present: ref(true),
            dragging: ref(false),
            snapTo: () => {},
            onPointerdown: () => {},
        };
        const spy = vi.spyOn(detentsModule, "useSheetDetents").mockReturnValue(stand);
        const open = ref(false);
        const lowest = ref(first);
        const Host = defineComponent({
            setup() {
                return () =>
                    h(Dialog, { open: open.value }, () => [
                        h(
                            SheetContent,
                            { class: "test-sheet", side: "right", detents: [lowest.value, 1] },
                            () => [
                                h(DialogTitle, { class: "sr-only" }, () => "Sheet"),
                                h(DialogDescription, { class: "sr-only" }, () => "Edge fixture."),
                            ],
                        ),
                    ]);
            },
        });
        const wrapper = mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } });
        const at = async (next: number) => {
            t.value = next;
            await nextTick();
            await nextTick();
        };
        const dim = () => Number(scrim()!.style.opacity);
        const past = () => content()!.hasAttribute("data-past-edge");
        done = () => {
            wrapper.unmount();
            spy.mockRestore();
        };
        return { open, at, dim, past, lowest };
    }

    it("fades in from 0 and slides past the edge on the way in, until the lowest rung", async () => {
        const { open, at, dim, past } = await mountDetented();
        open.value = true;
        await at(0);
        expect(past()).toBe(true);
        expect(dim()).toBe(0);
        await at(0.2);
        expect(dim()).toBeCloseTo(LAW(0.2) / 2, 6);
        await at(0.4);
        expect(past()).toBe(false);
        expect(dim()).toBeCloseTo(LAW(0.4), 6);
    });

    it("keeps the law and the side floor when it is brought to 0 while it stays open", async () => {
        const { open, at, dim, past } = await mountDetented();
        open.value = true;
        await at(0);
        await at(1);
        await at(0.2);
        expect(past()).toBe(false);
        expect(dim()).toBeCloseTo(LAW(0.2), 6);
        await at(0);
        expect(past()).toBe(false);
        expect(dim()).toBeCloseTo(0.28, 6);
    });

    it("fades out from what it shows when a close starts below the lowest rung", async () => {
        const { open, at, dim, past } = await mountDetented();
        open.value = true;
        await at(0);
        await at(1);
        await at(0.2);
        open.value = false;
        await at(0.2);
        expect(past()).toBe(true);
        expect(dim()).toBeCloseTo(LAW(0.2), 6);
        await at(0.1);
        expect(dim()).toBeCloseTo(LAW(0.1) / 2, 6);
        await at(0);
        expect(dim()).toBe(0);
    });

    it("fades out from the lowest rung on a close from rest", async () => {
        const { open, at, dim, past } = await mountDetented();
        open.value = true;
        await at(0);
        await at(1);
        open.value = false;
        await at(0.6);
        expect(past()).toBe(true);
        expect(dim()).toBeCloseTo(LAW(0.6), 6);
        await at(0.2);
        expect(dim()).toBeCloseTo(LAW(0.2) / 2, 6);
    });

    it("opens again from 0 after a close that started below the lowest rung", async () => {
        const { open, at, dim } = await mountDetented();
        open.value = true;
        await at(0);
        await at(1);
        await at(0.2);
        open.value = false;
        await at(0.1);
        await at(0);
        open.value = true;
        await at(0);
        expect(dim()).toBe(0);
        await at(0.1);
        expect(dim()).toBeCloseTo(LAW(0.1) / 4, 6);
    });

    // A host that fits its ladder to a body laid out late (Home Assistant's phone sheet)
    // moves the lowest rung while the sheet comes in.
    it("carries the dim on when the host lowers its lowest rung on the way in", async () => {
        const { open, at, dim, lowest } = await mountDetented(0.55);
        open.value = true;
        await at(0);
        await at(0.3);
        const before = dim();
        expect(before).toBeCloseTo((LAW(0.3) * 0.3) / 0.55, 6);
        lowest.value = 0.3;
        await nextTick();
        await nextTick();
        expect(Math.abs(dim() - before)).toBeLessThan(0.005);
        const seen = [dim()];
        const end = performance.now() + 2000;
        while (performance.now() < end && Math.abs(seen[seen.length - 1]! - LAW(0.3)) > 1e-6) {
            await new Promise((r) => setTimeout(r, 16));
            seen.push(dim());
        }
        expect(seen[seen.length - 1]).toBeCloseTo(LAW(0.3), 6);
        expect(seen.length).toBeGreaterThan(4);
        for (let i = 1; i < seen.length; i += 1)
            expect(seen[i]).toBeGreaterThanOrEqual(seen[i - 1]! - 1e-9);
    });

    it("keeps the dim when the host raises its lowest rung on the way in", async () => {
        const { open, at, dim, past, lowest } = await mountDetented(0.35);
        open.value = true;
        await at(0);
        await at(0.3);
        const before = dim();
        lowest.value = 0.45;
        await nextTick();
        await nextTick();
        expect(dim()).toBeCloseTo(before, 9);
        await at(0.35);
        expect(dim()).toBeCloseTo(LAW(0.35), 6);
        await at(0.45);
        expect(past()).toBe(false);
        expect(dim()).toBeCloseTo(LAW(0.45), 6);
    });
});

function mountSheet(opts: { side?: "top" | "right" | "bottom" | "left"; motion?: "full" | "reduced" | "off" } = {}) {
    const Host = defineComponent({
        setup() {
            return () =>
                h(Dialog, { open: true }, () => [
                    h(DialogTrigger, () => "open"),
                    h(
                        SheetContent,
                        { class: "test-sheet", ...(opts.side ? { side: opts.side } : {}), ...(opts.motion ? { motion: opts.motion } : {}) },
                        () => [
                            h(DialogTitle, { class: "sr-only" }, () => "Sheet"),
                            h(DialogDescription, { class: "sr-only" }, () => "Sheet motion fixture."),
                            h("p", "body"),
                        ],
                    ),
                ]);
        },
    });
    return mount(Host, {
        attachTo: document.body,
        global: { stubs: { teleport: false } },
    });
}

const content = () => document.querySelector(".test-sheet") as HTMLElement | null;
const scrim = () => document.querySelector(".bg-overlay-scrim") as HTMLElement | null;

describe("SheetContent arming (SHEET-INTERRUPTIBLE-MOTION)", () => {
    it("slides via the spring translate longhand; the slide-*/sheet-animate keyframes are gone", async () => {
        const wrapper = mountSheet({ side: "right" });
        await nextTick();
        await nextTick();
        const el = content();
        expect(el).not.toBeNull();

        // The spring drives an inline `translate` LONGHAND (happy-dom keeps it on
        // `.style.translate`, not the serialized attribute).
        expect(el!.style.translate).not.toBe("");
        expect(el!.style.translate).toMatch(/%/);
        expect(el!.style.animation).toBe("none");

        // The keyframe path is deleted from the surface.
        expect(el!.className).not.toMatch(/slide-in-from|slide-out-to|sheet-animate/);
        // ...and it never composes the centred plate's bloom recipe.
        expect(el!.className).not.toContain("glass-reveal");

        // The scrim reads the same scalar → opacity inline, no fade keyframe.
        const sc = scrim();
        expect(sc).not.toBeNull();
        expect(sc!.className).not.toContain("sheet-animate");
        expect(sc!.style.opacity).not.toBe("");
        wrapper.unmount();
    });

    it("rides ONE curve — the spring mount takes the travel row, which lands dead, on every side", async () => {
        const spy = vi.spyOn(springMountModule, "useSpringMount");
        try {
            for (const side of ["top", "right", "bottom", "left"] as const) {
                spy.mockClear();
                const wrapper = mountSheet({ side });
                expect(spy).toHaveBeenCalledWith(
                    expect.objectContaining({ preset: "bloom" }),
                );
                await nextTick();
                await nextTick();
                expect(content()!.style.translate).toMatch(/%/);
                wrapper.unmount();
            }
        } finally {
            spy.mockRestore();
        }
    });
});

// The entry shear (parkway asked; the owner likes it): `--sheet-enter-skew` × the
// slide's own scalar, so it springs to 0 with the slide and needs no clock of its own.
describe("sheetEntryShear — the opt-in entry shear on the slide's scalar", () => {
    it("carries the whole angle off the edge and none at rest", () => {
        expect(sheetEntryShear("right", 1)).toBe("skewY(calc(var(--sheet-enter-skew) * 1))");
        expect(sheetEntryShear("right", 0)).toBe("skewY(calc(var(--sheet-enter-skew) * 0))");
        expect(sheetEntryShear("bottom", 0.5)).toBe("skewX(calc(var(--sheet-enter-skew) * 0.5))");
    });

    it("never leans past zero on the slide's rebound", () => {
        expect(sheetEntryShear("right", -0.04)).toBe("skewY(calc(var(--sheet-enter-skew) * 0))");
        expect(sheetEntryShear("left", -0.04)).toBe("skewY(calc(var(--sheet-enter-skew) * 0))");
    });

    it("mirrors on the left and top edges", () => {
        expect(sheetEntryShear("left", 1)).toBe("skewY(calc(var(--sheet-enter-skew) * -1))");
        expect(sheetEntryShear("top", 1)).toBe("skewX(calc(var(--sheet-enter-skew) * -1))");
    });

    it("writes the shear inline on the full register and none on the reduced one", async () => {
        const full = mountSheet({ side: "right" });
        await nextTick();
        await nextTick();
        expect(content()!.style.transform).toMatch(/^skewY\(calc\(var\(--sheet-enter-skew\) \* /);
        full.unmount();

        const reduced = mountSheet({ side: "right", motion: "reduced" });
        await nextTick();
        await nextTick();
        expect(content()!.style.transform).toBe("none");
        reduced.unmount();
    });
});
