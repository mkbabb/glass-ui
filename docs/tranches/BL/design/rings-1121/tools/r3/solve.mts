// solve.mts: the accent ink solve for a tone against each shipped card, and its contrast
// against painted grounds read in the browser.
import { mixColors, safeAccentColor, convertColor } from "@mkbabb/value.js/color";
import { parseCssColor, serializeCssColor } from "@mkbabb/value.js/css";
const p = (c: string) => { const r = parseCssColor(c); if (!r.ok) throw new Error(c); return r.value; };
const v = (r: any) => { if (!r.ok) throw new Error(JSON.stringify(r.error)); return r.value; };
const lum = (c: any) => { const [r, g, b] = v(convertColor(c, "srgb-linear")).channels; return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const lumRgb = (a: number[]) => { const [r, g, b] = a.map((x) => { x /= 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const cards = { light: "hsl(30 85% 96%)", dark: "hsl(26 22% 17%)" };
const tones = { green: "oklch(0.62 0.17 150)", amber: "oklch(0.82 0.14 80)" };
const painted: Record<string, number[]> = { green: [69, 102, 61], amber: [144, 110, 65] };
for (const [tn, t] of Object.entries(tones)) for (const [sn, s] of Object.entries(cards)) {
  for (const k of [0.18, 0.25]) {
    const band = v(mixColors(p(s), p(t), k, { space: "oklab" }));
    const ink = v(safeAccentColor(p(t), band, { minimumRatio: 4.5, gamut: "srgb" }));
    const css = v(serializeCssColor(ink));
    const out: any = { tn, sn, k, ink: css, vsBand: ratio(lum(ink), lum(band)).toFixed(2) };
    if (sn === "dark") out.vsPainted = ratio(lum(ink), lumRgb(painted[tn])).toFixed(2), out.fgVsPainted = ratio(lumRgb([233, 230, 226]), lumRgb(painted[tn])).toFixed(2);
    console.log(JSON.stringify(out));
  }
}
