// [round 2 copy] VP=WxH sets the viewport (default 1000x800); firefox is an engine; shots in readings/r2/dock-shots.
// [landing copy] Pages: trees/stack/ref-<tree>/<page>-dist in the 11.2.1 landing's scratch tree.
// probe.mjs <chromium|webkit> <out.json> [cell,...] [light|dark] (critic round 4): the lane's
// round-4 cells and this critic's (rtl:<cell>, drag4, paint:<cell>), each read on the base's
// page (trees/c1/cpage2-dist-stack3, release/11.2.1's head, RED) and the cure's
// (trees/c1/cpage-dist, GREEN). Served through page.route; no server runs. One browser per
// run; a new context per cell and tree, each closed in a finally; the browser closed in a
// finally. REDUCE=1 sets reduced motion on each context. TREES=base,cure narrows the trees.
import { chromium, firefox, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { PNG } from "pngjs";
import { join, extname } from "node:path";

const [engine, out, only, schemeArg] = process.argv.slice(2);
const STACK = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack";
const SHOTS = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/readings/r2/dock-shots";
const TREES = (process.env.TREES ?? "base,head").split(",");
const DISTS = Object.fromEntries(TREES.map((t) => [t, join(STACK, `ref-${t}`, "dpage-dist")]));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const wanted = only ? only.split(",") : null;
const scheme = schemeArg ?? "light";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function open(browser, dist, cell, opts = {}) {
    const ctx = await browser.newContext({
        viewport: { width: Number((process.env.VP ?? "1000x800").split("x")[0]), height: Number((process.env.VP ?? "1000x800").split("x")[1]) },
        colorScheme: scheme,
        ...(process.env.REDUCE ? { reducedMotion: "reduce" } : {}),
        ...Object.fromEntries(Object.entries(opts).filter(([k]) => !k.startsWith("__"))),
    });
    await ctx.route("http://page.local/**", async (route) => {
        const u = new URL(route.request().url());
        let p = u.pathname.replace(/^\/page\//, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
        return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    await page.goto(`http://page.local/page/?cell=${cell}&scheme=${scheme}&dir=${opts.__dir ?? "ltr"}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    return { ctx, page };
}

// In the page: the painted corners of the dock's own plate and the capsule's plate. A
// corner's painted length is the smaller of its two radii after the engine's fit factor
// and the element's net scale on screen. `shown` is whether the element paints
// (visibility and opacity up its ancestors).
const READ = () => {
    const dock = document.querySelector(".glass-dock");
    const vertical = dock.classList.contains("vertical");
    const plate = dock.querySelector(":scope > .dock-plate:not([data-copy])");
    const capP = dock.querySelector(".dock-capsule-plate:not([data-copy])");
    const px = (s) => parseFloat(s);
    const two = (s) => { const p = s.split(" "); return [px(p[0]), px(p.at(-1))]; };
    const shown = (el) => {
        if (!el) return false;
        if (el.checkVisibility) return el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
        return getComputedStyle(el).visibility === "visible";
    };
    const paint = (el) => {
        if (!el) return null;
        const cs = getComputedStyle(el);
        const c = { ss: two(cs.borderStartStartRadius), se: two(cs.borderStartEndRadius), es: two(cs.borderEndStartRadius), ee: two(cs.borderEndEndRadius) };
        const ow = el.offsetWidth || 1, oh = el.offsetHeight || 1;
        const f = Math.min(1, ow / (c.ss[0] + c.se[0] || 1), ow / (c.es[0] + c.ee[0] || 1), oh / (c.ss[1] + c.es[1] || 1), oh / (c.se[1] + c.ee[1] || 1));
        const r = el.getBoundingClientRect();
        const sx = r.width / ow, sy = r.height / oh;
        const p = (k) => +Math.min(c[k][0] * f * sx, c[k][1] * f * sy).toFixed(2);
        return { ss: p("ss"), se: p("se"), es: p("es"), ee: p("ee"), shown: shown(el) };
    };
    const pl = paint(plate), cp = paint(capP);
    const run = dock.querySelector(".dock-run.is-active");
    return {
        posture: dock.hasAttribute("data-morphing") ? "m" : dock.classList.contains("expanded") ? "e" : "c",
        lead: pl.ss,
        seam: vertical ? pl.es : pl.se,
        cseam: cp ? cp.ss : null,
        trail: cp ? (vertical ? cp.es : cp.se) : null,
        plShown: pl.shown,
        cpShown: cp ? cp.shown : null,
        copies: dock.querySelectorAll("[data-copy]").length,
        scroll: run ? Math.round(vertical ? run.scrollTop : run.scrollLeft) : null,
        rootR: getComputedStyle(dock).borderStartStartRadius,
    };
};

async function sampleWhile(page, action, ms) {
    await page.evaluate((READ_SRC) => {
        const read = new Function(`return (${READ_SRC})()`);
        window.__frames = [];
        window.__sampling = true;
        const tick = () => {
            window.__frames.push(read());
            if (window.__sampling) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, READ.toString());
    await sleep(60);
    await action();
    await sleep(ms);
    return page.evaluate(() => { window.__sampling = false; return window.__frames; });
}

// The largest change of a key between two frames; `shownKey` limits it to frames where
// that element paints in both.
function steps(frames, key, shownKey) {
    let step = 0, at = -1;
    for (let i = 1; i < frames.length; i++) {
        const a = frames[i - 1][key], b = frames[i][key];
        if (a == null || b == null) continue;
        if (shownKey && !(frames[i - 1][shownKey] && frames[i][shownKey])) continue;
        const d = Math.abs(b - a);
        if (d > step) { step = d; at = i; }
    }
    return { step: +step.toFixed(2), at: at >= 0 ? `${frames[at - 1].posture}${frames[at - 1][key]}->${frames[at].posture}${frames[at][key]}` : null };
}
// The largest gap between the two plates' seam corners on a frame where both paint.
function seamGap(frames) {
    let g = 0, at = null;
    for (const f of frames) {
        if (f.seam == null || f.cseam == null || !f.plShown || !f.cpShown) continue;
        const d = Math.abs(f.seam - f.cseam);
        if (d > g) { g = d; at = `${f.posture} ${f.seam}/${f.cseam}`; }
    }
    return { gap: +g.toFixed(2), at };
}

async function capCell(browser, dist, cell, { end = false, dir = "ltr" } = {}) {
    const { ctx, page } = await open(browser, dist, cell, { __dir: dir });
    try {
        await sleep(700);
        if (end) {
            await page.evaluate(() => {
                const d = document.querySelector(".glass-dock");
                const run = d.querySelector(".dock-run.is-active");
                if (d.classList.contains("vertical")) run.scrollTop = 1e6;
                else run.scrollLeft = getComputedStyle(d).direction === "rtl" ? -1e6 : 1e6;
            });
            await sleep(300);
        }
        const restOpen = await page.evaluate(READ);
        const fold = await sampleWhile(page, () => page.click("[data-testid=away]"), 1300);
        await page.mouse.move(5, 5);
        await sleep(300);
        const restFolded = await page.evaluate(READ);
        const box = await page.locator(".glass-dock .dock-layer--summary").boundingBox();
        const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
        const openF = await sampleWhile(page, async () => {
            await page.mouse.move(cx - 6, cy, { steps: 3 });
            for (let i = 0; i < 6; i++) { await sleep(40); await page.mouse.move(cx + (i % 2 ? 2 : -2), cy); }
        }, 1800);
        const restReopened = await page.evaluate(READ);
        const sum = (fr) => ({
            lead: steps(fr, "lead"), leadShown: steps(fr, "lead", "plShown"),
            seam: steps(fr, "seam"), seamShown: steps(fr, "seam", "plShown"),
            trail: steps(fr, "trail"), trailShown: steps(fr, "trail", "cpShown"),
            seamGap: seamGap(fr),
            postures: fr.map((f) => f.posture).join(""),
            frames: fr.length,
        });
        return { restOpen, restFolded, restReopened, fold: sum(fold), open: sum(openF), foldFrames: fold, errors: await page.evaluate(() => window.__errors) };
    } finally { await ctx.close(); }
}


// drag4: for each target in the run, a fresh context: focus on a button outside, then a
// mouse drag from the target 90 px down; whether the page saw dragstart, whether the
// mousedown was prevented, the focused element and the selection after.
async function dragCell(browser, dist) {
    const res = {};
    for (const id of ["dragme", "img", "sel"]) {
        const { ctx, page } = await open(browser, dist, "drag4");
        try {
            await sleep(500);
            await page.evaluate(() => {
                document.querySelector("[data-testid=before]").focus();
                window.__drag = 0;
                window.addEventListener("dragstart", () => { window.__drag++; }, true);
                window.addEventListener("mousedown", (e) => { setTimeout(() => { window.__md = { prevented: e.defaultPrevented }; }); });
            });
            const b = await page.locator(`[data-testid=${id}]`).boundingBox();
            const x0 = id === "sel" ? b.x + 3 : b.x + b.width / 2, y0 = b.y + b.height / 2;
            await page.mouse.move(x0, y0);
            await page.mouse.down();
            if (id === "sel") { for (let i = 1; i <= 6; i++) { await page.mouse.move(x0 + (b.width - 6) * i / 6, y0); await sleep(30); } }
            else { for (let i = 1; i <= 6; i++) { await page.mouse.move(x0 + 4 * i, y0 + 15 * i); await sleep(30); } }
            await page.mouse.up();
            await sleep(200);
            res[id] = await page.evaluate(() => ({
                dragstart: window.__drag,
                down: window.__md ?? null,
                active: document.activeElement?.getAttribute("data-testid") ?? document.activeElement?.className ?? document.activeElement?.tagName,
                selection: String(getSelection() ?? ""),
            }));
        } finally { await ctx.close(); }
    }
    return res;
}

// paint:<cell>: the dock's painted box at rest open and at rest folded, at device scale 2,
// saved as PNG and compared pixel by pixel with the same cell without the host corner
// (`-999` against `-none`) on the same tree.
function diffPng(a, b) {
    const A = PNG.sync.read(a), B = PNG.sync.read(b);
    if (A.width !== B.width || A.height !== B.height) return { size: `${A.width}x${A.height} vs ${B.width}x${B.height}` };
    let n = 0, max = 0;
    for (let i = 0; i < A.data.length; i += 4) {
        const d = Math.max(Math.abs(A.data[i] - B.data[i]), Math.abs(A.data[i + 1] - B.data[i + 1]), Math.abs(A.data[i + 2] - B.data[i + 2]));
        if (d > max) max = d;
        if (d > 16) n++;
    }
    return { px: A.width * A.height, over16: n, max };
}
async function paintCell(browser, dist, tree, cell, dir) {
    const shots = {};
    for (const c of [cell, cell.replace(/-999$/, "-none")]) {
        const { ctx, page } = await open(browser, dist, c, { deviceScaleFactor: 2, __dir: dir });
        try {
            await sleep(900);
            const clip = async () => {
                const r = await page.locator(".glass-dock").boundingBox();
                return { x: Math.max(0, r.x - 30), y: Math.max(0, r.y - 30), width: 420, height: r.height + 60 };
            };
            const openClip = await clip();
            shots[`${c}|open`] = await page.screenshot({ clip: openClip });
            await page.click("[data-testid=away]");
            await page.mouse.move(5, 5);
            await sleep(1400);
            shots[`${c}|folded`] = await page.screenshot({ clip: openClip });
        } finally { await ctx.close(); }
    }
    mkdirSync(SHOTS, { recursive: true });
    const tag = `${engine}-${scheme}-${dir}-${tree}`;
    for (const [k, buf] of Object.entries(shots)) writeFileSync(join(SHOTS, `${tag}-${k.replace("|", "-")}.png`), buf);
    const none = cell.replace(/-999$/, "-none");
    return {
        open: diffPng(shots[`${cell}|open`], shots[`${none}|open`]),
        folded: diffPng(shots[`${cell}|folded`], shots[`${none}|folded`]),
    };
}

const cells = {
    async cedit4(browser, dist) {
        const res = {};
        for (const id of ["pto", "empty", "inner", "upper", "host", "island", "within", "falsy", "inh", "nokey", "field", "sum", "gap", "midgap"]) {
            const { ctx, page } = await open(browser, dist, "cedit4");
            try {
                await sleep(500);
                await page.evaluate(() => document.querySelector("[data-testid=before]").focus());
                let pt;
                await page.evaluate(() => window.addEventListener("mousedown", (e) => { window.__md = { button: e.button, prevented: e.defaultPrevented }; }));
                if (id === "gap" || id === "midgap") {
                    await page.locator("[data-testid=field]").click();
                    await sleep(100);
                    pt = await page.evaluate(() => {
                        const pane = document.querySelector(".dock-layer--full");
                        const r = pane.getBoundingClientRect();
                        for (let y = r.top + 2; y < r.bottom - 1; y += 2)
                            for (let x = r.left + 1; x < r.right - 1; x += 1) {
                                const el = document.elementFromPoint(x, y);
                                if (el && pane.contains(el) && !el.closest("button, input, [contenteditable], details")) return { x, y };
                            }
                        return null;
                    });
                } else {
                    const b = await page.locator(`[data-testid=${id}]`).boundingBox();
                    pt = { x: b.x + Math.min(b.width / 2, 6), y: b.y + b.height / 2 };
                }
                const hit = await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.getAttribute("data-testid") ?? document.elementFromPoint(x, y)?.className, pt);
                if (id === "midgap") {
                    await page.mouse.move(pt.x, pt.y);
                    await page.mouse.down({ button: "middle" });
                    await page.mouse.up({ button: "middle" });
                } else await page.mouse.click(pt.x, pt.y);
                await sleep(150);
                await page.keyboard.press("Shift");
                await sleep(50);
                res[id] = await page.evaluate(() => {
                    const a = document.activeElement;
                    const sel = getSelection();
                    return {
                        active: a?.getAttribute("data-testid") ?? a?.className ?? a?.tagName,
                        ring: a ? getComputedStyle(a).outlineStyle + " " + getComputedStyle(a).outlineWidth : null,
                        caret: sel && sel.rangeCount ? (sel.anchorNode?.parentElement?.getAttribute("data-testid") ?? sel.anchorNode?.nodeName) : null,
                        down: window.__md ?? null,
                    };
                });
                res[id].hit = hit;
            } finally { await ctx.close(); }
        }
        return res;
    },

    drag4: (b, d) => dragCell(b, d),

    // capgap: focus on the button outside, then a mouse press in the capsule's own padding
    // beside its seat, and one on the run between seats; where focus goes after each.
    async capgap(browser, dist) {
        const out = {};
        for (const where of ["capsule", "run"]) {
            const { ctx, page } = await open(browser, dist, "cap-pill-h-none");
            try {
                await sleep(700);
                await page.evaluate(() => document.querySelector("[data-testid=away]").focus());
                const pt = await page.evaluate((w) => {
                    const d = document.querySelector(".glass-dock");
                    const box = (w === "capsule" ? d.querySelector(".dock-capsule") : d.querySelector(".dock-layer--full")).getBoundingClientRect();
                    for (let x = box.left + 1; x < box.right - 1; x += 1) {
                        const el = document.elementFromPoint(x, box.top + box.height / 2);
                        if (el && !el.closest("button")) return { x, y: box.top + box.height / 2, hit: el.className };
                    }
                    return null;
                }, where);
                await page.mouse.click(pt.x, pt.y);
                await sleep(150);
                out[where] = { hit: pt.hit, active: await page.evaluate(() => document.activeElement?.getAttribute("data-testid") ?? document.activeElement?.className ?? document.activeElement?.tagName) };
            } finally { await ctx.close(); }
        }
        return out;
    },

    // castread: what paints the box behind an open capsule dock's two plates.
    async castread(browser, dist) {
        const out = {};
        for (const c of ["cap-card-h-999", "cap-card-h-none", "cap-pill-h-none"]) {
            const { ctx, page } = await open(browser, dist, c);
            try {
                await sleep(800);
                out[c] = await page.evaluate(() => {
                    const d = document.querySelector(".glass-dock");
                    const pick = (el, pseudo) => {
                        const cs = getComputedStyle(el, pseudo);
                        return { bg: cs.backgroundColor, img: cs.backgroundImage.slice(0, 120), shadow: cs.boxShadow.slice(0, 260), radius: cs.borderTopLeftRadius, content: pseudo ? cs.content : undefined, filter: cs.backdropFilter };
                    };
                    return {
                        root: pick(d), before: pick(d, "::before"), after: pick(d, "::after"),
                        controls: pick(d.querySelector(":scope > .dock-controls")),
                        kids: [...d.children].map((k) => k.className.slice(0, 60)),
                    };
                });
            } finally { await ctx.close(); }
        }
        return out;
    },

    async nest(browser, dist) {
        const { ctx, page } = await open(browser, dist, "nest");
        try {
            await sleep(700);
            return await page.evaluate(() => {
                const q = (t) => document.querySelector(`[data-testid=${t}]`);
                const rd = (d) => {
                    const cp = d.querySelector(":scope > .dock-controls > .dock-capsule-plate");
                    const pl = d.querySelector(":scope > .dock-plate");
                    return {
                        lead: getComputedStyle(d).getPropertyValue("--_dock-capsule-lead").trim(),
                        rest: getComputedStyle(d).getPropertyValue("--dock-cap-rest").trim(),
                        plateRest: getComputedStyle(pl).getPropertyValue("--dock-cap-rest").trim(),
                        plateSS: getComputedStyle(pl).borderStartStartRadius,
                        capTrail: cp ? getComputedStyle(cp).borderStartEndRadius : null,
                        capSeam: cp ? getComputedStyle(cp).borderStartStartRadius : null,
                    };
                };
                return { outer: rd(q("outer")), inner: rd(q("inner")), alone: rd(q("alone")), errors: window.__errors };
            });
        } finally { await ctx.close(); }
    },
};
for (const shape of ["pill", "rounded", "card"])
    for (const kind of ["cap", "ovf"])
        for (const axis of ["h", "v"])
            for (const host of ["999", "none"]) {
                const name = `${kind}-${shape}-${axis}-${host}`;
                cells[name] = (b, d) => capCell(b, d, name);
                if (kind === "ovf") cells[`end:${name}`] = (b, d) => capCell(b, d, name, { end: true });
            }
for (const name of Object.keys(cells).filter((k) => /^(cap|ovf|end:ovf)-/.test(k)))
    cells[`rtl:${name}`] = (b, d) => capCell(b, d, name.replace(/^end:/, ""), { end: name.startsWith("end:"), dir: "rtl" });
for (const name of ["cap-card-h-999", "cap-rounded-h-999", "cap-pill-h-999", "cap-card-v-999", "cap-rounded-v-999"]) {
    cells[`paint:${name}`] = (b, d, tree) => paintCell(b, d, tree, name, "ltr");
    cells[`rtlpaint:${name}`] = (b, d, tree) => paintCell(b, d, tree, name, "rtl");
}
for (const shape of ["pill", "card"])
    for (const axis of ["h", "v"]) {
        const name = `plain-${shape}-${axis}-none`;
        cells[name] = (b, d) => capCell(b, d, name);
    }

const browser = await (engine === "webkit" ? webkit : engine === "firefox" ? firefox : chromium).launch({ headless: true });
const res = { engine, version: browser.version(), scheme, reduce: !!process.env.REDUCE, cells: {} };
try {
    for (const [name, fn] of Object.entries(cells)) {
        if (wanted && !wanted.includes(name)) continue;
        res.cells[name] = {};
        for (const tree of TREES) {
            try { res.cells[name][tree] = await fn(browser, DISTS[tree], tree); }
            catch (e) { res.cells[name][tree] = { error: String(e).split("\n")[0] }; }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(res, null, 2));
for (const [name, v] of Object.entries(res.cells)) {
    const brief = (t) => {
        const x = v[t];
        if (!x || x.error) return x?.error ?? "none";
        if (!x.fold) return JSON.stringify(x);
        const s = (y) => `lead ${y.lead.step}(${y.leadShown.step})@${y.lead.at} seam ${y.seam.step}(${y.seamShown.step})@${y.seam.at} trail ${y.trail.step}(${y.trailShown.step}) gap ${y.seamGap.gap}@${y.seamGap.at}`;
        const r = (o) => `${o.posture} l${o.lead} s${o.seam} c${o.cseam} t${o.trail} sc${o.scroll}`;
        return `rest ${r(x.restOpen)} | ${r(x.restFolded)} | FOLD ${s(x.fold)} | OPEN ${s(x.open)} | ${x.fold.postures}/${x.open.postures}`;
    };
    console.log(name);
    for (const t of TREES) console.log(`  ${t}: ${brief(t)}`);
}
