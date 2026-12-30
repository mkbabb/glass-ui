from ed import *
import re
ed("src/components/toast/ToastAction.vue",
("transition-colors hover:bg-secondary active:bg-[color-mix(in_oklab,var(--secondary),var(--foreground)_12%)] data-press:bg-[color-mix(in_oklab,var(--secondary),var(--foreground)_12%)] disabled","transition-colors disabled"),
("'focus-ring inline-flex h-[calc","'toast-action focus-ring inline-flex h-[calc"))
p=T+"src/components/toast/ToastAction.vue"; s=open(p).read().rstrip()+"""

<style>
@layer components.glass {
    @media (hover: hover) {
        .toast-action:hover {
            background-color: var(--secondary);
        }
    }

    /* The press deepens the hover's fill, by pointer or by key. */
    .toast-action:is(:active, [data-press]) {
        background-color: color-mix(in oklab, var(--secondary), var(--foreground) 12%);
    }
}
</style>
"""; open(p,"w").write(s)
B="tests/components/button/Button.test.ts"
cut(B,'    it("hands pointer and keyboard feedback to one hydrated press owner"','    it("','''    it("writes no style of its own under a press, which the sheet shows as tone", async () => {
        const wrapper = mount(Button, { slots: { default: "Save" }, attachTo: document.body });
        const button = wrapper.get("button");
        await button.trigger("keydown", { key: "Enter" });
        expect(button.attributes("data-press")).toBe("");
        expect(button.attributes("style")).toBeUndefined();
        wrapper.unmount();
        for (const arm of ["primary", "quiet", "text"]) {
            expect(live(STYLES).replace(/\\s+/g, " ")).toMatch(
                new RegExp(`data-emphasis="${arm}"[^{]*:is\\\\(:active, \\\\[data-press\\\\]\\\\)[^{]*\\\\{[^}]*background`),
            );
        }
        expect(live(STYLES)).not.toMatch(/(?:^|[\\s{;])(?:scale|transform)\\s*:/);
    });

''')
ed(B,("""eleased""","""eleased""")) if False else None
p=T+B; s=open(p).read()
s=s.replace("""surface legs that `base.css`'s own doctrine says survive PRM. The press's
        // reduced-motion rule re-points its fill and leaves the list alone; the other
        // eases the in-flight mark's slot (the next case).""","""surface legs that `base.css`'s own doctrine says survive PRM. The one rule left
        // eases the in-flight mark's slot (the next case).""")
i=s.index("        expect(prm).toHaveLength(2);"); j=s.index("        const base = live(STYLES).match",i)
s=s[:i]+"        expect(prm).toHaveLength(1);\n"+s[j:]
s=s.replace("        expect(base![1]).toMatch(/scale var\\(--transition-liquid-spatial-duration\\)/);\n","        expect(base![1]).not.toMatch(/scale/);\n")
s=s.replace('            expect(classes).not.toContain("glass-specular-track");\n','')
open(p,"w").write(s)
p=T+"tests/components/control-bit/binary-triad.test.ts"; s=open(p).read()
s=s.replace('            expect(root.classList.contains("tap-squish")).toBe(true);\n','')
s=s.replace("""     * host clause is the load-bearing one: `.tap-squish` is the declared press
     * register, and a `transition` shorthand on the HOST replaces its property list
     * wholesale, so the checkbox's 4-leg shorthand with no `scale` leg landed the
     * squish in 0ms. Face, mark and thumb are different elements — a clobber is
     * impossible by construction rather than by discipline. */""","""     * host clause is the load-bearing one: face, mark and thumb are different elements
     * with their own transitions, so none can clobber another's. */"""); open(p,"w").write(s)
TL="tests/components/custom/timeline/timeline.contract.test.ts"
cut(TL,'describe("T-FLEX-1 — one cap','    it("the stretch is ≥1','''describe("T-FLEX-1 — one cap for the meniscus and the swell", () => {
    it("the cap is written once, and a hover and a press are fills", () => {
        expect(live.match(/1\\.08/g)).toHaveLength(1);
        expect(live).toMatch(/maxStretch: \\(\\) => MAX_SWELL/);
        expect(live).not.toMatch(/maxStretch:\\s*[\\d.]/);
        expect(live).not.toMatch(/(?:^|\\s)scale:/m);
    });

''')
s=open(T+TL).read(); print([l for l in s.split("\n") if "SCALE_PAPER" in l or "scale-press" in l])
DM="tests/components/dark-mode-toggle.contract.test.ts"
ed(DM,("""        await nextTick();
        expect(button.attributes("data-press-armed")).toBe("");

""",""),("uses the shared cancellable press response without a second command path","a cancelled press leaves the one command path alone"),
("""        // The press still answers: its drive climbs while the button is down.
        await new Promise((r) => setTimeout(r, 80));
        const drive = Number(/--press-t:\\s*([\\d.]+)/.exec(button.attributes("style") ?? "")?.[1]);
        expect(drive).toBeGreaterThan(0);
""","""        // The press still answers.
        expect(button.attributes("data-press")).toBe("");
"""))
ed("tests/components/dialog/dialog-close-contrast.test.ts",("/:active::before\\s*","/:is\\(:active, \\[data-press\\]\\)::before\\s*"))
ed("tests/components/dialog/dialog-room.test.ts",(":active::before\\s*",":is\\(:active, \\[data-press\\]\\)::before\\s*"),('        expect(declOf(hover, "scale")).not.toBe(declOf(press, "scale"));\n','        expect(hover + press).not.toContain("scale");\n'))
cut("tests/components/easing.contract.test.ts",'    it("answers a press on the house register','});\n\ndescribe("G-E10','''    it("answers a press in tone, at one size", () => {
        const wrapper = mountPicker();
        const handle = wrapper.get('[data-slot="easing-handles"] [role="slider"]');
        // A pointer-captured drag suppresses `:active`, so the drag state is the press.
        expect(handle.classes()).toContain("cursor-grab");
        expect(handle.classes()).toContain("fill-foreground");
        wrapper.unmount();

        const picker = source("EasingPicker.vue");
        expect(picker).toContain("cursor-grabbing fill-foreground/70");
        expect(picker).not.toMatch(/['" ]scale-/);
    });
''')
ed("tests/components/ui/surface/Surface.test.ts",('            "styles/glass-specular-track.css",\n',''))
ed("tests/composables/motion/press.test.ts",('from "@glass/composables/motion";','from "@glass/composables/motion/spring/useLiquidPress";'))
O="tests/gates/overfit-structure.test.ts"
ed(O,("`useLiquidPress` is named","`useSpring` is named"),('`export * from "./spring/useLiquidPress"` alone.','`export * from "./spring/useSpring"` alone.'),('published.has("useLiquidPress")).toBe(true)','published.has("useSpring")).toBe(true)'))
E="tests/styles/engage-ladder.test.ts"
p=T+E; s=open(p).read()
i=s.index("        // THE DEFECT THIS ROW CURED, held"); j=s.index("    it(\"the asymmetry is carried",i)
s=s[:i]+"""        // `.interactive-item` is the recipe most of the library's rows compose. A light leg
        // on `--duration-fast` (0.2s) sits outside the 150ms acknowledge budget it
        // publishes.
        const base = decomment(BASE);
        const block = braceBlock(base, base.indexOf(".interactive-item {"));
        expect(block).toContain("--engage-control-engage-release");
        expect(block).not.toContain("background-color var(--duration-fast)");
    });

"""+s[j:]
i=s.index('    it("HOVER GEOMETRY BUDGET'); j=s.index('    it("the ladder MINTS nothing',i)
s=s[:i]+"""    it("HOVER GEOMETRY BUDGET — the library declares no hover or press scale but the dock's", () => {
        // §4 HOVER says "size ≤8%", which is the ceiling for a site's own hover scale.
        // Glass's parts answer in tone.
        const declared = [...decomment(SCALES).matchAll(/(--scale-[a-z-]*):\\s*([\\d.]+)/g)].map(
            (m) => [m[1], Number(m[2])],
        );
        expect(declared).toEqual([["--scale-press-dock", 0.96]]);
        expect(HOVER_GEOMETRY_BUDGET).toBe(1.08);
    });

"""+s[j:]
i=s.index('    it("the shared press rung retires its transform'); j=s.index('    it("the pointer-fine rung is guarded',i)
s=s[:i]+"""    it("the shared press is a fill, the same in either motion setting", () => {
        const base = decomment(BASE);
        const press = braceBlock(base, base.indexOf(".interactive-item:is(:active, [data-press]) {"));
        expect(press).toContain("background-color: var(--accent);");
        expect(base).not.toMatch(/(?:^|[\\s{;])scale\\s*:/);
    });

"""+s[j:]
s=s.replace("""the base.css guard exists to prevent stays fully live, and NONE of the six
        // composes `.tap-squish`, so the press rung is not their touch answer either.""","""the base.css guard exists to prevent stays fully live.""")
open(p,"w").write(s)
p=T+"tests/styles/contrast-computed.test.ts"; s=open(p).read()
s=s.replace("""            const reduce = css.slice(css.indexOf("@media (prefers-reduced-motion: reduce)"));
""","").replace("""                reduce.match(
                    new RegExp(""","""                css.match(
                    new RegExp(""").replace("""${scheme}:active:not\\\\(:disabled""","""${scheme}:is\\\\(:active, \\\\[data-press\\\\], \\\\[aria-pressed="true"\\\\]:not\\\\(\\\\[data-loading\\\\]\\\\)\\\\):not\\\\(:disabled"""); open(p,"w").write(s)
ed("tests/styles/material-bound.test.ts",("/\\.glass-menu-row:active[^{]*","/\\.glass-menu-row:is\\(:active[^{]*"))
ed("tests/styles/gradient-fills.test.ts",('    "styles/glass/material.css": 2,\n','')) 
N="tests/styles/no-overshoot-past-panel.test.ts"
s=open(T+N).read(); i=s.index('    it("the cel entrance times'); s=s[:i].rstrip()+"\n});\n"; open(T+N,"w").write(s)
p=T+"tests/styles/dissolve.test.ts"; s=open(p).read()
s=s.replace("""        expect(PROPERTY_REGS_CSS).toMatch(/@property\\s+--vap-ink-blur\\s*\\{[^}]*syntax:/);\n""","")
s=s.replace("    inkBlurFraction,\n","")
i=s.index('    it("2 · blur LEADS the fade'); j=s.index("    it(\"3 · the ink's collapse",i)
s=s[:i]+"""    it("2 · the ink fades sharp, floored at 0.30", () => {
        expect(declOf(base(), "--vap-ink-floor")).toBe(
            String(VAPORIZE_CONSTANTS.inkOpacityFloor),
        );
        const stops = keyframeStops("glass-vaporize-ink");
        expect(stops.some((s) => s.decls.get("opacity") === "var(--vap-ink-floor)")).toBe(true);
        expect(stops.some((s) => s.decls.has("filter"))).toBe(false);
    });

"""+s[j:]
open(p,"w").write(s); print([l for l in s.split("\n") if "ink-reduced" in l or "PROPERTY_REGS" in l or "blur" in l.lower() and "ink" in l])
p=T+"tests/public-surface.spec.ts"; s=open(p).read()
s=s.replace('    "createSpecularWriter",\n','').replace('    "useSpecularTracking",\n','').replace('    "vSpecular",\n',''); open(p,"w").write(s)
C="tests/components/collapsible.contract.test.ts"
p=T+C; s=open(p).read()
s=s.replace('expect(content.get(".body").element.parentElement).toBe(content.element);','''// The class and the padding sit on the box round the slot, inside the region that clips.
        const body = content.get(".disclosure-content-body").element;
        expect(content.get(".body").element.parentElement).toBe(body);
        expect(body.parentElement).toBe(content.element);''')
i=s.index("// A region mounted in either state does not animate;"); 
s=s[:i]+'''// A region moves only while its state changes: one mounted in either state is already where
// it belongs.
describe("Collapsible — the height engine", () => {
    const content = () => document.querySelector<HTMLElement>('[data-slot="collapsible-content"]')!;

    it("arms on a change, holds the content until its row has closed, then lets it go", async () => {
        const wrapper = mountCollapsible(true);
        await nextTick();
        expect(content().hasAttribute("data-armed")).toBe(false);
        let land!: () => void;
        const finished = new Promise<void>((ok) => (land = ok));
        content().getAnimations = () => [
            { transitionProperty: "grid-template-rows", finished } as unknown as Animation,
        ];
        await wrapper.get("button").trigger("click");
        await nextTick();
        expect(content().getAttribute("data-armed")).toBe("true");
        expect(content().getAttribute("data-state")).toBe("closed");
        expect(content().hasAttribute("hidden")).toBe(false);
        expect(content().textContent).not.toBe("");
        land();
        await new Promise((ok) => setTimeout(ok));
        expect(content().hasAttribute("data-armed")).toBe(false);
        expect(content().getAttribute("hidden")).toBe("");
        expect(content().textContent).toBe("");
        wrapper.unmount();
        document.body.innerHTML = "";
    });

    it("a press mid-close keeps the region, and the close it cut short never lands", async () => {
        const wrapper = mountCollapsible(true);
        await nextTick();
        let cancel!: () => void;
        const finished = new Promise<void>((_, no) => (cancel = no));
        content().getAnimations = () => [
            { transitionProperty: "grid-template-rows", finished } as unknown as Animation,
        ];
        await wrapper.get("button").trigger("click");
        await nextTick();
        content().getAnimations = () => [];
        await wrapper.get("button").trigger("click");
        cancel();
        await new Promise((ok) => setTimeout(ok));
        expect(content().getAttribute("data-state")).toBe("open");
        expect(content().hasAttribute("hidden")).toBe(false);
        expect(content().textContent).not.toBe("");
        wrapper.unmount();
        document.body.innerHTML = "";
    });

    it("measures nothing and writes no height", async () => {
        const wrapper = mountCollapsible(true);
        await nextTick();
        expect(content().getAttribute("style") ?? "").not.toContain("--reka");
        const { readFileSync } = await import("node:fs");
        const sheet = readFileSync("src/components/_shared/disclosure/disclosure.css", "utf8");
        expect(sheet).not.toContain("--reka-");
        wrapper.unmount();
        document.body.innerHTML = "";
    });
});
'''
open(p,"w").write(s)
