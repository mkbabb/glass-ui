// Critic, round 1: edges of M-13 the lane's witness does not read.
//   node critic-r1-probe.mjs <chromium|webkit|firefox> <out.json> [<label>=<origin> ...]
// order:  on a blank page, the order an engine sends the enter and the move that caused it.
// flick:  one move from elsewhere on the page onto the dock's centre, then the pointer rests.
// iframe: the pointer moves into an iframe above the dock and rests; the page scrolls the dock
//         under it. The page saw no move since the pointer went into the iframe.
// scroll: the lane's wheel cell (the dock scrolled under a still pointer), to read Gecko too.
// One browser per run, one context per cell, every context and the browser closed in finally.
import { writeFileSync } from "node:fs";
import { chromium, firefox, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";

const [engineName, outPath, ...targetArgs] = process.argv.slice(2);
const engine = { chromium, firefox, webkit }[engineName];
const targets = targetArgs.map((a) => ({ label: a.slice(0, a.indexOf("=")), origin: a.slice(a.indexOf("=") + 1) }));
const VIEW = { width: 1440, height: 900 };

const LOG = `
  window.__log = [];
  const rec = (where) => (e) => window.__log.push({ where, t: e.type, sx: e.screenX, sy: e.screenY, mx: e.movementX, my: e.movementY });
  for (const t of ["pointermove"]) window.addEventListener(t, rec("window"), true);
  const box = document.getElementById("box");
  for (const t of ["pointerover", "pointerenter", "mouseover", "mouseenter", "pointermove", "mousemove"]) box.addEventListener(t, rec("box"));
`;

async function orderCell(browser, scroll) {
    const ctx = await browser.newContext({ viewport: VIEW });
    try {
        const page = await ctx.newPage();
        await page.setContent(
            `<body style="margin:0"><div style="height:${scroll ? 700 : 250}px"></div><div id="box" style="margin:0 auto;width:300px;height:100px;background:#ccc"></div><div style="height:2000px"></div></body>`,
        );
        await page.evaluate(LOG);
        await page.mouse.move(5, 5);
        if (scroll) {
            await page.mouse.move(720, 300, { steps: 4 });
            await page.waitForTimeout(200);
            await page.evaluate(() => (window.__log.length = 0));
            await page.evaluate(() => window.scrollTo(0, 450));
        } else {
            await page.waitForTimeout(200);
            await page.evaluate(() => (window.__log.length = 0));
            await page.mouse.move(720, 300);
        }
        await page.waitForTimeout(400);
        return await page.evaluate(() => window.__log.map((e) => `${e.where}:${e.t}@${e.sx},${e.sy} m${e.mx},${e.my}`));
    } finally {
        await ctx.close();
    }
}

async function open(browser, origin) {
    const ctx = await browser.newContext({ viewport: VIEW });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(`${origin}/witness/m1.html`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__m1Ready === true, null, { timeout: 30000 });
    await page.waitForTimeout(1000);
    await page.evaluate(() => {
        const dock = document.getElementById("dock");
        const w = (window.__dockLog = { events: [] });
        for (const t of ["pointerenter", "mouseenter", "pointermove"]) {
            dock.addEventListener(t, (e) => w.events.push(`${e.type}@${e.screenX},${e.screenY} m${e.movementX},${e.movementY}`));
        }
    });
    return { ctx, page, errors };
}
const isOpen = (page) => page.evaluate(() => document.getElementById("dock").classList.contains("expanded"));
const dockLog = (page) => page.evaluate(() => window.__dockLog.events.slice());

async function flickCell(browser, origin) {
    const { ctx, page, errors } = await open(browser, origin);
    try {
        await page.evaluate(() => document.getElementById("dock").scrollIntoView({ block: "center" }));
        await page.waitForTimeout(300);
        await page.mouse.move(5, 5);
        await page.mouse.move(40, 60, { steps: 3 });
        await page.waitForTimeout(200);
        const b = await page.locator("#dock").boundingBox();
        await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
        await page.waitForTimeout(400);
        const at400 = await isOpen(page);
        await page.mouse.move(b.x + b.width / 2 + 2, b.y + b.height / 2);
        await page.waitForTimeout(400);
        return { openAfterOneMove: at400, openAfterASecondMove: await isOpen(page), events: await dockLog(page), errors };
    } finally {
        await ctx.close();
    }
}

async function iframeCell(browser, origin) {
    const { ctx, page, errors } = await open(browser, origin);
    try {
        await page.evaluate(() => {
            const f = document.createElement("iframe");
            f.id = "frame";
            f.srcdoc = "<body style='margin:0;background:#eef'>an embed</body>";
            f.style.cssText = "display:block;width:100%;height:600px;border:0";
            document.querySelector("main").prepend(f);
        });
        await page.waitForTimeout(500);
        const x = 720;
        await page.mouse.move(x, 880);
        await page.mouse.move(x, 700, { steps: 3 }); // on the page, below the iframe
        await page.mouse.move(x, 300, { steps: 4 }); // into the iframe, then rest
        await page.waitForTimeout(300);
        const r = await page.evaluate(() => {
            const b = document.getElementById("dock").getBoundingClientRect();
            return { top: b.top, height: b.height };
        });
        const scroll = Math.round(r.top + r.height / 2 - 300);
        await page.evaluate((s) => window.scrollTo(0, s), scroll);
        await page.waitForTimeout(1200);
        const under = await page.evaluate(({ x }) => {
            const hit = document.elementFromPoint(x, 300);
            return !!hit && document.getElementById("dock").contains(hit);
        }, { x });
        return { underPointer: under, openWithNoMove: await isOpen(page), events: await dockLog(page), errors };
    } finally {
        await ctx.close();
    }
}

async function scrollCell(browser, origin) {
    const { ctx, page, errors } = await open(browser, origin);
    try {
        const r = await page.evaluate(() => {
            const b = document.getElementById("dock").getBoundingClientRect();
            return { left: b.left, top: b.top, width: b.width, height: b.height };
        });
        const x = Math.round(r.left + r.width / 2);
        await page.mouse.move(x, 120);
        await page.mouse.move(x, 300, { steps: 4 });
        await page.waitForTimeout(250);
        await page.mouse.wheel(0, Math.round(r.top + r.height / 2 - 300));
        await page.waitForTimeout(1200);
        const shutAfterScroll = !(await isOpen(page));
        await page.mouse.move(x + 4, 300);
        await page.waitForTimeout(500);
        return { shutAfterScroll, openAfterMove: await isOpen(page), events: await dockLog(page), errors };
    } finally {
        await ctx.close();
    }
}

const browser = await engine.launch({ headless: true });
const out = { engine: engineName, version: browser.version(), at: new Date().toISOString(), order: {}, targets: {} };
try {
    out.order.moveIn = await orderCell(browser, false);
    out.order.scrollUnder = await orderCell(browser, true);
    for (const t of targets) {
        out.targets[t.label] = {
            flick: await flickCell(browser, t.origin),
            iframe: await iframeCell(browser, t.origin),
            scroll: await scrollCell(browser, t.origin),
        };
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(out, null, 1));
console.log(`wrote ${outPath}`);
