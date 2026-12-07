// dq.mts: the light destructive quiet ink drawn p toward the page's ink, against the hovered and the
// resting grounds read on a light card and on the page (readings/r3/chromium.json).
import { mixColors, convertColor } from "@mkbabb/value.js/color";
import { parseCssColor } from "@mkbabb/value.js/css";
const v = (r: any) => { if (!r.ok) throw new Error(JSON.stringify(r.error)); return r.value; };
const p = (c: string) => { const r = parseCssColor(c); if (!r.ok) throw new Error(c); return r.value; };
const lum = (c: any) => { const [r, g, b] = v(convertColor(c, "srgb-linear")).channels; return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const grounds: Record<string, string> = { cardHover: "rgb(225 202 187)", card: "rgb(226 211 195)", pageHover: "rgb(250 230 220)" };
for (const k of [0.25, 0.28, 0.3, 0.33]) {
  const ink = v(mixColors(p("rgb(219 36 36)"), p("rgb(28 25 23)"), k, { space: "oklab" }));
  console.log(k, Object.entries(grounds).map(([n, g]) => `${n} ${ratio(lum(ink), lum(p(g))).toFixed(2)}`).join("  "));
}
