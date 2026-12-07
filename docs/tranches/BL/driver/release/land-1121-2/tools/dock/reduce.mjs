// [landing copy] Pages: trees/stack/ref-<tree>/<page>-dist in the 11.2.1 landing's scratch tree.
// reduce.mjs (critic round 4) <chromium|webkit> <out.json> <cell,...> [light|dark]: under Reduce Motion, every
// frame of a capsule cell's fold (an outside press) and open (hover on the summary), on
// the base's page (trees/c1/cpage2-dist-stack3) and the cure's (trees/c1/cpage-dist). Each frame lists every
// `.dock-plate` in the dock, real or a fade copy, with an id kept per element, its painted
// opacity (its own times each ancestor's), visibility and painted leading and trailing
// corners. The step is the largest change of a corner between two frames of one element
// where it paints in both (opacity over 0.02, visible). `end:` scrolls the run to its end
// first. One browser per run; a context per cell and tree; each closed in a finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only, schemeArg] = process.argv.slice(2);
const scheme = schemeArg ?? "light";
const STACK = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack";
const DISTS = Object.fromEntries((process.env.TREES ?? "base,head").split(",").map((t) => [t, join(STACK, `ref-${t}`, "dpage-dist")]));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const SAMPLE = () => {
    const dock = document.querySelector(".glass-dock");
    const vertical = dock.classList.contains("vertical");
    window.__ids ??= new WeakMap();
    window.__n ??= 0;
    const px = (s) => parseFloat(s);
    const two = (s) => { const p = s.split(" "); return [px(p[0]), px(p.at(-1))]; };
    const read = (el) => {
        if (!window.__ids.has(el)) window.__ids.set(el, ++window.__n);
        const cs = getComputedStyle(el);
        const c = { ss: two(cs.borderStartStartRadius), se: two(cs.borderStartEndRadius), es: two(cs.borderEndStartRadius), ee: two(cs.borderEndEndRadius) };
        const ow = el.offsetWidth || 1, oh = el.offsetHeight || 1;
        const f = Math.min(1, ow / (c.ss[0] + c.se[0] || 1), ow / (c.es[0] + c.ee[0] || 1), oh / (c.ss[1] + c.es[1] || 1), oh / (c.se[1] + c.ee[1] || 1));
        const r = el.getBoundingClientRect();
        const p = (k) => +Math.min(c[k][0] * f * (r.width / ow), c[k][1] * f * (r.height / oh)).toFixed(2);
        let o = 1;
        for (let a = el; a; a = a.parentElement) {
            const s = getComputedStyle(a);
            o *= +s.opacity;
            const m = /opacity\(([^)]+)\)/.exec(s.filter);
            if (m) o *= m[1].endsWith("%") ? parseFloat(m[1]) / 100 : parseFloat(m[1]);
        }
        const cap = el.classList.contains("dock-capsule-plate");
        return {
            id: window.__ids.get(el),
            kind: `${el.hasAttribute("data-copy") ? `copy:${el.getAttribute("data-copy")}` : "real"}${cap ? "-cap" : ""}`,
            eff: +o.toFixed(3),
            vis: cs.visibility === "visible",
            lead: cap ? null : p("ss"),
            trail: cap ? (vertical ? p("es") : p("se")) : null,
        };
    };
    const els = [...dock.querySelectorAll(":scope > .dock-plate, :scope > .dock-controls > .dock-capsule-plate, :scope > [data-copy], :scope > .dock-controls > [data-copy]")]
        .filter((el) => el.classList.contains("dock-plate") || el.classList.contains("dock-capsule-plate"));
    return {
        posture: dock.hasAttribute("data-morphing") ? "m" : dock.classList.contains("expanded") ? "e" : "c",
        els: [...new Set(els)].map(read),
    };
};

function stepsOf(frames) {
    const res = {};
    for (const key of ["lead", "trail"]) {
        let step = 0, at = null;
        for (let i = 1; i < frames.length; i++) {
            for (const b of frames[i].els) {
                const a = frames[i - 1].els.find((e) => e.id === b.id);
                if (!a || a[key] == null || b[key] == null) continue;
                if (!(a.vis && b.vis && a.eff > 0.02 && b.eff > 0.02)) continue;
                const d = Math.abs(b[key] - a[key]);
                if (d > step) { step = d; at = `${b.kind}#${b.id} ${a[key]}->${b[key]} eff ${a.eff}/${b.eff} f${i}`; }
            }
        }
        res[key] = { step: +step.toFixed(2), at };
    }
    return res;
}

async function cell(browser, dist, name) {
    const end = name.startsWith("end:");
    const id = end ? name.slice(4) : name;
    const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 }, colorScheme: scheme, reducedMotion: "reduce" });
    try {
        await ctx.route("http://page.local/**", (route) => {
            const p = new URL(route.request().url()).pathname.replace(/^\/page\//, "") || "index.html";
            const f = join(dist, p);
            return existsSync(f)
                ? route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) })
                : route.fulfill({ status: 404, body: "" });
        });
        const page = await ctx.newPage();
        await page.goto(`http://page.local/page/?cell=${id}&scheme=${scheme}`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        await sleep(700);
        if (end) {
            await page.evaluate(() => {
                const d = document.querySelector(".glass-dock");
                const run = d.querySelector(".dock-run.is-active");
                if (d.classList.contains("vertical")) run.scrollTop = 1e6; else run.scrollLeft = 1e6;
            });
            await sleep(300);
        }
        const sample = async (action, ms) => {
            await page.evaluate((src) => {
                const read = new Function(`return (${src})()`);
                window.__f = []; window.__on = true;
                const t = () => { window.__f.push(read()); if (window.__on) requestAnimationFrame(t); };
                requestAnimationFrame(t);
            }, SAMPLE.toString());
            await sleep(60);
            await action();
            await sleep(ms);
            return page.evaluate(() => { window.__on = false; return window.__f; });
        };
        const fold = await sample(() => page.click("[data-testid=away]"), 900);
        await page.mouse.move(5, 5);
        await sleep(300);
        const box = await page.locator(".glass-dock .dock-layer--summary").boundingBox();
        const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
        const open = await sample(async () => {
            await page.mouse.move(cx - 6, cy, { steps: 3 });
            for (let i = 0; i < 6; i++) { await sleep(40); await page.mouse.move(cx + (i % 2 ? 2 : -2), cy); }
        }, 1200);
        return {
            fold: { ...stepsOf(fold), postures: fold.map((f) => f.posture).join(""), frames: fold },
            open: { ...stepsOf(open), postures: open.map((f) => f.posture).join(""), frames: open },
            errors: await page.evaluate(() => window.__errors),
        };
    } finally { await ctx.close(); }
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const res = { engine, version: browser.version(), scheme, reduce: true, cells: {} };
try {
    for (const name of only.split(",")) {
        res.cells[name] = {};
        for (const [tree, dist] of Object.entries(DISTS)) {
            try { res.cells[name][tree] = await cell(browser, dist, name); }
            catch (e) { res.cells[name][tree] = { error: String(e).split("\n")[0] }; }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(res, null, 2));
console.log(`${res.engine} ${res.version} ${scheme} reduce`);
for (const [name, v] of Object.entries(res.cells))
    for (const [tree, x] of Object.entries(v)) {
        if (x.error) { console.log(`${name.padEnd(22)} ${tree} ${x.error}`); continue; }
        const s = (y) => `lead ${y.lead.step} [${y.lead.at}] trail ${y.trail.step} [${y.trail.at}]`;
        console.log(`${name.padEnd(22)} ${tree.padEnd(6)} FOLD ${s(x.fold)} | OPEN ${s(x.open)} | err ${x.errors?.length ?? 0}`);
    }
