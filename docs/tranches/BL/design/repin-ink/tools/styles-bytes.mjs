// styles-bytes.mjs <dist-a> <dist-b>: glass's `./styles` entry (dist/styles/index.css) with
// every relative @import inlined (a `layer()` import wrapped in its layer), read from two
// built dists: total bytes and gzip -9 for each, and the files whose size changed. The
// whole sheet is what keyframes' embed loads.
import { readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { gzipSync } from "node:zlib";
const inline = (dist) => {
    const files = new Map();
    const walk = (file) => {
        if (files.has(file)) return "";
        const src = readFileSync(file, "utf8");
        files.set(file, Buffer.byteLength(src));
        return src.replace(/@import\s+(?:url\()?["']([^"')]+)["']\)?([^;]*);/g, (m, p, tail) => {
            if (!p.startsWith(".")) return m;
            const layer = /^\s*layer\(([^)]+)\)\s*$/.exec(tail);
            if (tail.trim() && !layer) return m;
            const body = walk(resolve(dirname(file), p));
            return layer ? `@layer ${layer[1]} {${body}}` : body;
        });
    };
    const css = walk(join(dist, "styles/index.css"));
    return { bytes: Buffer.byteLength(css), gz: gzipSync(css, { level: 9 }).length, files: new Map([...files].map(([f, b]) => [relative(dist, f), b])) };
};
const [a, b] = process.argv.slice(2).map(inline);
const fmt = (n) => n.toLocaleString("en-US");
console.log(`files inlined: ${a.files.size} and ${b.files.size}`);
console.log(`a: ${fmt(a.bytes)} bytes, gzip -9 ${fmt(a.gz)}`);
console.log(`b: ${fmt(b.bytes)} bytes, gzip -9 ${fmt(b.gz)}`);
console.log(`growth: ${b.bytes - a.bytes >= 0 ? "+" : ""}${fmt(b.bytes - a.bytes)} bytes, gzip ${b.gz - a.gz >= 0 ? "+" : ""}${b.gz - a.gz}`);
for (const [f, n] of b.files) if (a.files.get(f) !== n) console.log(`  ${f}: ${fmt(a.files.get(f) ?? 0)} -> ${fmt(n)}`);
