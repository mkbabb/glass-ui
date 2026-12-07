// probe.mjs <engine> <out.json> <trees> <cells>: the round-3 critic's own cells, over tools/crit-r3/w built into
// each tree's w-dist (served by a route on a fake host; no server runs). One browser per run, a context per
// cell and tree, each page, context and the browser closed in finally.
//   vink    the colour site's floating ink over a menu, a popover and a Select list, light and dark, four page colours
//   fade106 the phone sheet's fade edges and scroll buttons at scroll 0, the middle and the end, seated and not
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees"; // the release landing: the lane's probe, read on its assembled head
const [engine = "chromium", outPath, treeArg = "c3-base,c3-cure", cellArg = "vink"] = process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PHONE = { width: 390, height: 844 };
const DESK = { width: 1280, height: 800 };

function route(ctx, tree) {
    const dist = join(TREES, tree, "w-dist");
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}
async function load(page, tree, qs) {
    await page.goto(`http://${tree}.test/w/?${qs}`, { timeout: 15000 });
    await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 15000 });
    const err = await page.evaluate(() => window.__error);
    if (err) throw new Error(err);
}
const CONTRAST_JS = readFileSync(join(HERE, "../r3/probe.mjs"), "utf8").match(/const CONTRAST_JS = `([\s\S]*?)`;/)[1].replace(/\\\\/g, "\\");

const CELLS = {
    async vink(ctxFor, tree) {
        const out = {};
        for (const scheme of ["light", "dark"]) {
            for (const bg of ["#1b2a6b", "#7a1020", "#3a3a3a", "#f6efe3"]) {
                for (const el of ["menu", "pop", "sel"]) {
                    const ctx = await ctxFor(DESK, {});
                    try {
                        const page = await ctx.newPage();
                        await load(page, tree, `c=vink&el=${el}&bg=${encodeURIComponent(bg)}${scheme === "dark" ? "&scheme=dark" : ""}`);
                        await page.click("[data-t]");
                        await page.waitForSelector("[data-plate-under-test] [data-row=a], [data-plate-under-test][data-row=a]", { timeout: 4000 }).catch(() => {});
                        await sleep(900);
                        out[`${scheme} ${bg} ${el}`] = await page.evaluate(() => {
                            const plate = document.querySelector("[data-plate-under-test]");
                            const row = document.querySelector("[data-row=a]");
                            if (!plate || !row) return { missing: true };
                            const cs = getComputedStyle(plate);
                            const page = window.__parse(getComputedStyle(document.body).backgroundColor);
                            const fill = window.__parse(cs.backgroundColor);
                            const ground = window.__over(fill, page);
                            const ink = window.__parse(getComputedStyle(row).color);
                            const s = window.__m.solved();
                            return {
                                vjsSeat: plate.matches('.glass-floating:not([data-surface="opaque"])'),
                                level: cs.getPropertyValue("--glass-level").trim(),
                                fill: cs.backgroundColor,
                                ink: getComputedStyle(row).color,
                                solvedOn: s.ground.map((v) => +v.toFixed(3)),
                                plateOn: ground.map((v) => +v.toFixed(3)),
                                crProbe: +s.crProbe.toFixed(2),
                                crPlate: +window.__cr(ink, ground).toFixed(2),
                            };
                        });
                    } finally {
                        await ctx.close();
                    }
                }
            }
        }
        return out;
    },
    // The same emulation on a Select's phone sheet at 390, where 11.2.0 already sets the firm plate.
    async vinkp(ctxFor, tree) {
        const out = {};
        for (const [scheme, bg] of [["light", "#1b2a6b"], ["dark", "#f6efe3"]]) {
            const ctx = await ctxFor(PHONE, { hasTouch: true, isMobile: true });
            try {
                const page = await ctx.newPage();
                await load(page, tree, `c=vink&el=sel&bg=${encodeURIComponent(bg)}${scheme === "dark" ? "&scheme=dark" : ""}`);
                await page.tap("[data-t]");
                await page.waitForSelector("[data-row=a]", { timeout: 4000 });
                await sleep(900);
                out[`${scheme} ${bg} sheet`] = await page.evaluate(() => {
                    const plate = document.querySelector("[data-plate-under-test]");
                    const row = document.querySelector("[data-row=a]");
                    const cs = getComputedStyle(plate);
                    const ground = window.__over(window.__parse(cs.backgroundColor), window.__parse(getComputedStyle(document.body).backgroundColor));
                    return { form: plate.dataset.form ?? null, plate: plate.dataset.plate ?? null, level: cs.getPropertyValue("--glass-level").trim(), ink: getComputedStyle(row).color, crPlate: +window.__cr(window.__parse(getComputedStyle(row).color), ground).toFixed(2) };
                });
            } finally {
                await ctx.close();
            }
        }
        return out;
    },
    async fade106(ctxFor, tree) {
        const out = {};
        for (const top of [100, 600]) {
            const ctx = await ctxFor(PHONE, { hasTouch: true, isMobile: true });
            try {
                const page = await ctx.newPage();
                await load(page, tree, `c=selx&n=40&top=${top}&v=Option%201`);
                await page.tap("[data-t]");
                await page.waitForSelector("[data-slot=select-viewport] [role=option]", { timeout: 4000 });
                await sleep(900);
                const read = () =>
                    page.evaluate(() => {
                        const vp = document.querySelector("[data-slot=select-viewport]");
                        const plate = document.querySelector("[data-slot=select-content]");
                        const cs = getComputedStyle(vp);
                        const r = plate.getBoundingClientRect();
                        return {
                            scrollTop: Math.round(vp.scrollTop),
                            max: vp.scrollHeight - vp.clientHeight,
                            fadeStart: cs.getPropertyValue("--fade-start").trim(),
                            fadeEnd: cs.getPropertyValue("--fade-end").trim(),
                            mask: (cs.maskImage || cs.webkitMaskImage || "").slice(0, 80),
                            buttons: document.querySelectorAll("[data-slot=select-content] [aria-hidden=true] svg, [data-slot=select-scroll-up-button], [data-slot=select-scroll-down-button]").length,
                            seated: plate.hasAttribute("data-seated"),
                            plate: [Math.round(r.top), Math.round(r.bottom)],
                        };
                    });
                const at0 = await read();
                await page.evaluate(() => {
                    const vp = document.querySelector("[data-slot=select-viewport]");
                    vp.scrollTop = (vp.scrollHeight - vp.clientHeight) / 2;
                });
                await sleep(300);
                const mid = await read();
                await page.evaluate(() => {
                    const vp = document.querySelector("[data-slot=select-viewport]");
                    vp.scrollTop = vp.scrollHeight;
                });
                await sleep(300);
                const end = await read();
                out[`top ${top}`] = { at0, mid, end };
            } finally {
                await ctx.close();
            }
        }
        return out;
    },
};

const result = { engine, at: new Date().toISOString(), cells: {} };
let browser;
try {
    browser = await pw[engine].launch({ headless: true });
    result.version = browser.version();
    for (const id of cellArg.split(",")) {
        result.cells[id] = {};
        for (const tree of treeArg.split(",")) {
            const ctxFor = async (viewport, extra) => {
                const ctx = await browser.newContext({ viewport, ...extra });
                await ctx.addInitScript(CONTRAST_JS);
                await route(ctx, tree);
                return ctx;
            };
            try {
                result.cells[id][tree] = await CELLS[id](ctxFor, tree);
            } catch (e) {
                result.cells[id][`${tree}!err`] = { error: String(e?.message ?? e).split("\n")[0] };
            }
            console.log(`${new Date().toISOString().slice(11, 19)} ${engine} ${id} ${tree} done`);
        }
    }
} finally {
    await browser?.close();
    if (outPath) writeFileSync(outPath, JSON.stringify(result, null, 1));
}
