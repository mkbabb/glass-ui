import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { SPRING_PRESETS } from "@glass/composables/motion/spring/springPresets";
import { springProjection } from "@glass/composables/motion/spring/springProjection";

const tokens = readFileSync(
    resolve(process.cwd(), "src/styles/tokens/scheme-spring.css"),
    "utf8",
);

// The max output value across the linear() stops — the overshoot the shipped
// token actually encodes. Each stop is `value` or `value position%`.
function parseStopsMax(stops: string): number {
    return stops
        .replace(/^linear\(/, "")
        .replace(/\)$/, "")
        .split(",")
        .map((stop) => Number.parseFloat(stop.trim()))
        .reduce((max, value) => Math.max(max, value), Number.NEGATIVE_INFINITY);
}

describe("springProjection", () => {
    it("reproduces every shipped spring token and rounded settle byte-for-byte", () => {
        for (const row of SPRING_PRESETS) {
            const projection = springProjection(row);
            expect(tokens).toContain(`--spring-${row.name}: ${projection.stops};`);
            expect(tokens).toContain(
                `--spring-${row.name}-settle: ${projection.settleSeconds}s;`,
            );
        }
    });

    it("reports peak as the overshoot the shipped stops encode", () => {
        for (const row of SPRING_PRESETS) {
            const projection = springProjection(row);
            // peak samples the timing function on its own grid while the stops
            // sample on theirs, so the two independent derivations agree to
            // ~1e-4 (measured worst case 8.7e-5) — a real cross-check of the
            // overshoot, not a self-copy. A gross peak error exceeds this.
            expect(projection.peak).toBeCloseTo(parseStopsMax(projection.stops), 3);
            expect(projection.peak).toBeGreaterThanOrEqual(1);
        }
    });

    it("ends every shipped curve with no step larger than 0.1 %", () => {
        // A curve sampled over its row's band ended up to 2.7 % short of 1 (dock 0.97317
        // at 97.959 %) and stepped there: 4 to 5 px on a 157 px glide. Each curve runs
        // until its spring is within 0.1 %, so its last step into 1 is no larger.
        for (const row of SPRING_PRESETS) {
            const stop = new RegExp(`--spring-${row.name}: linear\\(([^)]+)\\);`).exec(tokens);
            expect(stop, row.name).not.toBeNull();
            const values = stop![1]!.split(",").map((s) => Number.parseFloat(s.trim()));
            const last = values[values.length - 1]!;
            const penultimate = values[values.length - 2]!;
            expect(last).toBe(1);
            expect(Math.abs(last - penultimate), row.name).toBeLessThanOrEqual(0.001 + 1e-9);
        }
    });
});
