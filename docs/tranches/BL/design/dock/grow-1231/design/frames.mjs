// The sums behind DESIGN.md. No browser: every figure printed here is arithmetic.
// Run: node design/frames.mjs > design/frames.log
//
// The spring is the dock's (src/composables/motion/spring/springPresets.ts:85-87 at 4da7093f5):
// response 0.30 s, damping 0.88. A frame is a 60th of a second.

const RESPONSE = 0.3;
const DAMPING = 0.88;
const omega = (2 * Math.PI) / RESPONSE;
const wd = omega * Math.sqrt(1 - DAMPING ** 2);

/** How far a length has gone at t seconds, 0 at the start and 1 at rest, never past rest. */
const raw = (t) => 1 - Math.exp(-DAMPING * omega * t) * (Math.cos(wd * t) + ((DAMPING * omega) / wd) * Math.sin(wd * t));
const p = (t) => Math.min(1, raw(t));
/** The inline edge runs ahead: what is left of its way is the cube of what is left of the block's. */
const ahead = (q) => 1 - (1 - q) ** 3;
const smooth = (x) => {
    const c = Math.min(1, Math.max(0, x));
    return c * c * (3 - 2 * c);
};
/** What the panel holds comes up between 0.12 and 0.70 of the way; the button's own glyph is gone by 0.56. */
const holds = (q) => smooth((q - 0.12) / (0.7 - 0.12));
const glyph = (q) => 1 - smooth(q / 0.56);
const f1 = (n) => n.toFixed(1);
const f3 = (n) => n.toFixed(3);

console.log("# 1. The spring, a frame at a time");
let peak = 0;
for (let i = 0; i < 400; i++) peak = Math.max(peak, raw(i / 1000));
console.log(`passes its rest by ${((peak - 1) * 100).toFixed(2)} % if not held; it is held`);
let worstBlock = 0;
let worstInline = 0;
for (let i = 1; i <= 20; i++) {
    worstBlock = Math.max(worstBlock, p(i / 60) - p((i - 1) / 60));
    worstInline = Math.max(worstInline, ahead(p(i / 60)) - ahead(p((i - 1) / 60)));
}
console.log(`largest step in one frame: block ${f3(worstBlock)} of its way, inline ${f3(worstInline)}`);
const framesTo = (test) => {
    for (let i = 0; i <= 40; i++) if (test(p(i / 60))) return i;
    return -1;
};
console.log(`inline edge 99 % home at frame ${framesTo((q) => ahead(q) >= 0.99)}; block edge within 0.5 px of 756 at frame ${framesTo((q) => (1 - q) * 756 <= 0.5)}`);

function run(name, win, origin, rest, layout) {
    console.log(`\n# 2${name}: window ${win.w} by ${win.h}`);
    const dW = rest.w - origin.w;
    const dH = rest.h - origin.h;
    console.log(`origin ${origin.w} by ${origin.h}, corner ${Math.min(origin.w, origin.h) / 2}; rest ${rest.w} by ${rest.h}; legs ${dW} and ${dH} px`);
    console.log("frame   ms     p   inline  width  height  cut-x  cut-y  holds  glyph");
    for (const i of [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 14, 16]) {
        const q = p(i / 60);
        const w = origin.w + dW * ahead(q);
        const h = origin.h + dH * q;
        console.log(
            [String(i).padStart(5), f1((i * 1000) / 60).padStart(6), f3(q), f3(ahead(q)).padStart(7), f1(w).padStart(6), f1(h).padStart(7), f1(rest.w - w).padStart(6), f1(rest.h - h).padStart(6), holds(q).toFixed(2).padStart(6), glyph(q).toFixed(2).padStart(6)].join(" "),
        );
    }
    const land = framesTo((q) => Math.max(dW * (1 - ahead(q)), dH * (1 - q)) <= 0.5);
    console.log(`lands within 0.5 px at frame ${land}, ${f1((land * 1000) / 60)} ms`);
    if (!layout) return;
    // When a row has room: the block edge is past its foot and the inline edge past its first letter.
    const wide = framesTo((q) => origin.w + dW * ahead(q) >= rest.w - layout.inkStart);
    console.log(`a row's first letter, ${layout.inkStart} px in, is clear from frame ${wide} (${f1((wide * 1000) / 60)} ms)`);
    const foot = (y) => framesTo((q) => origin.h + dH * q >= y);
    console.log(`search field whole at frame ${Math.max(wide, foot(layout.head + layout.search))}`);
    const listTop = layout.head + layout.search + layout.gap;
    const room = rest.h - listTop - layout.pad;
    const shown = (room - layout.theme) / layout.row;
    console.log(`list ${room} px tall; theme block ${layout.theme}; rows shown under it ${shown.toFixed(2)} of ${layout.rows}; all of them need ${layout.theme + layout.rows * layout.row} px, so it scrolls`);
    const arrivals = [];
    for (let k = 1; k <= Math.floor(shown); k++) arrivals.push(Math.max(wide, foot(listTop + layout.theme + k * layout.row)));
    console.log(`row k whole at frame: ${arrivals.join(" ")}`);
    for (const key of layout.keys) {
        const plate = win.h - key - 8 - layout.inset;
        const list = plate - listTop - layout.pad;
        console.log(
            `keyboard ${key} px: panel ${plate} tall, list ${list}; rows shown ${((list - layout.theme) / layout.row).toFixed(2)} with the theme block in view, ${(list / layout.row).toFixed(2)} with it scrolled off; search field from ${layout.inset + layout.head} to ${layout.inset + layout.head + layout.search - 8} px, keyboard top at ${win.h - key}`,
        );
    }
}

// The long panel. Inset 16 from the window; pad 8; a head band the dock's own height (8 + 40 + 8);
// a 48 px field and 8 under it; a theme block (20 label, 8, 60 page, 4, 20 name, 12); 20 rows of 44.
const phone = { inset: 16, pad: 8, head: 56, search: 56, gap: 0, theme: 124, row: 44, rows: 20, inkStart: 20, keys: [] };
run("a. Phone, tall", { w: 390, h: 844 }, { w: 56, h: 56 }, { w: 358, h: 812 }, { ...phone, keys: [336] });
run("b. Phone, short", { w: 390, h: 667 }, { w: 56, h: 56 }, { w: 358, h: 635 }, { ...phone, keys: [260] });
run("c. Desk", { w: 1440, h: 900 }, { w: 56, h: 56 }, { w: 320, h: 480 });

let fade = [0, 0];
for (let i = 1; i <= 20; i++) {
    fade[0] = Math.max(fade[0], holds(p(i / 60)) - holds(p((i - 1) / 60)));
    fade[1] = Math.max(fade[1], glyph(p((i - 1) / 60)) - glyph(p(i / 60)));
}
console.log(`\n# 3. The fades and a turn\nlargest step in one frame: what the panel holds ${f3(fade[0])}, the button's glyph ${f3(fade[1])}`);
// A turn at 100 ms: the same spring, aimed back, from where the foot is and at its speed.
{
    const t0 = 0.1;
    const y0 = raw(t0);
    const v0 = ((omega * omega) / wd) * Math.exp(-DAMPING * omega * t0) * Math.sin(wd * t0);
    const back = (t) => Math.exp(-DAMPING * omega * t) * (y0 * Math.cos(wd * t) + ((v0 + DAMPING * omega * y0) / wd) * Math.sin(wd * t));
    let top = [y0, 0];
    let home = 0;
    for (let i = 0; i <= 600; i++) {
        const y = back(i / 1000);
        if (y > top[0]) top = [y, i];
        if (!home && i > top[1] && y <= y0) home = i;
    }
    let rest = 0;
    for (let i = 0; i <= 600 && !rest; i++) if (Math.abs(back(i / 1000)) * 756 <= 0.5) rest = i;
    console.log(`turned at 100 ms: at ${f3(y0)} of the way, moving ${f3(v0 / 60)} a frame; one frame later ${f3(back(1 / 60))}; furthest ${f3(top[0])} at ${top[1]} ms (${f1((top[0] - y0) * 756)} px more on the 756 px leg); back through the turning place at ${home} ms; at the button within 0.5 px ${rest} ms after the turn`);
}

console.log("\n# 4. The glass, the corner, the brick");
// One blur and the dock's own fill, and over it a wash of the same colour that comes up with the rows.
for (const [scheme, dock, menu] of [["light", 0.8, 0.9], ["dark", 0.78, 0.88]]) {
    const wash = 1 - (1 - menu) / (1 - dock);
    console.log(`${scheme}: the dock's ${dock} under a wash of the same colour at ${wash.toFixed(3)} is ${(1 - (1 - dock) * (1 - wash)).toFixed(2)}, the menu's ${menu}`);
}
console.log(`corners that differ: a 20 px end met by a 28 px corner steps ${((28 - 20) * (Math.SQRT2 - 1)).toFixed(1)} px at the arc; 2 px apart, ${(2 * (Math.SQRT2 - 1)).toFixed(1)} px`);
console.log(`both edges on one number, with no lead: a row's first letter is clear from frame ${framesTo((q) => 56 + 302 * q >= 338)}`);
console.log(`corner: a 40 px seat has a 20 px end; 8 px of pad round it gives ${20 + 8} px, the 56 px dock's own end`);
const mix = (top, under, a) => top.map((c, i) => Math.round(c * a + under[i] * (1 - a)));
console.log(`the brick's red (204, 0, 0) under light menu glass (255, 251, 246) at 0.90: ${mix([255, 251, 246], [204, 0, 0], 0.9).join(", ")}`);
const lightness = (hex) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return y > 0.008856 ? 116 * Math.cbrt(y) - 16 : 903.3 * y;
};
console.log(`grounds, L*: White #FFFFFF ${lightness("#FFFFFF").toFixed(1)}, Paper #FDF3EA ${lightness("#FDF3EA").toFixed(1)}, Dark #1F150D ${lightness("#1F150D").toFixed(1)}; a theme's page of ${(342 / 3 - 16 / 3).toFixed(0)} by 60 shows ${Math.round((342 - 16) / 3) * 60} square px of its ground`);
console.log(`the brick in a dock: 48 px high with 11 px clear above and below needs ${48 + 22} px; a one-row dock is 56 and a capsule ends at 64`);
console.log(`the panel's own layer at rest on a phone at 3 px a point: ${((358 * 3 * 812 * 3 * 4) / 2 ** 20).toFixed(1)} MB; the blur covers ${((358 * 812 * 9) / 1e6).toFixed(2)} million pixels, ${((56 * 56 * 9) / 1e6).toFixed(3)} at the button`);
