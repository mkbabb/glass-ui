// How far a stop's own turn sits from the base colour's turn when color's ramp swings
// half the wheel, with the stops handed to the Blob as hex: for seeds round the wheel at
// six lightnesses and five chromas, each harmony, a swing of 179, 180 and 181 degrees,
// with the lightness and chroma kept or changed. Reads the smallest |turn| of a stop, the
// largest spread between a ramp's stops, and the largest gap between a stop's turn and
// the base's, counted round the wheel. Sets the tie window of 127a's stop rule. Copied
// into <tree>/tests/__bl by tools/r4/unit.sh.
import { it } from "vitest";
import { cssToOklch, deriveBlobPalette, oklchStopToHex } from "@glass/composables/color";

const turn = (a: number, b: number) => ((b - a + 540) % 360) - 180;
const harmonies = ["analogous", "triad", "tetradic", "complementary"] as const;
const ramp = (css: string, harmony: (typeof harmonies)[number]) => {
    const seed = cssToOklch(css);
    // As a site hands them to the Blob: hex, read back as OKLCh.
    return deriveBlobPalette(css, { stopCount: 4, harmony, chromaCeiling: Math.max(0.16, seed.C), bodyLightness: seed.L }).map((s) => cssToOklch(oklchStopToHex(s)));
};

it("tie spread", () => {
    let least = 180;
    let spread = 0;
    let gap = 0;
    let worst = "";
    let worstGap = "";
    let n = 0;
    const Ls = [0.3, 0.45, 0.62, 0.72, 0.85, 0.95];
    const Cs = [0.025, 0.035, 0.06, 0.15, 0.25];
    for (const L of Ls) for (const C of Cs) for (let h = 0; h < 360; h += 15)
    for (const harmony of harmonies) for (const sw of [179, 180, 181])
    for (const [L2, C2] of [[L, C], [Ls[(Ls.indexOf(L) + 1) % Ls.length]!, Cs[(Cs.indexOf(C) + 1) % Cs.length]!]] as const) {
        const from = `oklch(${L} ${C} ${h})`;
        const to = `oklch(${L2} ${C2} ${(h + sw) % 360})`;
        const lead = turn(cssToOklch(from).h, cssToOklch(to).h);
        const a = ramp(from, harmony), b = ramp(to, harmony);
        const turns = a.map((s, i) => turn(s.h, b[i]!.h)).filter((_, i) => a[i]!.C > 0.02 && b[i]!.C > 0.02);
        if (!turns.length) continue;
        n += 1;
        // The turns against the first stop's, round the wheel, so a pair across the tie reads small.
        const rel = turns.map((t) => Math.abs(turn(turns[0]!, t)));
        const s = Math.max(...rel);
        const g = Math.max(...turns.map((t) => Math.abs(turn(lead, t))));
        least = Math.min(least, ...turns.map(Math.abs));
        const line = `${from} -> ${to} ${harmony}: base ${lead.toFixed(2)}, stops ${turns.map((t) => t.toFixed(2)).join(" ")}`;
        if (s > spread) { spread = s; worst = line; }
        if (g > gap) { gap = g; worstGap = line; }
    }
    console.log(`ramps read: ${n}`);
    console.log("least |turn| at a half-wheel swing:", least.toFixed(2));
    console.log("largest spread between a ramp's stops:", spread.toFixed(3), "at", worst);
    console.log("largest gap between a stop's turn and the base's:", gap.toFixed(3), "at", worstGap);
});
