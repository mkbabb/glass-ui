// Draws the stand-in to a PNG with no browser: the engine is read out of mock.html.
//   node tools/stills.mjs stills <out.png>   the four bodies (columns) at 9, 14, 22 and 31 s (rows)
//   node tools/stills.mjs split <out.png>    a split forced at 20 s, nine moments of its beat:
//                                            color's values on 11.2.0's engine above, the design below
// Each tile is the wrapper's box (0.5 each way), 200 px, flat paint.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";
const here = dirname(fileURLToPath(import.meta.url));
new Function(readFileSync(join(here, "..", "mock.html"), "utf8").match(/<script id="engine">([\s\S]*?)<\/script>/)[1])();
const { createBlob, fieldAt } = globalThis.BlobSim;
function png(w, h, rgb) {
    const raw = Buffer.alloc((w * 3 + 1) * h);
    for (let y = 0; y < h; y++) { raw[y * (w * 3 + 1)] = 0; rgb.copy(raw, y * (w * 3 + 1) + 1, y * w * 3, (y + 1) * w * 3); }
    const crcT = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crcT[n] = c >>> 0; }
    const crc = (b) => { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
    const chunk = (t, d) => { const len = Buffer.alloc(4); len.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
    const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]);
}
const P = 200, GAP = 12;
function tile(buf, W, ox, oy, blob, ink) {
    const bodyR = blob.bodyRadius(), bands = blob.bands(), src = blob.sources.filter((q) => q.opacity > 0.02);
    const cell = 1.0 / P;   // the wrapper box only: -0.5..0.5
    for (let j = 0; j < P; j++) for (let i = 0; i < P; i++) {
        const x = -0.5 + (i + 0.5) * cell, y = -0.5 + (j + 0.5) * cell;
        const d = fieldAt(x, y, bodyR, src, bands);
        const slope = Math.abs(d) < cell * 1.5 ? Math.hypot(fieldAt(x + cell, y, bodyR, src, bands) - d, fieldAt(x, y + cell, bodyR, src, bands) - d) || cell : cell;
        const a = Math.max(0, Math.min(1, 0.5 - d / slope));
        const o = ((oy + j) * W + ox + i) * 3;
        const bg = (i === 0 || j === 0 || i === P - 1 || j === P - 1) ? 225 : 250;
        for (let c = 0; c < 3; c++) buf[o + c] = Math.round(bg * (1 - a) + ink[c] * a);
    }
}
const mode = process.argv[2] || "stills";
if (mode === "stills") {
    const names = ["defaults", "preset", "color", "design"], times = [9, 14, 22, 31];
    const W = names.length * (P + GAP) + GAP, H = times.length * (P + GAP) + GAP, buf = Buffer.alloc(W * H * 3, 250);
    names.forEach((n, c) => { const b = createBlob(n, 0x51f15e); let t = 0; times.forEach((T, r) => { while (t < T) { b.step(1000 / 60); t += 1 / 60; } tile(buf, W, GAP + c * (P + GAP), GAP + r * (P + GAP), b, [60, 150, 90]); }); });
    writeFileSync(process.argv[3], png(W, H, buf));
} else {
    // a forced split at 20 s, sampled through the beat, color above design
    const fr = [0.0, 0.15, 0.3, 0.38, 0.44, 0.5, 0.6, 0.8, 1.02];
    const W = fr.length * (P + GAP) + GAP, H = 2 * (P + GAP) + GAP, buf = Buffer.alloc(W * H * 3, 250);
    ["color", "design"].forEach((n, r) => {
        const b = createBlob(n, 0x51f15e); let t = 0;
        while (t < 20) { b.step(1000 / 60); t += 1 / 60; }
        b.forceSplit = true; let started = null, k = 0;
        for (let f = 0; f < 60 * 12 && k < fr.length; f++) {
            b.step(1000 / 60); t += 1 / 60;
            if (started === null && b.fissioner >= 0) started = t;
            if (started !== null && t - started >= fr[k] * 5.2) { tile(buf, W, GAP + k * (P + GAP), GAP + r * (P + GAP), b, [60, 150, 90]); k++; }
        }
    });
    writeFileSync(process.argv[3], png(W, H, buf));
}
