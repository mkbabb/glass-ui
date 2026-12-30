// node tone.mjs: the arithmetic behind DESIGN.md's mark and a seat's colour. No browser.
// It reads only the figures written here, each with its source, and prints every contrast the
// design claims. Colour maths: OKLCH to sRGB (Ottosson's matrices), a channel clip where a colour
// leaves sRGB (what Chromium and Safari paint), WCAG 2.x relative luminance and contrast, and
// alpha compositing in gamma-encoded sRGB, which is how a browser lays a translucent fill over
// what is behind it.
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const enc = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
const Y = ([r, g, b]) => 0.2126 * lin(r / 255) + 0.7152 * lin(g / 255) + 0.0722 * lin(b / 255);
const cr = (a, b) => { const [hi, lo] = Y(a) > Y(b) ? [Y(a), Y(b)] : [Y(b), Y(a)]; return (hi + 0.05) / (lo + 0.05); };
const over = (top, alpha, under) => top.map((c, i) => c * alpha + under[i] * (1 - alpha));
function oklch(L, C, h) {
    const a = C * Math.cos((h * Math.PI) / 180), b = C * Math.sin((h * Math.PI) / 180);
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    const rgb = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
    return rgb.map((c) => Math.round(255 * enc(Math.min(1, Math.max(0, c)))));
}
const hsl = (h, s, l) => { s /= 100; l /= 100; const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l); return [0, 8, 4].map((n) => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))))); };
const f = (n) => n.toFixed(2);

// The theme, release/12.0.0 at 5d01bf65a: src/styles/tokens/color-radius.css:59 and :80, dark-arm.css:86 and :99.
const ink = { light: hsl(24, 10, 10), dark: hsl(30, 14, 90) };
const card = { light: hsl(30, 85, 97), dark: hsl(26, 22, 17) };
// The dock's glass in 12.0.0: the card at the material floor. docs/tranches/BM/study/DESIGN.md 6.1 gives
// 0.897 in light and 0.872 in dark; owner-1229/v12.json reads 0.892 in light on 5d01bf65a.
const alpha = { light: 0.892, dark: 0.872 };
// Grounds. The warm figure page is sampled from owner-1229/today-light-rest.png and today-dark-rest.png
// at (8, 8). The last ground of each scheme is the flat extreme a plate can stand on, and is no witness.
const grounds = { light: { "warm page": [244, 215, 204], white: [255, 255, 255], "black (extreme)": [0, 0, 0] }, dark: { "warm page": [155, 126, 117], "near-black": [12, 10, 9], "white (extreme)": [255, 255, 255] } };
// The palette's section colours, both arms: src/styles/tokens/color-radius.css:341-350, dark-arm.css:155-164.
const section = { light: [[0.552, 0.192, 359.8], [0.502, 0.165, 305.9], [0.484, 0.163, 265.5], [0.542, 0.089, 222.8], [0.521, 0.088, 171.1], [0.53, 0.124, 69.6], [0.549, 0.201, 30.4], [0.532, 0.18, 317.5], [0.52, 0.176, 8.4], [0.492, 0.038, 239.6]],
    dark: [[0.721, 0.145, 354.0], [0.733, 0.113, 308.2], [0.718, 0.107, 268.4], [0.767, 0.091, 219.9], [0.776, 0.105, 172.6], [0.813, 0.109, 78.2], [0.693, 0.151, 28.1], [0.739, 0.134, 318.1], [0.709, 0.142, 2.3], [0.763, 0.032, 239.0]] };

// The design's figures.
const ON_L = { light: 0.47, dark: 0.76 }; // the lightness glass gives a seat's colour
const C_CAP = 0.2; // the most chroma glass lets through
const HOVER = { light: 0.065, dark: 0.05 }, PRESS = 0.1; // the plate's two strengths, of the ink

const floor = { state: 99, word: 99, ring: 99 };
for (const scheme of ["light", "dark"]) {
    console.log(`\n== ${scheme}: ink ${ink[scheme]}, card ${card[scheme]}`);
    const plates = Object.entries(grounds[scheme]).map(([k, g]) => [k, over(card[scheme], alpha[scheme], g).map(Math.round)]);
    const witness = plates.slice(0, 2);
    for (const [k, p] of plates) console.log(`  glass over ${k}: ${p}; the ink on it ${f(cr(ink[scheme], p))}; a hovered seat against it ${f(cr(over(ink[scheme], HOVER[scheme], p), p))}; a pressed seat ${f(cr(over(ink[scheme], PRESS, p), p))}`);
    const rows = [["no colour: the ink", ink[scheme]]];
    for (const arm of ["light", "dark"]) for (const [i, [, C, h]] of section[arm].entries()) rows.push([`section ${i} (${arm} arm) at L ${ON_L[scheme]}`, oklch(ON_L[scheme], Math.min(C, C_CAP), h)]);
    for (const [name, fill] of rows) {
        const st = plates.map(([, p]) => cr(fill, p));
        floor.state = Math.min(floor.state, st[0], st[1]); floor.word = Math.min(floor.word, cr(card[scheme], fill));
        console.log(`  ${name.padEnd(34)} ${String(fill).padEnd(12)} word ${f(cr(card[scheme], fill))}; against the glass: ${plates.map(([k], i) => `${k} ${f(st[i])}`).join(", ")}`);
    }
    // Every hue at every chroma up to the cap, clipped where it leaves sRGB.
    let w = 99, s = 99, sx = 99, wHover = 99, wPress = 99;
    for (let C = 0; C <= C_CAP + 1e-9; C += 0.01) for (let h = 0; h < 360; h++) { const c = oklch(ON_L[scheme], C, h);
        w = Math.min(w, cr(card[scheme], c)); s = Math.min(s, ...witness.map(([, p]) => cr(c, p))); sx = Math.min(sx, cr(c, plates[2][1]));
        wHover = Math.min(wHover, cr(card[scheme], over(card[scheme], HOVER[scheme], c))); wPress = Math.min(wPress, cr(card[scheme], over(card[scheme], PRESS, c))); }
    floor.state = Math.min(floor.state, s); floor.word = Math.min(floor.word, w);
    console.log(`  every hue, every chroma to ${C_CAP}: lowest word ${f(w)}; lowest against the glass on the witnesses' grounds ${f(s)}, on the extreme ground ${f(sx)}`);
    console.log(`  a veil of the card over a coloured mark would lower its word to ${f(wHover)} (hover strength) and ${f(wPress)} (press strength); a veil of the ink over the uncoloured mark is the ink on the ink, 1.00`);
    // The focus ring: the ink, on the glass.
    const ring = witness.map(([, p]) => cr(ink[scheme], p)); floor.ring = Math.min(floor.ring, ...ring);
    console.log(`  the focus ring (the ink) against the glass: ${witness.map(([k], i) => `${k} ${f(ring[i])}`).join(", ")}, extreme ${f(cr(ink[scheme], plates[2][1]))}`);
    // Past the cap, for the record: what an uncapped colour could do.
    let wu = 99; for (let C = 0; C <= 0.4001; C += 0.01) for (let h = 0; h < 360; h++) wu = Math.min(wu, cr(card[scheme], oklch(ON_L[scheme], C, h)));
    console.log(`  without the cap (chroma to 0.4) the lowest word would be ${f(wu)}`);
}
console.log(`\nthe design's floors on the witnesses' grounds: state ${f(floor.state)} (needs 3), word ${f(floor.word)} (needs 4.5), focus ring ${f(floor.ring)} (needs 3)`);

// Why the mark's contrast waits for 12.0.0's glass: the plates the study sampled on the warm figure page
// (owner-1229/{today,dock}-{light,dark}-rest.png at the plate's left end).
console.log("\nthe glass of the builds read on 2026-12-29, on the warm figure page:");
for (const [name, scheme, p] of [["v11.4.1 light", "light", [235, 204, 192]], ["v11.4.1 dark", "dark", [165, 129, 119]], ["the redesign light", "light", [220, 191, 178]], ["the redesign dark", "dark", [124, 96, 86]]])
    console.log(`  ${name.padEnd(20)} ${String(p).padEnd(12)} the ink against it ${f(cr(ink[scheme], p))}; a coloured mark at L ${ON_L[scheme]} against it, lowest of the palette ${f(Math.min(...["light", "dark"].flatMap((arm) => section[arm].map(([, C, h]) => cr(oklch(ON_L[scheme], Math.min(C, C_CAP), h), p)))))}`);
