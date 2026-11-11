// U/FOLD RG: three composites set inside a dock or a drawer that the library's own
// rules reshaped.
//
// L2-chrome-1 — the open-seat rule read `aria-current` at any depth, so a PagerDots
// (which holds a current dot) became the run's open seat and was forced to the
// open-seat width; its dots shrank under pips that kept their cells.
// F2-5 — the dock's content-box fill clip read the capsule classes, so a ToggleGroupItem
// in a dock painted its selected fill as a rectangle inside the pill.
// L2-chrome-7 — the inline finder's field shrank below `--control-h-md` in a bounded
// command column.
//
// The geometry itself was witnessed in Chromium at 390/768/1440, both themes and with
// hasTouch on; these arms pin the rules that produce it.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { nextTick } from "vue";
import GlassDock from "@glass/components/dock/GlassDock.vue";

const read = (rel: string): string => readFileSync(join(process.cwd(), rel), "utf8");
const declarations = (rel: string): string => read(rel).replace(/\/\*[\s\S]*?\*\//g, "");
const rule = (css: string, selector: string): string => {
    const at = css.indexOf(`${selector} {`);
    expect(at, `${selector} is authored`).toBeGreaterThanOrEqual(0);
    return css.slice(at, css.indexOf("}", at));
};

const CURRENT = '[aria-current]:not([aria-current="false"])';

describe("RG/L2-chrome-1: the open seat is the seat, never the pager", () => {
    const css = declarations("src/components/dock/styles/run.css");

    it("reads a wrapper seat one level down and never a PagerDots seat", () => {
        const wrapperArm = `:has(> ${CURRENT}):not([data-slot="pager-dots"])`;
        expect(css).toContain(`.glass-dock .dock-run > ${wrapperArm} {`);
        expect(css).toContain(`.glass-dock.vertical .dock-run > ${wrapperArm} {`);
        // No arm reads aria-current at any depth any more.
        expect(css).not.toContain(`:has(${CURRENT})`);
    });

    function dock(seats: string) {
        return mount(GlassDock, {
            props: { collapse: "open" as const },
            slots: { default: seats },
            attachTo: document.body,
        });
    }

    it("JS agrees: a wrapper's direct current child opens it", async () => {
        const w = dock(
            `<div data-glass-dock-seat data-seat="0" tabindex="0"><a href="#">a</a></div>` +
                `<div data-glass-dock-seat data-seat="1" tabindex="0"><a href="#" aria-current="page">b</a></div>`,
        );
        await nextTick();
        expect(w.get('[data-seat="1"]').attributes("tabindex")).toBe("0");
        expect(w.get('[data-seat="0"]').attributes("tabindex")).toBe("-1");
        w.unmount();
    });

    it("JS agrees: a pager seat holding a current dot is not the open seat", async () => {
        const w = dock(
            `<div data-glass-dock-seat data-seat="0" tabindex="0"><a href="#">a</a></div>` +
                `<div data-glass-dock-seat data-seat="1" data-slot="pager-dots" tabindex="0">` +
                `<button aria-current="true">1</button></div>`,
        );
        await nextTick();
        expect(w.get('[data-seat="0"]').attributes("tabindex")).toBe("0");
        expect(w.get('[data-seat="1"]').attributes("tabindex")).toBe("-1");
        w.unmount();
    });

    it("the rail is never narrower than its pips", () => {
        const sfc = read("src/components/pager-dots/PagerDots.vue");
        const rail = rule(sfc, "    .pager-dots");
        expect(rail).toMatch(/flex:\s*none/);
        expect(rail).toMatch(/min-inline-size:\s*max-content/);
        expect(rule(sfc, "    .pager-dot")).toMatch(/flex:\s*0 0 var\(--pager-hit-cell\)/);
    });
});

describe("RG/F2-5: the dock's fill clip is its own icon control's", () => {
    const css = declarations("src/styles/glass/glass-capsule.css");

    it("no capsule a consumer sets in a dock is clipped to its content box", () => {
        expect(css).not.toMatch(/\.glass-dock\s+:is\(\.glass-capsule/);
        const clips = css.match(/[^{}]+\{[^}]*background-clip:\s*content-box[^}]*\}/g) ?? [];
        expect(clips.map((c) => c.slice(0, c.indexOf("{")).trim())).toEqual([
            ".glass-dock .dock-icon-button",
        ]);
    });
});

describe("RG/L2-chrome-7: the inline finder holds the field height", () => {
    it("the field row does not shrink in a bounded command column", () => {
        const css = declarations("src/components/command/styles.css");
        const field = rule(css, '.command__input-wrapper[data-register="field"]');
        expect(field).toMatch(/flex:\s*none/);
        expect(field).toMatch(/block-size:\s*var\(--control-h-md\)/);
    });
});
