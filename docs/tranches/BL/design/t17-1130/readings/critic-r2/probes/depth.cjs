// Critic probe, round 2: depth on the built demo, both themes, with and without reduced motion.
// node depth.cjs <chromium|webkit> <dist-demo dir> <out.json>
// One browser per run; a new context per cell; every context and the browser closed in finally.
const { readFileSync, existsSync, statSync, writeFileSync } = require("node:fs");
const { resolve, extname } = require("node:path");
const pw = require("playwright");
const [engine, root, out] = process.argv.slice(2);
const HOST = "http://demo.local";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json", ".wasm": "application/wasm" };
const cells = [
    { w: 390, h: 844, dark: false }, { w: 390, h: 844, dark: true },
    { w: 1440, h: 900, dark: false }, { w: 1440, h: 900, dark: true },
];
const rec = { engine, root, at: new Date().toISOString(), cells: {} };

async function open(browser, path, cell, reduced) {
    const theme = cell.dark ? "dark" : "light";
    const ctx = await browser.newContext({ viewport: { width: cell.w, height: cell.h }, deviceScaleFactor: 1, colorScheme: theme, reducedMotion: reduced ? "reduce" : "no-preference" });
    await ctx.route(HOST + "/**", (route) => {
        const url = new URL(route.request().url());
        let p = resolve(root, "." + decodeURIComponent(url.pathname));
        if (!existsSync(p) || statSync(p).isDirectory()) p = resolve(root, "index.html");
        route.fulfill({ status: 200, body: readFileSync(p), headers: { "content-type": TYPES[extname(p)] ?? "application/octet-stream" } });
    });
    await ctx.addInitScript((t) => localStorage.setItem("vueuse-color-scheme", t), theme);
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    await page.goto(HOST + path, { waitUntil: "load" });
    await page.waitForFunction(() => document.querySelectorAll(".depth [data-depth]").length > 0, null, { timeout: 20000 }).catch(() => errors.push("no scene"));
    await page.waitForTimeout(1500);
    return { ctx, page, errors };
}

const READ_LANDING = () => {
    const scene = document.querySelector(".depth");
    const lag = scene?.querySelector("[data-depth-lag]");
    const cs = (e) => (e ? getComputedStyle(e) : null);
    // Outside any scene: the attributes a page may carry for its own reasons.
    const host = document.createElement("div");
    host.innerHTML = '<ol data-depth="0"><li><a href="#" data-depth="1">row</a></li></ol><div data-depth="front">f</div><div data-depth="figure">g</div><div data-depth-lag="within">w</div><div data-depth-lag>l</div>';
    document.body.appendChild(host);
    const outside = [...host.querySelectorAll("[data-depth],[data-depth-lag]")].map((e) => {
        const c = getComputedStyle(e);
        return { tag: e.localName, attr: e.getAttribute("data-depth") ?? "lag:" + e.getAttribute("data-depth-lag"), position: c.position, z: c.zIndex, anim: c.animationName, inset: c.inset };
    });
    host.remove();
    return {
        dark: document.documentElement.classList.contains("dark"),
        sceneH: scene?.getBoundingClientRect().height,
        padTop: cs(scene)?.paddingTop, padBottom: cs(scene)?.paddingBottom,
        lagAnim: cs(lag)?.animationName, lagTimeline: cs(lag)?.animationTimeline, lagTranslate: cs(lag)?.translate,
        title: document.querySelector("h1")?.textContent,
        h1s: document.querySelectorAll("h1").length,
        outside,
        // what of the catalog shows in the first screen
        firstCardTop: document.querySelector(".story-card-grid")?.getBoundingClientRect().top,
        ledeTop: document.querySelector(".story-hero-lede")?.getBoundingClientRect().top,
        vh: innerHeight,
    };
};

const READ_STORY = () => {
    const scenes = [...document.querySelectorAll(".depth")];
    return scenes.map((s) => {
        const c = getComputedStyle(s);
        const lag = s.querySelector("[data-depth-lag]");
        return { scene: s.getAttribute("data-depth-scene"), h: +s.getBoundingClientRect().height.toFixed(2), pad: c.paddingTop, lagAnim: lag ? getComputedStyle(lag).animationName : null };
    });
};

(async () => {
    const browser = await pw[engine].launch();
    try {
        for (const cell of cells) {
            for (const reduced of [false, true]) {
                const id = `${cell.w}x${cell.h}-${cell.dark ? "dark" : "light"}${reduced ? "-reduced" : ""}`;
                const r = (rec.cells[id] = {});
                let o = await open(browser, "/", cell, reduced);
                try {
                    r.landing = await o.page.evaluate(READ_LANDING);
                    // Scroll the page's scroller by 300 px and read the lag again.
                    r.landingScrolled = await o.page.evaluate(async () => {
                        let s = document.querySelector(".depth")?.parentElement;
                        while (s && s !== document.body && !/(auto|scroll)/.test(getComputedStyle(s).overflowY)) s = s.parentElement;
                        s = s && s !== document.body ? s : document.scrollingElement;
                        s.scrollTop = 300;
                        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                        const lag = document.querySelector(".depth [data-depth-lag]");
                        return { scrollTop: s.scrollTop, translate: getComputedStyle(lag).translate, matrix: getComputedStyle(lag).transform };
                    });
                    r.landing.errors = o.errors;
                } finally { await o.ctx.close(); }
                for (const q of ["", "?travel=still", "?travel=half"]) {
                    o = await open(browser, "/compositions/depth" + q, cell, reduced);
                    try { r["story" + (q || "?set")] = { scenes: await o.page.evaluate(READ_STORY), errors: o.errors }; }
                    finally { await o.ctx.close(); }
                }
            }
        }
        // A switch between amounts on the story: the stage box's height each frame.
        const cell = cells[0];
        const o = await open(browser, "/compositions/depth", cell, false);
        try {
            const opts = await o.page.evaluate(() => [...document.querySelectorAll("button, [role=radio], [role=tab]")].map((b) => b.textContent?.trim()).filter((t) => /^(As set|Half|Still)$/.test(t ?? "")));
            rec.switchOptions = opts;
            for (const label of ["Half", "Still", "As set"]) {
                await o.page.evaluate(() => {
                    window.__hs = [];
                    const scene = document.querySelector(".depth");
                    let box = scene;
                    for (let e = scene; e; e = e.parentElement) if (e.getAttribute && /swap|stage/i.test(e.className?.toString?.() ?? "")) box = e;
                    const t0 = performance.now();
                    const tick = () => {
                        const s = document.querySelector(".depth-stage");
                        window.__hs.push({ t: +(performance.now() - t0).toFixed(1), stage: s ? +s.getBoundingClientRect().height.toFixed(1) : null, n: document.querySelectorAll(".depth-stage").length });
                        if (performance.now() - t0 < 900) requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                });
                await o.page.getByText(label, { exact: true }).first().click();
                await o.page.waitForTimeout(1100);
                rec["switch-" + label] = { url: o.page.url(), frames: await o.page.evaluate(() => window.__hs) };
            }
        } finally { await o.ctx.close(); }
    } finally {
        await browser.close();
    }
    writeFileSync(out, JSON.stringify(rec, null, 1));
    console.log("wrote", out);
})().catch((e) => { console.error(e); process.exit(1); });
