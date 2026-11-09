import { flushPromises, mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import * as SliderSurface from "@glass/components/slider";
import { Slider } from "@glass/components/slider";

describe("Slider", () => {
    it("publishes one runtime owner without a styling function", () => {
        expect(Object.keys(SliderSurface)).toEqual(["Slider"]);
    });

    it("reflects typed paint axes without utility-generated root classes", () => {
        const wrapper = mount(Slider, {
            props: {
                modelValue: [40],
                variant: "spectrum",
                size: "lg",
                class: "consumer-class",
                "aria-label": "Hue",
            },
        });

        expect(wrapper.classes()).toEqual(["glass-slider", "consumer-class"]);
        expect(wrapper.attributes()).toMatchObject({
            "data-variant": "spectrum",
            "data-size": "lg",
            "data-control-target": "",
        });
    });

    it("links label, invalid state, and description to every semantic thumb", () => {
        const wrapper = mount(Slider, {
            props: {
                modelValue: [20, 80],
                invalid: true,
                "aria-labelledby": "range-label",
                "aria-describedby": "range-error",
                "aria-errormessage": "range-error",
            },
        });

        expect(wrapper.attributes("data-invalid")).toBe("true");
        expect(
            wrapper.findAll('[role="slider"]').map((thumb) => ({
                invalid: thumb.attributes("aria-invalid"),
                labelledBy: thumb.attributes("aria-labelledby"),
                describedBy: thumb.attributes("aria-describedby"),
                errorMessage: thumb.attributes("aria-errormessage"),
            })),
        ).toEqual([
            {
                invalid: "true",
                labelledBy: expect.stringMatching(/^range-label \S+-0$/),
                describedBy: "range-error",
                errorMessage: "range-error",
            },
            {
                invalid: "true",
                labelledBy: expect.stringMatching(/^range-label \S+-1$/),
                describedBy: "range-error",
                errorMessage: "range-error",
            },
        ]);
    });

    // Design pass 3 (P3-filters-13): two range sliders in one drawer read "Minimum"
    // twice. Each end now names its group and its end, and `valueText` speaks the value.
    it("names each end of a range after its group, by reference or by string", async () => {
        const label = document.createElement("span");
        label.id = "fy-label";
        label.textContent = "Funding year";
        document.body.append(label);
        const byRef = mount(Slider, {
            props: { modelValue: [2022, 2025], "aria-labelledby": "fy-label" },
            attachTo: document.body,
        });
        // Design pass 5 (P5-filters-9): read AFTER reka's thumb collection settles. Read
        // at mount the thumbs had no index yet, so this case passed while every live
        // range thumb carried reka's minted aria-label "Minimum"/"Maximum".
        await flushPromises();
        const thumbs = byRef.findAll('[role="slider"]');
        const ends = thumbs.map((t) => {
            const [group, end] = t.attributes("aria-labelledby")!.split(" ");
            expect(group).toBe("fy-label");
            return document.getElementById(end!)?.textContent;
        });
        expect(ends).toEqual(["from", "to"]);
        expect(thumbs.map((t) => t.attributes("aria-label"))).toEqual([
            "Funding year, from",
            "Funding year, to",
        ]);
        byRef.unmount();
        label.remove();

        const byString = mount(Slider, {
            props: {
                modelValue: [2022, 2025],
                "aria-label": "Funding years",
                valueText: (v: number) => `FY${v}`,
            },
        });
        expect(
            byString.findAll('[role="slider"]').map((t) => [
                t.attributes("aria-label"),
                t.attributes("aria-valuetext"),
            ]),
        ).toEqual([
            ["Funding years, from", "FY2022"],
            ["Funding years, to", "FY2025"],
        ]);

        const single = mount(Slider, { props: { modelValue: [40], "aria-label": "Opacity" } });
        expect(single.get('[role="slider"]').attributes("aria-label")).toBe("Opacity");
    });

    it("preserves vertical, disabled, and reduced-motion state", () => {
        const wrapper = mount(Slider, {
            props: {
                modelValue: [50],
                orientation: "vertical",
                disabled: true,
                motion: "reduced",
                "aria-label": "Vertical level",
            },
        });
        const thumb = wrapper.get('[role="slider"]');

        expect(wrapper.attributes()).toMatchObject({
            "data-orientation": "vertical",
            "data-motion": "reduced",
        });
        expect(thumb.attributes()).toMatchObject({
            "aria-orientation": "vertical",
            "data-disabled": "",
        });
        expect(thumb.attributes("tabindex")).toBeUndefined();
    });

    it("keeps Reka keyboard step and range ordering", async () => {
        const wrapper = mount(Slider, {
            props: {
                modelValue: [20, 80],
                step: 10,
                minStepsBetweenThumbs: 1,
                "aria-label": "Window",
            },
        });
        const [minimum] = wrapper.findAll('[role="slider"]');

        await minimum!.trigger("keydown", { key: "ArrowRight" });
        expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([[30, 80]]);
        expect(wrapper.emitted("valueCommit")?.at(-1)).toEqual([[30, 80]]);
    });

    it("renders and updates uncontrolled thumbs from defaultValue", async () => {
        const wrapper = mount(Slider, {
            props: {
                defaultValue: [20, 80],
                step: 10,
                "aria-label": "Window",
            },
        });
        await wrapper.vm.$nextTick();
        const [minimum, maximum] = wrapper.findAll('[role="slider"]');

        expect([minimum?.attributes("aria-valuenow"), maximum?.attributes("aria-valuenow")]).toEqual([
            "20",
            "80",
        ]);

        await minimum!.trigger("keydown", { key: "ArrowRight" });

        expect(wrapper.findAll('[role="slider"]').map((thumb) => thumb.attributes("aria-valuenow"))).toEqual([
            "30",
            "80",
        ]);
        expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([[30, 80]]);
        expect(wrapper.emitted("valueCommit")?.at(-1)).toEqual([[30, 80]]);
    });

    // [2026-08-07 · BK #46 GF-TIMELINE] RE-HOMED from the retired
    // `custom/timeline/aria-valuenow.test.ts`. The scrubber that case guarded is
    // gone — a timeline is `role="progressbar"` and the commanding surface is
    // this Slider — but the invariant it existed for is not: axe's
    // `aria-required-attr` fires the moment a `role="slider"` thumb renders
    // without a numeric `aria-valuenow`, and a value of 0 is exactly where a
    // truthiness-guarded binding drops out of the DOM. So the assert follows the
    // role to its new owner, on the value that catches the mistake.
    it("renders aria-valuenow at the zero end of the domain, where a falsy binding drops", async () => {
        const wrapper = mount(Slider, {
            props: {
                modelValue: [0],
                min: 0,
                max: 1,
                step: 0.01,
                "aria-label": "Playhead",
            },
        });
        await wrapper.vm.$nextTick();

        const thumbs = wrapper.findAll('[role="slider"]');
        expect(thumbs).toHaveLength(1);
        expect(thumbs[0]?.attributes("aria-valuenow")).toBe("0");
        expect(thumbs[0]?.attributes("aria-valuemin")).toBe("0");
        expect(thumbs[0]?.attributes("aria-valuemax")).toBe("1");
    });
});

// U design pass 1 (P1-filters-3): a two-ended scrubber paints its handles. The thumb
// is invisible only where the fill's leading edge IS the handle — one value.
describe("Slider — range handles", () => {
    it("names a two-value slider a range, and a one-value slider not", () => {
        const range = mount(Slider, { props: { modelValue: [20, 80], "aria-label": "Range" } });
        const single = mount(Slider, { props: { modelValue: [40], "aria-label": "Value" } });
        expect(range.attributes("data-range")).toBe("true");
        expect(single.attributes("data-range")).toBeUndefined();
    });

    // Design pass 2 (P2-filters-5/-28): the 7×20 notch is a ≥20px squircle with a
    // ≥3:1 ink edge, each thumb carries a coarse 44px hit-slop, the unselected track is
    // drawn as a groove, and the fill carries no sampler of its own.
    const sliderCss = async () => {
        const { readFileSync } = await import("node:fs");
        return readFileSync("src/components/slider/styles.css", "utf8").replace(
            /\/\*[\s\S]*?\*\//g,
            "",
        );
    };
    const RANGE = String.raw`\.glass-slider\[data-range\]:not\(\[data-variant="spectrum"\]\)`;

    it("paints a visible handle of at least 20px with a strong ink edge", async () => {
        const css = await sliderCss();
        const rule = css.match(new RegExp(`${RANGE} \\.slider-thumb\\s*\\{([^}]*)\\}`))?.[1];
        expect(rule, "no range-thumb rule").toBeTruthy();
        expect(rule).toMatch(/opacity:\s*1/);
        // Design pass 4: the handle size is declared once on the range root, so the
        // root can reserve the same box the circle paints.
        const root = css.match(new RegExp(`${RANGE}\\s*\\{([^}]*)\\}`))?.[1];
        expect(root).toMatch(/--slider-handle-size:\s*max\(1\.25rem/);
        expect(rule).toMatch(/width:\s*var\(--slider-handle-size\)/);
        expect(rule).toMatch(/height:\s*var\(--slider-handle-size\)/);
        const edge = rule!.match(/border:[^;]*var\(--foreground\)\s*(\d+)%/);
        expect(Number(edge?.[1])).toBeGreaterThanOrEqual(55);
    });

    it("gives each handle a coarse-pointer hit-slop at the touch target", async () => {
        const css = await sliderCss();
        const slop = css.match(
            new RegExp(`@media \\(pointer: coarse\\)\\s*\\{\\s*${RANGE} \\.slider-thumb::after\\s*\\{([^}]*)\\}`),
        )?.[1];
        expect(slop, "no coarse slop on the range thumb").toBeTruthy();
        expect(slop).toMatch(/var\(--touch-target/);
    });

    it("draws the unselected track as a groove distinct from the fill", async () => {
        const css = await sliderCss();
        const track = css.match(new RegExp(`${RANGE} \\.slider-track\\s*\\{([^}]*)\\}`))?.[1];
        expect(track, "no range-track rule").toBeTruthy();
        expect(track).toMatch(/box-shadow:\s*inset/);
    });

    it("routes the fill's sampler to none — a control is not a plate", async () => {
        const css = await sliderCss();
        const fill = css.match(/(?:^|\n)\.slider-range\s*\{([^}]*)\}/)?.[1];
        expect(fill).toMatch(/--liquid-fill-blur:\s*none/);
    });
});

// Design pass 4 (P4-filters-10, P3-crit-14): an untouched range filter painted a 20px
// saturated slab across its whole domain and read as active. The range is now a thin
// rail with a quiet fill at its bounds, full ink only once narrowed, and circle handles.
describe("Slider — the range register", () => {
    const sliderCss = async () => {
        const { readFileSync } = await import("node:fs");
        return readFileSync("src/components/slider/styles.css", "utf8").replace(
            /\/\*[\s\S]*?\*\//g,
            "",
        );
    };
    const RANGE = String.raw`\.glass-slider\[data-range\]`;
    const NOT_SPECTRUM = String.raw`:not\(\[data-variant="spectrum"\]\)`;

    it("marks a range narrowed only when an end moves in from its bound", async () => {
        const atBounds = mount(Slider, {
            props: { modelValue: [50, 161000], min: 50, max: 161000, "aria-label": "Enrollment" },
        });
        expect(atBounds.attributes("data-narrowed")).toBeUndefined();

        await atBounds.setProps({ modelValue: [5000, 161000] });
        expect(atBounds.attributes("data-narrowed")).toBe("true");

        await atBounds.setProps({ modelValue: [50, 161000] });
        expect(atBounds.attributes("data-narrowed")).toBeUndefined();

        const upper = mount(Slider, {
            props: { modelValue: [0, 80], min: 0, max: 100, "aria-label": "Window" },
        });
        expect(upper.attributes("data-narrowed")).toBe("true");

        const single = mount(Slider, { props: { modelValue: [40], "aria-label": "Value" } });
        expect(single.attributes("data-narrowed")).toBeUndefined();
    });

    it("narrows an uncontrolled range on its own update", async () => {
        const wrapper = mount(Slider, {
            props: { defaultValue: [0, 100], step: 10, "aria-label": "Window" },
        });
        await wrapper.vm.$nextTick();
        expect(wrapper.attributes("data-narrowed")).toBeUndefined();
        await wrapper.findAll('[role="slider"]')[0]!.trigger("keydown", { key: "ArrowRight" });
        expect(wrapper.attributes("data-narrowed")).toBe("true");
    });

    it("draws the range on a rail of at most 6px", async () => {
        const css = await sliderCss();
        const root = css.match(new RegExp(`${RANGE}${NOT_SPECTRUM}\\s*\\{([^}]*)\\}`))?.[1];
        const rail = root?.match(/--slider-rail-height:\s*([\d.]+)rem/)?.[1];
        expect(Number(rail) * 16).toBeGreaterThanOrEqual(4);
        expect(Number(rail) * 16).toBeLessThanOrEqual(6);
        expect(root).toMatch(/--slider-track-height:\s*var\(--slider-rail-height\)/);
    });

    it("fills quiet at the bounds and with full ink only when narrowed", async () => {
        const css = await sliderCss();
        const quiet = css.match(
            new RegExp(`${RANGE}${NOT_SPECTRUM} \\.slider-range\\s*\\{([^}]*)\\}`),
        )?.[1];
        const strength = quiet?.match(/--liquid-fill-strength:\s*var\(--slider-range-quiet,\s*(\d+)%\)/)?.[1];
        expect(Number(strength)).toBeLessThanOrEqual(30);
        expect(quiet).toMatch(/box-shadow:\s*none/);
        const full = css.match(
            new RegExp(`${RANGE}\\[data-narrowed\\]${NOT_SPECTRUM} \\.slider-range\\s*\\{([^}]*)\\}`),
        )?.[1];
        expect(full).toMatch(/--liquid-fill-strength:\s*100%/);
        // A hover must not ink a range at its bounds.
        expect(css).toMatch(/:not\(\[data-range\]\):hover \.slider-range/);
    });

    it("draws the handles as circles", async () => {
        const css = await sliderCss();
        const thumb = css.match(
            new RegExp(`${RANGE}${NOT_SPECTRUM} \\.slider-thumb\\s*\\{([^}]*)\\}`),
        )?.[1];
        expect(thumb).toMatch(/border-radius:\s*var\(--radius-circle\)/);
        expect(css).not.toMatch(new RegExp(`${RANGE}${NOT_SPECTRUM} \\.slider-thumb\\s*\\{[^}]*corner-shape`));
    });
});
