// Draws figure.svg: six moments of an open at 390 by 844, from the same sums as frames.mjs.
// No browser. Run: node design/figure.mjs > figure.svg
//
// Every shape is written at its final place, with no group, transform, clip or group opacity:
// what the travelling edge cuts is cut here, by sum, so any SVG reader draws the same picture.
const RESPONSE = 0.3;
const DAMPING = 0.88;
const omega = (2 * Math.PI) / RESPONSE;
const wd = omega * Math.sqrt(1 - DAMPING ** 2);
const p = (t) => Math.min(1, 1 - Math.exp(-DAMPING * omega * t) * (Math.cos(wd * t) + ((DAMPING * omega) / wd) * Math.sin(wd * t)));
const ahead = (q) => 1 - (1 - q) ** 3;
const smooth = (x) => {
    const c = Math.min(1, Math.max(0, x));
    return c * c * (3 - 2 * c);
};
const holds = (q) => smooth((q - 0.12) / (0.7 - 0.12));
const glyph = (q) => 1 - smooth(q / 0.56);

// The window, the dock and the panel, in CSS px (frames.mjs, "Phone, tall").
const WIN = { w: 390, h: 844 };
const INSET = 16;
const ORIGIN = 56;
const REST = { w: 358, h: 812 };
const CORNER = 28;
const S = 0.46;

// Dark, as the owner's pictures are: SURFACES.md, "The numbers".
const PAPER = "#FDF3EA";
const INK = "#2D1F16";
const GROUND = "#1F150D";
const GLASS = "#423224";
const IVORY = "#E9E4DA";
const AMBER = "#D9A866";

const n = (x) => Number(x.toFixed(2));
const moments = [
    { frame: 0, head: "At rest", lines: ["The dock: one seat, 56 by 56,", "glass at 78%, one even edge."] },
    { frame: 2, lines: ["{w} by {h}. The same glass;", "the glyph is still the button's."] },
    { frame: 4, lines: ["{w} by {h}. The inline edge is", "82% home; the glyph turns to", "a close where it stands."] },
    { frame: 6, lines: ["{w} by {h}. A row's first letter", "is clear: seven rows are whole."] },
    { frame: 10, lines: ["{w} by {h}. Only the foot", "travels; rows come in under it."] },
    { frame: 16, lines: ["{w} by {h}. Landed within half", "a pixel; the list scrolls inside."] },
];

const cell = 214;
const gap = 12;
const top = 104;
const phoneW = WIN.w * S;
const phoneH = WIN.h * S;
let body = "";

moments.forEach((m, i) => {
    const q = p(m.frame / 60);
    const w = ORIGIN + (REST.w - ORIGIN) * ahead(q);
    const h = ORIGIN + (REST.h - ORIGIN) * q;
    const x0 = 40 + i * (cell + gap) + (cell - phoneW) / 2;
    const X = (x) => n(x0 + x * S);
    const Y = (y) => n(top + y * S);
    const L = (d) => n(d * S);
    // The travelling box, in window px.
    const box = { l: INSET + REST.w - w, t: INSET, r: INSET + REST.w, b: INSET + h };
    const a = holds(q);
    const out = [];
    const line = (x1, y1, x2, y2, stroke, width, opacity) =>
        out.push(`<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="${stroke}" stroke-opacity="${n(opacity)}" stroke-width="${L(width)}" stroke-linecap="round"/>`);
    /** A level stroke, cut by the box's start and shown only once the foot is past it. */
    const word = (x1, y, x2, stroke, width, opacity) => {
        if (opacity <= 0.05 || y + 9 > box.b - 2) return;
        const from = Math.max(x1, box.l + width);
        if (from < x2) line(from, y, x2, y, stroke, width, opacity);
    };
    const ring = (cx, cy, r, opacity) => {
        if (opacity <= 0.05 || cx - r < box.l + 2 || cy + 9 > box.b - 2) return;
        out.push(`<circle cx="${X(cx)}" cy="${Y(cy)}" r="${L(r)}" fill="${GLASS}" fill-opacity="0" stroke="${IVORY}" stroke-opacity="${n(0.8 * opacity)}" stroke-width="${L(2.5)}"/>`);
    };
    /** A rounded box, cut square where the travelling edge crosses it. */
    const plate = (x, y, bw, bh, r, fill, fillOpacity, stroke, strokeOpacity, width) => {
        const [l, b] = [Math.max(x, box.l), Math.min(y + bh, box.b)];
        if (Math.max(fillOpacity, strokeOpacity) <= 0.05 || l >= x + bw - r || b <= y + r) return;
        const [cutL, cutB] = [l > x, b < y + bh];
        const [xr, yb] = [x + bw, b];
        const d = [
            cutL ? `M${X(l)} ${Y(y)}` : `M${X(x + r)} ${Y(y)}`,
            `L${X(xr - r)} ${Y(y)}`,
            `A${L(r)} ${L(r)} 0 0 1 ${X(xr)} ${Y(y + r)}`,
            cutB ? `L${X(xr)} ${Y(yb)}` : `L${X(xr)} ${Y(yb - r)} A${L(r)} ${L(r)} 0 0 1 ${X(xr - r)} ${Y(yb)}`,
            cutL || cutB ? `L${X(l)} ${Y(yb)}` : `L${X(x + r)} ${Y(yb)} A${L(r)} ${L(r)} 0 0 1 ${X(x)} ${Y(yb - r)}`,
            cutL ? "" : cutB ? `L${X(x)} ${Y(y + r)} A${L(r)} ${L(r)} 0 0 1 ${X(x + r)} ${Y(y)}` : `L${X(x)} ${Y(y + r)} A${L(r)} ${L(r)} 0 0 1 ${X(x + r)} ${Y(y)}`,
        ].join(" ");
        out.push(`<path d="${d}${cutL ? "" : " Z"}" fill="${fill}" fill-opacity="${n(fillOpacity)}" stroke="${stroke}" stroke-opacity="${n(strokeOpacity)}" stroke-width="${L(width)}"/>`);
    };

    // The window and, in flight, the panel's resting box.
    out.push(`<rect x="${X(0)}" y="${Y(0)}" width="${L(WIN.w)}" height="${L(WIN.h)}" rx="${L(34)}" fill="${GROUND}"/>`);
    if (m.frame > 0 && m.frame < 16)
        out.push(`<rect x="${X(INSET)}" y="${Y(INSET)}" width="${L(REST.w)}" height="${L(REST.h)}" rx="${L(CORNER)}" fill="${GROUND}" fill-opacity="0" stroke="${AMBER}" stroke-opacity="0.75" stroke-width="${L(2.5)}" stroke-dasharray="${L(9)} ${L(9)}"/>`);
    // The one piece of glass.
    const strength = 0.78 + 0.1 * smooth(q / 0.67);
    out.push(`<rect x="${X(box.l)}" y="${Y(box.t)}" width="${L(w)}" height="${L(h)}" rx="${L(CORNER)}" fill="${GLASS}" fill-opacity="${n(strength)}" stroke="${IVORY}" stroke-opacity="0.42" stroke-width="${L(2.5)}"/>`);

    // What the panel holds, at its resting place.
    const left = INSET + 8;
    const right = INSET + REST.w - 8;
    word(left + 12, INSET + 28, left + 76, IVORY, 6, a);
    if (INSET + 104 <= box.b - 2) plate(left, INSET + 56, right - left, 48, 24, GLASS, 0, IVORY, 0.55 * a, 2.5);
    ring(left + 24, INSET + 80, 7, a);
    const block = INSET + 112;
    word(left + 12, block + 10, left + 62, IVORY, 5, 0.8 * a);
    const tile = (right - left - 16) / 3;
    [["#FFFFFF", "#1A1A1A"], [PAPER, INK], [GROUND, IVORY]].forEach(([fill, ink], k) => {
        const x = left + k * (tile + 8);
        plate(x, block + 28, tile, 60, 12, fill, a, IVORY, 0.35 * a, 2);
        word(x + 14, block + 52, x + 44, ink, 7, a);
        word(x + 14, block + 70, x + 30, AMBER, 5, a);
        word(x + tile / 2 - 18, block + 102, x + tile / 2 + 18, IVORY, k === 2 ? 6 : 4, (k === 2 ? 1 : 0.8) * a);
    });
    const listFoot = INSET + REST.h - 8;
    for (let k = 0; k < 20; k++) {
        const y = block + 124 + k * 44 + 22;
        if (y + 8 > listFoot) break;
        ring(left + 22, y, 7, a);
        word(left + 44, y, left + 44 + 70 + ((k * 37) % 90), IVORY, 5, 0.8 * a);
    }
    // The glyph on the button's centre: three bars turn out as the close turns in.
    const [cx, cy] = [INSET + REST.w - 28, INSET + 28];
    const g = glyph(q);
    const spin = (deg, x1, y1, x2, y2, opacity) => {
        if (opacity <= 0.05) return;
        const [c, s] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
        line(cx + x1 * c - y1 * s, cy + x1 * s + y1 * c, cx + x2 * c - y2 * s, cy + x2 * s + y2 * c, IVORY, 3.5, opacity);
    };
    const turn = 90 * (1 - g);
    for (const d of [-7, 0, 7]) spin(turn, -10, d, 10, d, g);
    spin(turn - 90, -8, -8, 8, 8, a);
    spin(turn - 90, -8, 8, 8, -8, a);
    body += out.join("");

    const tx = n(40 + i * (cell + gap) + (cell - phoneW) / 2);
    const ty = top + phoneH + 34;
    const head = m.head ?? `${Math.round((m.frame * 1000) / 60)} ms, frame ${m.frame}`;
    body += `<text x="${tx}" y="${n(ty)}" font-size="16" font-weight="600" fill="${INK}">${head}</text>`;
    m.lines.forEach((text, k) => {
        const said = text.replace("{w}", Math.round(w)).replace("{h}", Math.round(h));
        body += `<text x="${tx}" y="${n(ty + 24 + k * 20)}" font-size="14" fill="${INK}" fill-opacity="0.78">${said}</text>`;
    });
});

const width = 40 * 2 + moments.length * cell + (moments.length - 1) * gap;
const height = top + phoneH + 34 + 24 + 3 * 20 + 52;
console.log(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${n(height)}" width="${width}" height="${n(height)}" font-family="'Avenir Next', 'Segoe UI', system-ui, sans-serif">` +
        `<title>A dock that grows into its panel: six moments</title>` +
        `<rect width="${width}" height="${n(height)}" fill="${PAPER}"/>` +
        `<text x="40" y="48" font-size="24" font-weight="600" fill="${INK}">A dock that grows into its panel</text>` +
        `<text x="40" y="76" font-size="15" fill="${INK}" fill-opacity="0.78">Six moments of one open at 390 by 844, on the dock's spring, a 60th of a second to a frame. The sums are design/frames.mjs; no browser drew this.</text>` +
        body +
        `<text x="40" y="${n(height - 26)}" font-size="14" fill="${INK}" fill-opacity="0.78">Dashed: the panel's resting box. It is laid out there once, at its final size; only the cut travels, and no word is scaled. The close stands on the button's own centre.</text>` +
        `</svg>`,
);
