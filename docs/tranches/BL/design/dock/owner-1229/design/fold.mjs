// node design/fold.mjs : the fold's own arithmetic, from the colours design/tone.log prints. No browser.
//   1. how far a hover or a press can move the uncoloured mark away from its word (the ink toward black in light,
//      toward white in dark), and what the word then reads;
//   2. whether any fill can tell a passing hover at 3:1 against the glass and still hold its word at 4.5:1;
//   3. what two pieces of glass draw where they overlap, when each carries its own fill (the frosted arm).
const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const Y = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const cr = (a, b) => { const [x, y] = [Y(a), Y(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
const f = (n) => n.toFixed(2);
const schemes = {
    light: { ink: [28, 25, 23], card: [254, 247, 241], glass: [253, 244, 237], alpha: 0.892, away: [0, 0, 0] },
    dark: { ink: [233, 230, 226], card: [53, 42, 34], glass: [66, 53, 45], alpha: 0.872, away: [255, 255, 255] },
};
for (const [name, s] of Object.entries(schemes)) {
    console.log(`== ${name}`);
    // 1. The mark is the ink and its word the card's colour.
    for (const t of [0.5, 1]) {
        const m = mix(s.ink, s.away, t);
        console.log(`  the mark mixed ${t * 100} % toward ${name === "light" ? "black" : "white"}: ${f(cr(m, s.ink))} from the mark at rest; its word reads ${f(cr(m, s.card))} (at rest ${f(cr(s.ink, s.card))})`);
    }
    // 2. A hover fill F with F against the glass >= 3 and the ink on F >= 4.5 needs the ink against the glass >= 13.5.
    const span = cr(s.ink, s.glass);
    console.log(`  the ink against the glass ${f(span)}; a fill 3 from the glass with its word 4.5 from the fill needs ${f(3 * 4.5)}: ${span >= 13.5 ? "there is room" : "there is no such fill"}`);
    // The same fill, toward the ink, with either word on it.
    const [g, i, c] = [Y(s.glass) + 0.05, Y(s.ink) + 0.05, Y(s.card) + 0.05];
    const fill = name === "light" ? g / 3 : g * 3;
    const on = (w) => f(Math.max(fill, w) / Math.min(fill, w));
    console.log(`  on a fill 3 from the glass, toward the ink: the ink reads ${on(i)}, the card's colour ${on(c)}`);
    // 3. One piece: card at alpha over the page. Two pieces overlapping: card at 1 - (1 - alpha)^2.
    const page = s.glass.map((g, i) => (g - s.alpha * s.card[i]) / (1 - s.alpha));
    const a2 = 1 - (1 - s.alpha) ** 2;
    const twice = s.card.map((c, i) => c * a2 + page[i] * (1 - a2));
    console.log(`  the warm page behind, from the glass and its strength: ${page.map(Math.round)}; one piece ${s.glass}; two pieces overlapping ${twice.map(Math.round)}: ${f(cr(twice, s.glass))} between them`);
}
