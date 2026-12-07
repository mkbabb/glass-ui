// glows.mts: Home Assistant's five evening lamp colours as its tiles' tone (glowOf: the lamp's hue at
// L 0.84, chroma held between 0.105 and 0.17, mapped into sRGB).
import { convertColor, mapColorToGamut } from "@mkbabb/value.js/color";
import { parseCssColor } from "@mkbabb/value.js/css";
const v = (r: any) => { if (!r.ok) throw new Error(JSON.stringify(r.error)); return r.value; };
const p = (c: string) => { const r = parseCssColor(c); if (!r.ok) throw new Error(c); return r.value; };
for (const rgb of [[255, 176, 96], [255, 214, 130], [255, 140, 90], [120, 220, 190], [190, 150, 255]]) {
  const [, c, h] = v(convertColor(p(`rgb(${rgb.join(" ")})`), "oklch")).channels;
  const cc = Math.max(0.105, Math.min(c, 0.17));
  const m = v(convertColor(v(mapColorToGamut(p(`oklch(0.84 ${cc} ${h})`), "srgb")), "oklch")).channels;
  console.log(rgb.join(","), `oklch(${m[0].toFixed(3)} ${m[1].toFixed(3)} ${m[2].toFixed(1)})`);
}
