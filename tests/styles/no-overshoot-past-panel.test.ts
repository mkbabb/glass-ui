import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Nothing overshoots past the panel spring. The loud register that a selectable chip,
// the slider's release and the cartoon cast ride is the panel spring itself, not a raw
// curve with a dip below zero and a 1.22 peak; every line that plays it takes the panel's
// own clock, since a spring curve over a shorter length runs faster than its spring. The
// disclosure caret turns on the present spring over its own settle clock, which lands
// without passing its rest.
const strip = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, "");
const motion = strip(readFileSync("src/styles/tokens/scheme-motion.css", "utf8"));
const btn = strip(readFileSync("src/styles/utilities/btn.css", "utf8"));

function sheets(dir: string): string[] {
    return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
        const at = join(dir, e.name);
        if (e.isDirectory()) return sheets(at);
        return /\.(css|vue)$/.test(e.name) ? [at] : [];
    });
}

// Each comma-separated item of every `transition` and `animation` shorthand in src.
function motionItems(): { file: string; item: string }[] {
    const out: { file: string; item: string }[] = [];
    for (const file of sheets("src")) {
        const css = strip(readFileSync(file, "utf8"));
        for (const m of css.matchAll(/(?:^|[;{\s])(?:transition|animation)\s*:\s*([^;{}]+);/g)) {
            let depth = 0;
            let from = 0;
            const value = m[1];
            for (let i = 0; i <= value.length; i++) {
                const c = value[i];
                if (c === "(") depth++;
                else if (c === ")") depth--;
                else if ((c === "," && depth === 0) || i === value.length) {
                    out.push({ file, item: value.slice(from, i).replace(/\s+/g, " ").trim() });
                    from = i + 1;
                }
            }
        }
    }
    return out;
}

describe("no overshoot past panel", () => {
    it("the disclosure caret turns on the present spring over its own clock", () => {
        const body = btn.match(/@utility transition-disclosure\s*\{([^}]*)\}/)?.[1] ?? "";
        expect(body.trim()).toBe("transition: rotate var(--spring-present-duration) var(--spring-present);");
    });

    it("the caret's spring never passes its rest", () => {
        const spring = readFileSync("src/styles/tokens/scheme-spring.css", "utf8");
        const curve = spring.match(/--spring-present:\s*linear\(([^;]*)\);/)?.[1] ?? "";
        const stops = curve.split(",").map((stop) => Number.parseFloat(stop.trim()));
        expect(stops.length).toBeGreaterThan(2);
        expect(Math.max(...stops)).toBeLessThanOrEqual(1);
        expect(Math.min(...stops)).toBeGreaterThanOrEqual(0);
    });

    it("--ease-cartoon-punch aliases the panel spring at :root", () => {
        const decls = [...motion.matchAll(/--ease-cartoon-punch:\s*([^;]+);/g)].map((m) => m[1].trim());
        expect(decls[0]).toBe("var(--spring-panel)");
        // the only other declaration is the reduced-motion floor
        expect(decls.slice(1)).toEqual(["var(--ease-standard)"]);
        expect(motion).not.toMatch(/--ease-cartoon-punch:\s*linear\(/);
    });

    it("every line that plays the loud register takes the panel's own clock", () => {
        const loud = motionItems().filter(({ item }) => item.includes("var(--ease-cartoon-punch"));
        // the chip's pop, the cast's travel and spread, and the slider's release
        expect(loud.length).toBeGreaterThanOrEqual(4);
        for (const { file, item } of loud) expect(`${file}: ${item}`).toContain("var(--spring-panel-duration)");
    });

    it("the cel entrance times its keyframe legs on a curve that is not a spring", () => {
        const enter = strip(readFileSync("src/styles/glass/liquid-enter.css", "utf8")).replace(/\s+/g, " ");
        expect(enter).toContain("animation: gl-cel-slam var(--lq-enter-duration) var(--ease-out) both;");
        expect(enter).toContain("animation: gl-cast-lag var(--lq-enter-duration) var(--ease-out) both;");
        expect(enter).not.toMatch(/gl-(cel-slam|cast-lag)[^;]*--spring-/);
    });
});
