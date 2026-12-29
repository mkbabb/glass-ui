import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SPRING_PRESETS } from "@glass/composables/motion/spring/springPresets";
import { springBandSettleSeconds } from "@glass/composables/motion/spring/springProjection";

// Each spring token is one curve WebKit's compositor takes in every Safari glass supports: a
// single cubic-bezier() that leaves rest at no speed and passes its target only where its
// row's damping is below one, by no more than that row's own first peak. Read off the token
// sheet as it ships, and checked here by sampling, not by the generator's own arithmetic.
const sheet = readFileSync("src/styles/tokens/scheme-spring.css", "utf8");
const BEZIER = /^cubic-bezier\(\s*(-?[\d.]+),\s*(-?[\d.]+),\s*(-?[\d.]+),\s*(-?[\d.]+)\s*\)$/;

function token(name: string): string {
    const found = sheet.match(new RegExp(`--spring-${name}:\\s*([^;]+);`));
    expect(found, `--spring-${name}`).not.toBeNull();
    return found![1]!.trim();
}

function points(name: string): [number, number, number, number] {
    const found = BEZIER.exec(token(name));
    expect(found, `--spring-${name} is one cubic-bezier()`).not.toBeNull();
    return found!.slice(1, 5).map(Number) as [number, number, number, number];
}

/** The highest value the curve reaches, by sweeping its parameter. */
function peakOf([, y1, , y2]: number[]): number {
    let peak = 0;
    for (let i = 0; i <= 20000; i++) {
        const s = i / 20000;
        peak = Math.max(peak, 3 * (1 - s) * (1 - s) * s * y1! + 3 * (1 - s) * s * s * y2! + s * s * s);
    }
    return peak;
}

describe("the spring curves", () => {
    it("are one cubic-bezier() per row and no linear()", () => {
        expect(sheet).not.toMatch(/--spring-[a-z]+:\s*linear\(/);
        for (const row of SPRING_PRESETS) points(row.name);
    });

    it("leave rest at no speed", () => {
        for (const row of SPRING_PRESETS) {
            const [x1, y1] = points(row.name);
            expect(y1, row.name).toBe(0);
            expect(x1, row.name).toBeGreaterThan(0);
        }
    });

    it("pass their target only where the row's damping is below one, by no more than its own peak", () => {
        for (const row of SPRING_PRESETS) {
            const zeta = row.dampingFraction;
            const ownPeak = zeta < 1 ? Math.exp((-zeta * Math.PI) / Math.sqrt(1 - zeta * zeta)) : 0;
            const over = peakOf(points(row.name)) - 1;
            if (zeta >= 1) expect(over, row.name).toBeLessThanOrEqual(1e-9);
            expect(over, row.name).toBeLessThanOrEqual(ownPeak + 1e-9);
        }
    });

    it("let exactly one row rebound, the row whose peak is outside its band", () => {
        const rebounding = SPRING_PRESETS.filter((row) => peakOf(points(row.name)) > 1 + 1e-9);
        expect(rebounding.map((row) => row.name)).toEqual(
            SPRING_PRESETS.filter((row) => {
                const zeta = row.dampingFraction;
                return zeta < 1 && Math.exp((-zeta * Math.PI) / Math.sqrt(1 - zeta * zeta)) > row.settleBand;
            }).map((row) => row.name),
        );
        expect(rebounding).toHaveLength(1);
    });

    it("play over the row's band settle, the length each curve was fitted on", () => {
        for (const row of SPRING_PRESETS) {
            expect(sheet).toContain(`--spring-${row.name}-settle: ${springBandSettleSeconds(row)}s;`);
        }
    });
});
