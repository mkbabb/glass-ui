// ink.mjs: the least contrast of the chosen perimeter's ink over every tone, by the chroma bound, on both trees' worst plates.
// Tones: every OKLCH lightness, hue and chroma up to 0.5. Two readings of an ink outside sRGB: clipped to it, and as a wide screen shows it.
import { readFileSync } from "node:fs";
const D = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tile-1200/trees";
const dec = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4), enc = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055), cl = (v) => Math.min(1, Math.max(0, v));
const lin = (L, C, h) => { const x = C * Math.cos((h * Math.PI) / 180), y = C * Math.sin((h * Math.PI) / 180), l = (L + 0.3963377774 * x + 0.2158037573 * y) ** 3, m = (L - 0.1055613458 * x - 0.0638541728 * y) ** 3, s = (L - 0.0894841775 * x - 1.291485548 * y) ** 3; return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]; };
const Y = (r) => 0.2126 * r[0] + 0.7152 * r[1] + 0.0722 * r[2], cr = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const col = (v) => { const [a, b, c] = v.match(/-?[\d.]+/g).map(Number); if (v.startsWith("oklch")) return lin(a, b, c).map((x) => cl(enc(cl(x)))); const s = b / 100, l = c / 100, at = (n) => { const k = (n + a / 30) % 12; return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }; return [at(0), at(8), at(4)]; };
for (const t of ["t", "a"]) {
    const f = (n) => readFileSync(`${D}/${t}/src/styles/tokens/${n}.css`, "utf8").replace(/\/\*[\s\S]*?\*\//g, ""), g = (s, k) => new RegExp(`${k}:\\s*([^;]+);`).exec(s)?.[1].trim();
    const G = f("glass"), K = f("dark-arm"), C = f("color-radius"), num = (s) => Number(/[\d.]+/.exec(g(s, "--glass-bound"))[0]);
    const veil = g(K, "--glass-veil-ink") ?? "", inkD = /^(hsl|oklch)\([\d.]/.test(veil) ? veil : g(K, "--card"), aD = g(K, "--glass-bound") ? num(K) : num(G);
    const over = (c, a, b) => Y(c.map((v) => dec(v * a + b * (1 - a))));
    const plates = { dark: over(col(inkD), aD, 1), light: over(col(g(C, "--card")), num(G), 0) };
    for (const [mode, L0, side] of [["dark", 0.8, Math.max], ["dark", 0.82, Math.max], ["light", 0.42, Math.min]]) for (const max of [0.5, 0.2, 0.18, 0.16, 0.14, 0.12, 0.1]) {
        let sr = [99], wide = [99];
        for (let L = 0; L <= 1.0001; L += 0.02) { const l = side(L, L0); if (l !== L && Math.abs(L - L0) > 0.03) continue; for (let h = 0; h < 360; h += 1) for (let c = 0; c <= max + 1e-9; c += 0.01) { const r = lin(l, c, h), a = cr(Y(r.map(cl)), plates[mode]), b = cr(Math.max(0, Y(r)), plates[mode]); if (a < sr[0]) sr = [a, l, c, h]; if (b < wide[0]) wide = [b, l, c, h]; } }
        console.log(t, mode, L0, "chroma", max, "sRGB", sr.map((v) => +v.toFixed(3)).join(" "), "| wide", wide.map((v) => +v.toFixed(3)).join(" "));
    }
}
