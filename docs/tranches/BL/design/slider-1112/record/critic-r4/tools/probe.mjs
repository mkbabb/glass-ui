// Critic r4 probe: node probe.mjs <chromium|webkit> <port> <out.json> <labels> <cells>
// One browser per run, a new context per cell, each context and the browser closed in a
// finally. Chromium's touches are CDP touch sequences; Playwright WebKit has taps only.
//   pdef       a tap on the track and one on the thumb, light and dark: every trusted
//              pointerdown's defaultPrevented once dispatch is done, the mouse events and
//              click after it, the focused element and its ring, the value and commits
//   taphover   a phone, light and dark: the scrubber's fill strength and the spectrum
//              thumb's shadow after a tap on each, at 60, 660 and 2160 ms
//   mousehover 1440 with a mouse, light and dark, motion and reduced: the scrubber's fill
//              strength while the pointer arrives and leaves, and the spectrum thumb's ring
//   longpress  (Chromium) a touch held still 900 ms then lifted: events, value, commits
//   hybrid     (Chromium) a touch context whose media reads (hover: hover): a tap's look
//   swipe      (Chromium) vertical swipes from the track and from the thumb: scroll, value
//   tap        two taps: values and commits
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, labelArg, cellArg] = process.argv.slice(2);
const LABELS = labelArg.split(","), CELLS = cellArg.split(",");
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const r2 = (n) => Math.round(n * 100) / 100;
const phone = (scheme = "light") => ({ colorScheme: scheme, viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: engine === "chromium", hasTouch: true, userAgent: UA });
const desk = (scheme, reduced) => ({ colorScheme: scheme, viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: reduced ? "reduce" : "no-preference" });
let LABEL = "";
async function open(page, q) {
    await page.goto(`http://127.0.0.1:${port}/${LABEL}/?sl=1&${q}`, { waitUntil: "load", timeout: 30000 });
    await page.waitForFunction(() => window.__slReady === true, null, { timeout: 20000 });
    await sleep(300);
}
const geo = (page, n) => page.evaluate((n) => {
    const root = document.querySelector(`[data-name="${n}"]`);
    const rr = root.getBoundingClientRect(), tr = root.querySelector(".slider-track").getBoundingClientRect();
    return { root: { x: rr.left, y: rr.top, w: rr.width, h: rr.height }, track: { x: tr.left, y: tr.top, w: tr.width, h: tr.height },
        thumbs: [...root.querySelectorAll(".slider-thumb")].map((t) => { const r = t.getBoundingClientRect(); return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 }; }) };
}, n);
const logOf = (page, n) => page.evaluate((n) => JSON.parse(JSON.stringify(window.__sl[n] ?? { update: [], commit: [], grab: 0, release: 0 })), n);
const now = (page, n) => page.evaluate((n) => [...document.querySelectorAll(`[data-name="${n}"] [role="slider"]`)].map((t) => Number(t.getAttribute("aria-valuenow"))), n);
const tp = (id, x, y) => ({ x, y, id });
async function cdpTap(cdp, x, y, hold = 40) {
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [tp(1, x, y)] });
    await sleep(hold);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
}
async function tap(page, cdp, x, y) { if (cdp) await cdpTap(cdp, x, y); else await page.touchscreen.tap(x, y); await sleep(250); }
const listen = (page) => page.evaluate(() => {
    window.__ev = [];
    const tag = (t) => !t || t === window ? "win" : t === document.body ? "body" : (t.classList?.[0] ?? t.tagName ?? "?");
    window.addEventListener("pointerdown", (e) => { if (e.isTrusted) setTimeout(() => window.__ev.push(`pointerdown:T:${tag(e.target)}:prevented=${e.defaultPrevented}`), 0); else window.__ev.push(`pointerdown:S:${tag(e.target)}`); }, true);
    for (const t of ["pointerup", "mousedown", "mouseup", "click", "contextmenu", "focusin"]) window.addEventListener(t, (e) => window.__ev.push(`${t}:${e.isTrusted ? "T" : "S"}:${tag(e.target)}`), true);
});
const drain = (page) => page.evaluate(() => { const a = document.activeElement; const out = { ev: window.__ev.slice(), active: a === document.body ? "body" : (a?.classList?.[0] ?? a?.tagName), ring: !!a?.matches?.(":focus-visible") }; window.__ev = []; return out; });
const look = (page) => page.evaluate(() => {
    const o = document.querySelector('[data-name="o"]'), sp = document.querySelector('[data-name="sp"]');
    const f = o.querySelector(".slider-range");
    return { oHover: o.matches(":hover"), strength: getComputedStyle(f).getPropertyValue("--liquid-fill-strength").trim(), bg: getComputedStyle(f).backgroundColor,
        spHover: sp ? sp.matches(":hover") : null, spThumbShadow: sp ? getComputedStyle(sp.querySelector(".slider-thumb")).boxShadow : null, mq: matchMedia("(hover: hover)").matches };
});

const CELL = {
    async pdef(browser) {
        const res = {};
        for (const scheme of ["light", "dark"]) {
            const ctx = await browser.newContext(phone(scheme));
            try {
                const page = await ctx.newPage(); await open(page, `s=one${scheme === "dark" ? "&dark=1" : ""}`);
                const cdp = engine === "chromium" ? await ctx.newCDPSession(page) : null;
                await listen(page);
                const g = await geo(page, "o"); const y = g.track.y + g.track.h / 2;
                await tap(page, cdp, g.track.x + g.track.w * 0.25, y);
                const track = { ...(await drain(page)), now: await now(page, "o") };
                const g2 = await geo(page, "o");
                await tap(page, cdp, g2.thumbs[0].cx, g2.thumbs[0].cy);
                const thumb = { ...(await drain(page)), now: await now(page, "o") };
                res[scheme] = { track, thumb, log: await logOf(page, "o") };
            } finally { await ctx.close(); }
        }
        return res;
    },
    async taphover(browser) {
        const res = {};
        for (const scheme of ["light", "dark"]) {
            const ctx = await browser.newContext(phone(scheme));
            try {
                const page = await ctx.newPage(); await open(page, `s=hov${scheme === "dark" ? "&dark=1" : ""}`);
                const cdp = engine === "chromium" ? await ctx.newCDPSession(page) : null;
                const rest = await look(page);
                const a = await geo(page, "o"), b = await geo(page, "sp");
                const t = async (x, y) => { if (cdp) await cdpTap(cdp, x, y); else await page.touchscreen.tap(x, y); };
                await t(a.track.x + a.track.w * 0.3, a.track.y + a.track.h / 2);
                await sleep(60); const o60 = await look(page); await sleep(600); const o660 = await look(page); await sleep(1500); const o2160 = await look(page);
                await t(b.thumbs[0].cx, b.thumbs[0].cy);
                await sleep(60); const s60 = await look(page); await sleep(600); const s660 = await look(page); await sleep(1500); const s2160 = await look(page);
                res[scheme] = { rest, afterScrubberTap: { t60: o60, t660: o660, t2160: o2160 }, afterSpectrumTap: { t60: s60, t660: s660, t2160: s2160 } };
            } finally { await ctx.close(); }
        }
        return res;
    },
    async mousehover(browser) {
        const res = {};
        for (const scheme of ["light", "dark"]) for (const reduced of [false, true]) {
            const ctx = await browser.newContext(desk(scheme, reduced));
            try {
                const page = await ctx.newPage(); await open(page, `s=hov${scheme === "dark" ? "&dark=1" : ""}`);
                const a = await geo(page, "o"), b = await geo(page, "sp");
                await page.mouse.move(5, 5); await sleep(200);
                const rest = await look(page);
                await page.mouse.move(a.track.x + a.track.w * 0.3, a.track.y + a.track.h / 2);
                await sleep(40); const in40 = await look(page); await sleep(400); const in440 = await look(page);
                await page.mouse.move(5, 5);
                await sleep(40); const out40 = await look(page); await sleep(400); const out440 = await look(page);
                await page.mouse.move(b.thumbs[0].cx, b.thumbs[0].cy); await sleep(400); const sp = await look(page);
                res[`${scheme}${reduced ? "-reduced" : ""}`] = { rest, in40, in440, out40, out440, spectrumHover: sp };
            } finally { await ctx.close(); }
        }
        return res;
    },
    async longpress(browser) {
        if (engine !== "chromium") return { skipped: "no touch hold in Playwright WebKit" };
        const ctx = await browser.newContext(phone());
        try {
            const page = await ctx.newPage(); await open(page, "s=one");
            const cdp = await ctx.newCDPSession(page);
            await listen(page);
            const g = await geo(page, "o"); const y = g.track.y + g.track.h / 2;
            await cdpTap(cdp, g.track.x + g.track.w * 0.3, y, 900);
            await sleep(300);
            return { ...(await drain(page)), now: await now(page, "o"), log: await logOf(page, "o") };
        } finally { await ctx.close(); }
    },
    async hybrid(browser) {
        if (engine !== "chromium") return { skipped: "no media emulation in this probe for WebKit" };
        const ctx = await browser.newContext({ ...phone(), isMobile: false, viewport: { width: 1280, height: 800 } });
        try {
            const page = await ctx.newPage();
            const cdp = await ctx.newCDPSession(page);
            await open(page, "s=hov");
            await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "hover", value: "hover" }, { name: "pointer", value: "fine" }] });
            await sleep(200);
            const rest = await look(page);
            const a = await geo(page, "o");
            await cdpTap(cdp, a.track.x + a.track.w * 0.3, a.track.y + a.track.h / 2);
            await sleep(660);
            return { rest, t660: await look(page) };
        } finally { await ctx.close(); }
    },
    async swipe(browser) {
        if (engine !== "chromium") return { skipped: "no touch moves in Playwright WebKit" };
        const res = {};
        for (const from of ["track", "thumb"]) {
            const ctx = await browser.newContext(phone());
            try {
                const page = await ctx.newPage(); await open(page, "s=one");
                const cdp = await ctx.newCDPSession(page);
                await listen(page);
                const g = await geo(page, "o");
                const x = from === "thumb" ? g.thumbs[0].cx : g.track.x + g.track.w * 0.65, y = g.track.y + g.track.h / 2;
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [tp(1, x, y)] });
                for (let i = 1; i <= 15; i++) { await sleep(16); await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [tp(1, x + (i % 2), y - 10 * i)] }); }
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                await sleep(600);
                res[from] = { scrollY: await page.evaluate(() => scrollY), now: await now(page, "o"), log: await logOf(page, "o"), ev: (await drain(page)).ev };
            } finally { await ctx.close(); }
        }
        return res;
    },
    async tap(browser) {
        const ctx = await browser.newContext(phone());
        try {
            const page = await ctx.newPage(); await open(page, "s=one");
            const cdp = engine === "chromium" ? await ctx.newCDPSession(page) : null;
            const g = await geo(page, "o"); const y = g.track.y + g.track.h / 2;
            await tap(page, cdp, g.track.x + g.track.w * 0.25, y);
            const first = { now: await now(page, "o"), log: await logOf(page, "o") };
            await tap(page, cdp, g.track.x + g.track.w * 0.75, y);
            return { first, second: { now: await now(page, "o"), log: await logOf(page, "o") } };
        } finally { await ctx.close(); }
    },
};

const result = { engine, at: new Date().toISOString(), cells: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    result.version = browser.version();
    for (const label of LABELS) {
        LABEL = label; result.cells[label] = {};
        for (const c of CELLS) {
            try { result.cells[label][c] = await CELL[c](browser); }
            catch (e) { result.cells[label][c] = { error: String(e).slice(0, 400) }; }
        }
    }
} finally { await browser.close(); }
writeFileSync(out, JSON.stringify(result, null, 1));
console.log(`wrote ${out}`);
