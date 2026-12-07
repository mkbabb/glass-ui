// Copied for the 11.2.1 landing's third part from the Chip flood's round-3 critic; pages are this
// seat's scratch tree's builds (cw-dist-<tree>): base (63f2dc716), chiprow (the rings rows and the
// lane's row as cut) and head.
// r3/hfade3.mjs (round 2's tools/hfade.mjs, reading trees/t/w-dist-<tree>, where every mount is built) <engine> <out.json> [trees]: Home Assistant's capsule in a shadow root (mount `hfade`),
// selected and cleared by its data-state, per frame the flood's opacity and the capsule's fill, for
// each host (`as-is`, `paired`), motion on and Reduce Motion, light and dark, at 390. Reads
// trees/t/w-dist-<tree>, served by a route on a fake host. One
// browser; a fresh context per tree, scheme and mode; every page, context and the browser closed in
// finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack";
const [engine, outPath, treeArg = "rings,r2"] = process.argv.slice(2);
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2" };

async function read(page, host) {
    return page.evaluate(async (host) => {
        const el = document.querySelector(`[data-host="${host}"]`).shadowRoot.getElementById(host);
        const snap = (t0) => ({ t: Math.round(performance.now() - t0), o: parseFloat(getComputedStyle(el, "::after").opacity), bg: getComputedStyle(el).backgroundColor });
        const run = async (state) => {
            const t0 = performance.now();
            el.dataset.state = state;
            el.setAttribute("aria-pressed", String(state === "on"));
            const f = [];
            while (performance.now() - t0 < 800) { await new Promise((r) => requestAnimationFrame(r)); f.push(snap(t0)); }
            return f;
        };
        await new Promise((r) => setTimeout(r, 300));
        const on = await run("on");
        await new Promise((r) => setTimeout(r, 300));
        const off = await run("off");
        return { on, off };
    }, host);
}
const summ = (f, rising) => ({
    flood: new Set(f.map((x) => x.o).filter((o) => o > 0.001 && o < 0.999).map((o) => o.toFixed(3))).size,
    start: f.find((x) => (rising ? x.o > 0.001 : x.o < 0.999))?.t ?? null,
    end: f.find((x) => (rising ? x.o >= 0.999 : x.o <= 0.001))?.t ?? null,
    fills: new Set(f.map((x) => x.bg)).size,
});

const result = { engine, when: new Date().toISOString(), rows: [] };
const browser = await pw[engine].launch({ headless: true });
result.version = browser.version();
try {
    for (const tree of treeArg.split(",")) for (const scheme of ["light", "dark"]) for (const reduced of [false, true]) {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, colorScheme: scheme, reducedMotion: reduced ? "reduce" : "no-preference" });
        try {
            await ctx.route(`http://${tree}.test/**`, (rt) => {
                let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
                if (!p || p.endsWith("/")) p += "index.html";
                const f = join(TREE, `cw-dist-${tree}`, p);
                return existsSync(f) ? rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } }) : rt.fulfill({ status: 404, body: "" });
            });
            const page = await ctx.newPage();
            try {
                await page.goto(`http://${tree}.test/w/?c=hfade&scheme=${scheme}`);
                await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
                for (const host of ["as-is", "paired"]) {
                    const f = await read(page, host);
                    result.rows.push({ tree, scheme, reduced, host, on: summ(f.on, true), off: summ(f.off, false), frames: f });
                }
            } finally { await page.close(); }
        } finally { await ctx.close(); }
        console.log(`${engine} hfade ${tree} ${scheme} ${reduced ? "RM" : "on"} done`);
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(result, null, 1));
for (const r of result.rows) console.log(`${r.tree} ${r.scheme} ${r.reduced ? "RM" : "on"} ${r.host}: in ${r.on.flood} steps ${r.on.start}->${r.on.end} fills ${r.on.fills} | out ${r.off.flood} steps ${r.off.start}->${r.off.end} fills ${r.off.fills}`);
