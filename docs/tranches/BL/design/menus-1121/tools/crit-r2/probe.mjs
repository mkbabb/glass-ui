// probe.mjs <engine> <out.json> <trees> <cells>: the round-2 critic's reads. The page (tools/crit-r2/w) is built
// into each tree's w-dist and served by a route on a fake host, so no server runs. One browser per run, a fresh
// context per cell and tree; every page, context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "c2-base,c2-cure", cellArg = "morph"] = process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DESK = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844 };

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
const rect = (page, sel) =>
    page.evaluate((s) => {
        const el = document.querySelector(s);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), r: +r.right.toFixed(1), b: +r.bottom.toFixed(1) };
    }, sel);
const tr = (s) => {
    const m = /translate\(([-\d.e]+)px, ([-\d.e]+)px\)/.exec(s || "");
    return m ? [+m[1], +m[2]] : [0, 0];
};
function frameStats(frames) {
    let dOp = 0, dMove = 0;
    for (let i = 1; i < frames.length; i++) {
        const a = frames[i - 1], b = frames[i];
        dOp = Math.max(dOp, Math.abs(+b.opacity - +a.opacity));
        const [ax, ay] = tr(a.transform), [bx, by] = tr(b.transform);
        // A move only counts while the plate shows on both frames.
        if (+a.opacity > 0.05 && +b.opacity > 0.05) dMove = Math.max(dMove, Math.hypot(bx - ax, by - ay));
    }
    return { n: frames.length, maxOpacityStep: +dOp.toFixed(3), maxVisibleMovePx: +dMove.toFixed(1) };
}

const CELLS = {
    /* Row 113 through useLiquidReveal: B at 200 ms into A; B after rest; B after rest and a conceal; B after a
       v-show hide and show with no conceal; and under reduced motion. */
    async morph(ctxFor, tree) {
        const out = {};
        for (const reduce of [false, true]) {
            const cases = reduce ? ["mid"] : ["mid", "rest", "conceal", "vshow"];
            for (const kind of cases) {
                const ctx = await ctxFor({ viewport: DESK, reducedMotion: reduce ? "reduce" : "no-preference" });
                const page = await ctx.newPage();
                try {
                    await load(page, tree, "c=morph");
                    await page.evaluate(() => window.__m.play(0));
                    await sleep(kind === "mid" ? 200 : 1500);
                    if (kind === "conceal") await page.evaluate(() => window.__m.conceal());
                    if (kind === "vshow") {
                        await page.evaluate(() => window.__m.hide());
                        await sleep(300);
                    }
                    await page.evaluate(() => window.__m.mark());
                    await sleep(50);
                    const tB = await page.evaluate(async (vshow) => {
                        if (vshow) {
                            window.__m.show();
                            await new Promise((r) => setTimeout(r, 0));
                        }
                        window.__m.play(1);
                        return performance.now();
                    }, kind === "vshow");
                    await sleep(1400);
                    const frames = await page.evaluate(() => window.__m.stop());
                    const before = frames.filter((f) => f.t < tB);
                    const after = frames.filter((f) => f.t >= tB);
                    // The first frame after B's play at which the plate stands at B's seat (x > 400 px off A).
                    const seatAt = after.findIndex((f) => tr(f.transform)[0] > 300);
                    const visBefore = after.slice(0, seatAt < 0 ? after.length : seatAt).filter((f) => +f.opacity > 0.05).length;
                    out[`${reduce ? "reduce-" : ""}${kind}`] = {
                        lastBefore: before.at(-1) && { op: before.at(-1).opacity, tr: tr(before.at(-1).transform) },
                        firstAfter: after.slice(0, 3).map((f) => ({ dt: +(f.t - tB).toFixed(1), op: f.opacity, tr: tr(f.transform) })),
                        msToSeat: seatAt < 0 ? null : +(after[seatAt].t - tB).toFixed(1),
                        visibleFramesBeforeSeat: visBefore,
                        maxOpacityBeforeSeat: Math.max(0, ...after.slice(0, seatAt < 0 ? after.length : seatAt).map((f) => +f.opacity)),
                        stats: frameStats(frames),
                        end: after.at(-1) && { op: after.at(-1).opacity, tr: tr(after.at(-1).transform) },
                    };
                } finally {
                    await ctx.close();
                }
            }
        }
        return out;
    },

    /* Row 192: a seated card in a narrow mouse window (the page is free), then the page wheeled; and the same in a
       touch phone context. */
    async scroll192(ctxFor, tree) {
        const out = {};
        for (const touch of [false, true]) {
            const ctx = await ctxFor({ viewport: PHONE, ...(touch ? { hasTouch: true, isMobile: true } : {}) });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=selx&tall=1&top=600");
                const rows = [];
                const read = async (label) => {
                    rows.push({
                        label,
                        scrollY: await page.evaluate(() => window.scrollY),
                        trigger: await rect(page, "[data-t]"),
                        sheet: await rect(page, '[data-slot="select-content"]'),
                        seated: await page.evaluate(() => document.querySelector('[data-slot="select-content"]')?.hasAttribute("data-seated") ?? null),
                    });
                };
                if (touch) await page.tap("[data-t]");
                else await page.click("[data-t]");
                await sleep(900);
                await read("open");
                for (const dy of [250, 250, 250]) {
                    if (touch) await page.evaluate((d) => window.scrollBy(0, d), dy);
                    else {
                        await page.mouse.move(195, 30);
                        await page.mouse.wheel(0, dy);
                    }
                    await sleep(500);
                    await read(`+${dy}`);
                }
                out[touch ? "touch" : "mouse"] = rows;
            } finally {
                await ctx.close();
            }
        }
        return out;
    },

    /* Row 103: an inline Command mounted with row 93 chosen, each frame from before the mount; and a CommandDialog
       opened under reduced motion. */
    async cmd103(ctxFor, tree) {
        const out = {};
        for (const [name, qs, reduce] of [["inline", "c=cmdin", false], ["dialog-reduce", "c=cmdin&dialog=1", true], ["dialog", "c=cmdin&dialog=1", false]]) {
            const ctx = await ctxFor({ viewport: DESK, reducedMotion: reduce ? "reduce" : "no-preference" });
            const page = await ctx.newPage();
            try {
                await load(page, tree, qs);
                await page.evaluate(() => window.__m.mark());
                await sleep(40);
                await page.evaluate(() => window.__m.mount());
                await sleep(600);
                const frames = (await page.evaluate(() => window.__m.stop())).filter((f) => f.top !== null);
                out[name] = { frames: frames.slice(0, 5).map((f) => ({ top: f.top, inView: f.inView, opacity: f.opacity })), last: frames.at(-1) };
            } finally {
                await ctx.close();
            }
        }
        return out;
    },

    /* Row 186: the gap between the sort label's text and its arrow, sorted. */
    async table186(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=table");
            const heads = await page.$$(".data-table-sort");
            await heads[1].click();
            await sleep(300);
            return await page.evaluate(() =>
                [...document.querySelectorAll(".data-table-sort")].map((b) => {
                    const arrow = b.querySelector('[aria-hidden="true"]');
                    const range = document.createRange();
                    const text = [...b.querySelectorAll("*"), b].flatMap((n) => [...n.childNodes]).find((c) => c.nodeType === 3 && c.textContent.trim());
                    range.selectNodeContents(text);
                    const t = range.getBoundingClientRect();
                    const a = arrow.getBoundingClientRect();
                    const cell = b.closest("th").getBoundingClientRect();
                    return { label: text.textContent.trim(), arrow: arrow.textContent, gapPx: +(a.left - t.right).toFixed(1), textLeftInCell: +(t.left - cell.left).toFixed(1), arrowRightToCellEnd: +(cell.right - a.right).toFixed(1) };
                }),
            );
        } finally {
            await ctx.close();
        }
    },

    /* Row 105: rows set directly in a menu beside icon rows. */
    async menu105(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=menu2");
            await page.click("[data-t]");
            await sleep(700);
            return await page.evaluate(() =>
                Object.fromEntries(
                    ["home", "plain", "icon", "s", "m"].map((k) => {
                        const row = document.querySelector(`[data-row="${k}"]`);
                        const r = row.getBoundingClientRect();
                        const svg = row.querySelector(":scope > svg")?.getBoundingClientRect();
                        const ind = row.querySelector(".menu__indicator")?.getBoundingClientRect();
                        const textNode = [...row.childNodes].find((c) => c.nodeType === 3 && c.textContent.trim());
                        let tx = null;
                        if (textNode) {
                            const range = document.createRange();
                            range.selectNodeContents(textNode);
                            tx = +(range.getBoundingClientRect().left - r.left).toFixed(1);
                        }
                        return [k, { glyph: svg ? +(svg.left - r.left).toFixed(1) : null, text: tx, indicator: ind ? +(ind.left - r.left).toFixed(1) : null, w: +r.width.toFixed(1) }];
                    }),
                ),
            );
        } finally {
            await ctx.close();
        }
    },

    /* Row 114: the nested Button in a Select trigger held 300 ms, then released off the trigger. */
    async press114(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=sel&nested=1&n=6");
            const b = await rect(page, "[data-nested]");
            await page.mouse.move(b.x + b.w / 2, b.y + b.h / 2);
            await page.mouse.down();
            await sleep(300);
            const sc = () => page.evaluate(() => { const el = document.querySelector("[data-nested]"); return { scale: getComputedStyle(el).scale, inline: el.style.scale || null }; });
            const held = await sc();
            await page.mouse.move(b.x + 400, b.y + 300);
            await sleep(200);
            const movedOff = await sc();
            await page.mouse.up();
            await sleep(700);
            const after = await sc();
            return { held, movedOff, after };
        } finally {
            await ctx.close();
        }
    },

    /* Row 247 (O-106): a double click on a DialogTrigger that opens a deliberate confirm. */
    async dbl106(ctxFor, tree) {
        const out = {};
        for (const dismiss of ["deliberate", "free"]) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, `c=dbl&via=trigger&dismiss=${dismiss}`);
                await page.dblclick("[data-seat]");
                await sleep(1500);
                out[dismiss] = await page.evaluate(() => window.__m.state());
            } finally {
                await ctx.close();
            }
        }
        return out;
    },
    /* Row 190: the computed level and muted ink on a menu, a desktop Select list and a Popover panel, light and
       dark, and under more contrast and forced colours (Chromium emulates both). */
    async lvl190(ctxFor, tree) {
        const out = {};
        for (const scheme of ["light", "dark"]) {
            for (const media of ["none", "more", "forced"]) {
                if (media !== "none" && engine !== "chromium") continue;
                const opts = { viewport: DESK, ...(media === "more" ? { contrast: "more" } : {}), ...(media === "forced" ? { forcedColors: "active" } : {}) };
                const row = {};
                for (const [name, qs, sel] of [["menu", "c=menu2", '[data-slot="menu-content"]'], ["select", "c=selx&top=48", '[data-slot="select-content"]'], ["popover", "c=pop", '[data-slot="popover-content"]']]) {
                    const ctx = await ctxFor(opts);
                    const page = await ctx.newPage();
                    try {
                        await load(page, tree, `${qs}${scheme === "dark" ? "&scheme=dark" : ""}`);
                        await page.evaluate(() => window.__m.open());
                        await sleep(800);
                        row[name] = await page.evaluate((s) => {
                            const el = document.querySelector(s);
                            if (!el) return null;
                            const cs = getComputedStyle(el);
                            return { level: cs.getPropertyValue("--glass-level").trim(), muted: cs.getPropertyValue("--muted-foreground").trim(), bg: cs.backgroundColor, backdrop: cs.backdropFilter || cs.webkitBackdropFilter };
                        }, sel);
                    } finally {
                        await ctx.close();
                    }
                }
                out[`${scheme}-${media}`] = row;
            }
        }
        return out;
    },
    /* Row 192 (round 1's B2): a list opened by script with its trigger scrolled below or above the screen, and
       one partly in view at the foot. */
    async off192(ctxFor, tree) {
        const out = {};
        for (const [name, top, scroll] of [["below", 1050, 0], ["above", 600, 680], ["foot", 820, 0]]) {
            const ctx = await ctxFor({ viewport: PHONE, hasTouch: true, isMobile: true });
            const page = await ctx.newPage();
            try {
                await load(page, tree, `c=selx&tall=1&top=${top}`);
                await page.evaluate((y) => window.scrollTo(0, y), scroll);
                await sleep(200);
                await page.evaluate(() => window.__m.open());
                await sleep(900);
                out[name] = { trigger: await rect(page, "[data-t]"), sheet: await rect(page, '[data-slot="select-content"]'), seated: await page.evaluate(() => document.querySelector('[data-slot="select-content"]')?.hasAttribute("data-seated") ?? null) };
            } finally {
                await ctx.close();
            }
        }
        return out;
    },
};

const browser = await pw[engine].launch({ headless: true });
const result = { engine, version: browser.version(), at: new Date().toISOString(), cells: {} };
try {
    const ctxFor = async (opts) => {
        const ctx = await browser.newContext(opts);
        for (const t of treeArg.split(",")) await route(ctx, t);
        return ctx;
    };
    for (const cell of cellArg.split(",")) {
        result.cells[cell] = {};
        for (const tree of treeArg.split(",")) {
            try {
                result.cells[cell][tree] = await CELLS[cell](ctxFor, tree);
            } catch (e) {
                result.cells[cell][tree] = { error: String(e).slice(0, 400) };
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(result, null, 1));
console.log(`wrote ${outPath}`);
