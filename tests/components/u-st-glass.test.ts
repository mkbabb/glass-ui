// U/ST glass rows (2026-11-12 stories plan): unit contracts for G-01 (Metric lede),
// G-02 (plain dock run), G-03 (dwell linger + move-gated intent), G-05 (two-axis
// FadingScroll), G-07 (still grounds). Motion and geometry are measured in the browser
// spec tests-visual/u-st-glass.spec.ts.
import { readFileSync } from "node:fs";
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import { Metric } from "@glass/components/metric";
import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";
import { useDockState } from "@glass/components/dock/composables/useDockState";
import { dockLinger } from "@glass/components/dock/constants";
import FadingScroll from "@glass/components/fading-scroll/FadingScroll.vue";
import { auroraFallbackGround, DEFAULT_AURORA_CONFIG } from "@glass/components/aurora";
import { StillConstellation, sampleEvenly } from "@glass/components/constellation";

describe("G-01 Metric lede", () => {
    it("2xl rides --type-display-4 through the one size property", () => {
        const css = readFileSync("src/components/metric/styles.css", "utf8");
        expect(css).toMatch(/\.metric\[data-size="2xl"\]\s*\{\s*--metric-value-size:\s*var\(--type-display-4\)/);
        expect(css).toMatch(/100cqi \/ \(var\(--metric-chars, 1\) \* 0\.62\)/);
    });

    it("align and fit stamp the root; fit carries the character count", () => {
        const w = mount(Metric, {
            props: { value: "743.6", unit: "Gbps", size: "2xl", posture: "stacked", align: "end", fit: true },
        });
        const root = w.get(".metric");
        expect(root.attributes("data-size")).toBe("2xl");
        expect(root.attributes("data-align")).toBe("end");
        expect(root.attributes("data-fit")).toBe("");
        expect(root.attributes("style")).toContain("--metric-chars: 5");
    });

    it("leaves existing postures unchanged (no align outside stacked, no fit by default)", () => {
        const w = mount(Metric, { props: { value: 3, align: "end" } });
        const root = w.get(".metric");
        expect(root.attributes("data-align")).toBeUndefined();
        expect(root.attributes("data-fit")).toBeUndefined();
        expect(root.attributes("style")).toBeUndefined();
    });
});

describe("G-02 plain run", () => {
    it("run=plain stamps data-run and the sheet clips without snapping", () => {
        const w = mount(GlassDock, {
            props: { run: "plain" },
            slots: { default: () => [h(DockControl, { "aria-label": "a" }, () => "a")], collapsed: () => h("span", "…") },
            attachTo: document.body,
        });
        expect(w.attributes("data-run")).toBe("plain");
        w.unmount();
        const css = readFileSync("src/components/dock/styles/run.css", "utf8");
        const rule = css.slice(css.indexOf('.glass-dock[data-run="plain"] .dock-run.dock-run'));
        expect(rule).toMatch(/overflow:\s*clip;/);
        expect(rule).toMatch(/scroll-snap-type:\s*none;/);
        expect(rule).toMatch(/scroll-timeline:\s*none;/);
    });

    it("the default run is unchanged (no data-run)", () => {
        const w = mount(GlassDock, { slots: { default: () => "x" }, attachTo: document.body });
        expect(w.attributes("data-run")).toBeUndefined();
        w.unmount();
    });
});

describe("G-03 dwell linger", () => {
    let clock = 0;
    const mounted: Array<{ unmount: () => void }> = [];
    beforeEach(() => {
        vi.useFakeTimers();
        clock = 0;
        vi.spyOn(performance, "now").mockImplementation(() => clock);
    });
    afterEach(() => {
        for (const m of mounted.splice(0)) m.unmount();
        vi.clearAllTimers();
        vi.useRealTimers();
        vi.restoreAllMocks();
    });
    const tick = (ms: number) => {
        clock += ms;
        vi.advanceTimersByTime(ms);
    };

    function mountState(intent = 120) {
        let handle!: ReturnType<typeof useDockState>;
        const C = defineComponent({
            setup() {
                const rootEl = ref<HTMLElement | null>(null);
                handle = useDockState({ rootEl, hoverIntent: intent });
                return () => h("div", { ref: rootEl });
            },
        });
        mounted.push(mount(C, { attachTo: document.body }));
        return handle;
    }
    const enter = (s: ReturnType<typeof useDockState>) =>
        s.onMouseEnter(new MouseEvent("mouseenter", { screenX: 10, screenY: 10 }));
    const move = (s: ReturnType<typeof useDockState>) =>
        s.onPointerMove(new MouseEvent("pointermove", { screenX: 14, screenY: 10 }) as PointerEvent);

    it("the linger is clamp(0.5 × dwell, 400, 2400)", () => {
        expect(dockLinger(300)).toBe(400);
        expect(dockLinger(1000)).toBe(500);
        expect(dockLinger(6000)).toBe(2400);
    });

    it.each([
        [300, 400],
        [1000, 500],
        [6000, 2400],
    ])("a dwell of %i ms folds %i ms after the leave", (dwell, wait) => {
        const s = mountState();
        enter(s);
        move(s);
        tick(dwell);
        expect(s.state.value).toBe("hover");
        s.onMouseLeave();
        tick(wait - 50);
        expect(s.state.value).toBe("hover");
        tick(100);
        expect(s.state.value).toBe("collapsed");
    });

    it("returning within the wait cancels the fold", () => {
        const s = mountState();
        enter(s);
        move(s);
        tick(1000);
        s.onMouseLeave();
        tick(300);
        enter(s);
        tick(5000);
        expect(s.state.value).toBe("hover");
    });

    it("an enter with no move (a dock scrolled under a still pointer) opens nothing", () => {
        const s = mountState();
        enter(s);
        s.onPointerMove(new MouseEvent("pointermove", { screenX: 10, screenY: 10 }) as PointerEvent);
        tick(2000);
        expect(s.state.value).toBe("collapsed");
    });

    it("the intent is settable and counts from the move", () => {
        const s = mountState(120);
        enter(s);
        tick(500);
        move(s);
        tick(100);
        expect(s.state.value).toBe("collapsed");
        tick(40);
        expect(s.state.value).toBe("hover");
    });

    it("release() with the pointer outside starts the linger", () => {
        const s = mountState();
        enter(s);
        move(s);
        tick(1000);
        s.keepOpen();
        s.onMouseLeave();
        tick(5000);
        expect(s.state.value).toBe("hover");
        s.release();
        tick(2450);
        expect(s.state.value).toBe("collapsed");
    });

    it("a deliberate dismissal skips the wait", () => {
        const s = mountState();
        enter(s);
        move(s);
        tick(6000);
        s.collapse();
        expect(s.state.value).toBe("collapsed");
    });
});

describe("G-05 two-axis FadingScroll", () => {
    it("axis=both paints the intersected mask and drops the tab stop when asked", () => {
        const w = mount(FadingScroll, { props: { axis: "both", focusable: false } });
        expect(w.classes()).toContain("fading-scroll--both");
        expect(w.attributes("tabindex")).toBeUndefined();
        const css = readFileSync("src/styles/utilities/base-misc.css", "utf8");
        expect(css).toMatch(/\.fading-scroll--both\s*\{[^}]*mask-composite:\s*intersect/);
    });

    it("the table wrapper hides native bars and clips sub-4px horizontal overflow", () => {
        const css = readFileSync("src/components/table/styles.css", "utf8");
        expect(css).toMatch(/\.table-scroll\s*\{\s*scrollbar-width:\s*none/);
        expect(css).toMatch(/\.table-scroll::-webkit-scrollbar\s*\{\s*display:\s*none/);
        expect(css).toMatch(/\.table-scroll\[data-clip-x\]\s*\{\s*overflow-x:\s*hidden/);
    });
});

describe("G-07 still grounds", () => {
    it("auroraFallbackGround(raster:false) is gradients only, as one background value", () => {
        const g = auroraFallbackGround(DEFAULT_AURORA_CONFIG, { raster: false, grid: 4 });
        expect(g.background).not.toContain("url(");
        expect(g.background).toContain("radial-gradient(");
        expect(g.background.trim().endsWith(g.backgroundColor)).toBe(true);
    });

    it("sampleEvenly keeps the ends and the cap", () => {
        const pts = Array.from({ length: 302 }, (_, i) => i);
        const s = sampleEvenly(pts, 160);
        expect(s).toHaveLength(160);
        expect(s[0]).toBe(0);
        expect(s.at(-1)).toBe(301);
    });

    it("StillConstellation with maxNodes 160 of 302 renders at most 162 svg elements", () => {
        const nodes = Array.from({ length: 302 }, (_, i) => [((i * 37) % 302) / 302, ((i * 91) % 302) / 302] as const);
        const w = mount(StillConstellation, { props: { nodes, aspect: 2, maxNodes: 160 } });
        const count = 1 + w.element.querySelectorAll("*").length;
        expect(count).toBeLessThanOrEqual(162);
        const d = w.element.querySelector(".still-constellation__nodes")!.getAttribute("d")!;
        expect(d.match(/M/g)).toHaveLength(160);
    });

    it(".paper-grid re-resolves --paper-grid-opacity on the ruled element", () => {
        const css = readFileSync("src/styles/paper.css", "utf8");
        const rule = css.slice(css.indexOf(".paper-grid {"));
        expect(rule.slice(0, 1200)).toMatch(/--paper-grid-line:\s*color-mix\([^;]*--paper-grid-opacity/);
    });
});

describe("G-04 ExpandableContainer settle", () => {
    it("emits settle once per transition with the state reached", async () => {
        const { default: ExpandableContainer } = await import(
            "@glass/components/expandable-container/ExpandableContainer.vue"
        );
        const settles: string[] = [];
        const w = mount(ExpandableContainer, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
            props: { onSettle: (s: string) => settles.push(s) },
            slots: { default: "<div data-inside>x</div>" },
        });
        await w.setProps({ open: true });
        await vi.waitFor(() => expect(settles).toEqual(["open"]), { timeout: 3000 });
        expect(document.querySelector(".expandable-container")?.getAttribute("data-phase")).toBe("open");
        await w.setProps({ open: false });
        await vi.waitFor(() => expect(settles).toEqual(["open", "closed"]), { timeout: 3000 });
        await nextTick();
        expect(document.documentElement.style.overflow).toBe("");
        w.unmount();
    });
});
