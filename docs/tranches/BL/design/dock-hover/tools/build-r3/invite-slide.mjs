// invite-slide.mjs <engine> <out.json> [combos]: the invitation's dock row as the preview on 127.0.0.1:4180 serves it
// (the wedding session's server, loaded read-only and headless; nothing on it is pressed or written). Every request
// that is not a GET is aborted, and the RSVP endpoints (formResponse, /api/rsvp) are aborted whatever their method.
// The row (`@utility site-dock`): the cards' dock (collapse="open", hover under a fine pointer, press under a coarse
// one, held open until the visitor's first press, key, wheel or touch) and, 0.5rem beside it in a centred flex row,
// the actions' capsule (day and night, the song; a dock that never folds).
//
// Per width (1440 x 900 with a mouse; 390 x 844 with touch) and colour scheme: the boxes at rest after load; a Shift
// key (the first interaction, a key that acts on nothing) and every frame for 9 s, which gives the fold's time from
// the key and both boxes at rest folded; then the cards' folded face is reopened (1440: the mouse onto it and a rest;
// 390: a tap on it) and the boxes read open again; at 1440 the mouse then leaves and the frames give the next fold's
// time from the leave. The capsule's slide is its left edge open less its left edge folded.
// One browser per run, one context per cell, each closed in a finally. Run under the guard.
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
import { writeFile } from "node:fs/promises";

const [engineName = "chromium", outPath = "invite-slide.json", comboArg = "all"] = process.argv.slice(2);
const engine = engineName === "webkit" ? webkit : chromium;
const ORIGIN = "http://127.0.0.1:4180";
const SCHEMES = comboArg === "light" ? ["light"] : ["light", "dark"];
const WIDTHS = [
    { name: "1440", ctx: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 } },
    { name: "390", ctx: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true } },
];
const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

const INIT = () => {
    const R = (window.__R = { frames: [], rec: false });
    const box = (el) => {
        if (!el) return null;
        const b = el.getBoundingClientRect();
        return [b.left, b.top, b.width, b.height].map((v) => Math.round(v * 100) / 100);
    };
    R.read = () => {
        const nav = document.querySelector(".site-dock");
        const docks = nav ? [...nav.querySelectorAll(":scope > .glass-dock")] : [];
        const cards = docks.find((d) => !d.classList.contains("dock-actions")) ?? null;
        const actions = nav?.querySelector(".dock-actions") ?? null;
        return {
            t: Math.round(performance.now()),
            cards: box(cards),
            cardsCollapsed: cards ? cards.classList.contains("collapsed") : null,
            actions: box(actions),
            face: box(cards?.querySelector(".dock-layer--summary")),
            dark: document.documentElement.classList.contains("dark"),
        };
    };
    const loop = () => {
        if (R.rec) R.frames.push(R.read());
        requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
};

async function cell(browser, width, scheme) {
    const ctx = await browser.newContext({ ...width.ctx, colorScheme: scheme });
    const blocked = [];
    await ctx.route("**/*", (r) => {
        const req = r.request();
        const url = req.url();
        if (req.method() !== "GET" || /formResponse|\/api\/rsvp/i.test(url)) {
            blocked.push(`${req.method()} ${url.slice(0, 120)}`);
            return r.abort();
        }
        return r.continue();
    });
    await ctx.addInitScript(INIT);
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
    try {
        await page.goto(ORIGIN + "/", { waitUntil: "load", timeout: 45000 });
        await page.waitForSelector(".site-dock .dock-actions", { timeout: 20000 });
        await sleep(2500);
        const rest = await page.evaluate(() => window.__R.read());
        const k0 = await page.evaluate(() => {
            window.__R.frames = [];
            window.__R.rec = true;
            return performance.now();
        });
        await page.keyboard.press("Shift");
        await sleep(9000);
        const keyFrames = await page.evaluate(() => {
            window.__R.rec = false;
            return window.__R.frames;
        });
        const foldF = keyFrames.find((f) => f.cardsCollapsed);
        const folded = keyFrames[keyFrames.length - 1];
        const out = {
            width: width.name,
            scheme,
            rest,
            foldMsFromKey: foldF ? foldF.t - Math.round(k0) : null,
            folded,
            actionsMovedPx: rest.actions && folded.actions ? Math.round((folded.actions[0] - rest.actions[0]) * 100) / 100 : null,
            cardsLeftMovedPx: rest.cards && folded.cards ? Math.round((folded.cards[0] - rest.cards[0]) * 100) / 100 : null,
            actionsMovedFrames: keyFrames.filter((f, i) => i > 0 && f.actions && keyFrames[i - 1].actions && f.actions[0] !== keyFrames[i - 1].actions[0]).length,
        };
        if (folded.face && folded.cardsCollapsed) {
            const fx = folded.face[0] + folded.face[2] / 2;
            const fy = folded.face[1] + folded.face[3] / 2;
            if (width.name === "1440") {
                await page.mouse.move(fx, fy - 200);
                await sleep(200);
                await page.mouse.move(fx, fy, { steps: 6 });
            } else {
                await page.touchscreen.tap(fx, fy);
            }
            await sleep(1500);
            const reopened = await page.evaluate(() => window.__R.read());
            out.reopened = reopened;
            out.actionsBackPx = reopened.actions && folded.actions ? Math.round((reopened.actions[0] - folded.actions[0]) * 100) / 100 : null;
            if (width.name === "1440") {
                const l0 = await page.evaluate(() => {
                    window.__R.frames = [];
                    window.__R.rec = true;
                    return performance.now();
                });
                await page.mouse.move(fx, fy - 300, { steps: 4 });
                await sleep(8000);
                const leaveFrames = await page.evaluate(() => {
                    window.__R.rec = false;
                    return window.__R.frames;
                });
                const f2 = leaveFrames.find((f) => f.cardsCollapsed);
                out.foldMsFromLeave = f2 ? f2.t - Math.round(l0) : null;
            }
        }
        out.errors = errors;
        out.blocked = blocked;
        return out;
    } finally {
        await ctx.close();
    }
}

const browser = await engine.launch({ headless: true });
const rows = [];
try {
    console.log(`[${new Date().toISOString().slice(11, 19)}] ${engineName} ${browser.version()}`);
    for (const width of WIDTHS) {
        for (const scheme of SCHEMES) {
            let row;
            try {
                row = await cell(browser, width, scheme);
            } catch (e) {
                row = { width: width.name, scheme, error: String(e).split("\n")[0] };
            }
            rows.push(row);
            console.log(JSON.stringify(row));
        }
    }
} finally {
    await browser.close();
    await writeFile(outPath, JSON.stringify(rows, null, 1));
    console.log(`wrote ${outPath} (${rows.length} rows)`);
}
