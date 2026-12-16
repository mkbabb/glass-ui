// Does the page take the pointer when a view transition captures only its old picture? The
// root is named for the old capture and un-named inside the update, so the old picture fades
// over the live page. Form "both" names it in both states, the engine's default.
// Usage: guarded [--exclusive webkit] -- node probe-live-page.mjs chromium|webkit|firefox
import { writeFileSync } from "node:fs";
import { chromium, firefox, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
import pngjs from "/Users/mkbabb/Programming/glass-ui/node_modules/pngjs/lib/png.js";
const { PNG } = pngjs;
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1";
const eng = process.argv[2];
const out = { eng };
const html = `<!doctype html><html><head><style>
:root{color-scheme:light} :root.dark{color-scheme:dark}
body{margin:0;background:light-dark(#fbfaf8,#0b0a0a);color:light-dark(#111,#eee);padding:24px;font:18px system-ui}
button{display:block;width:120px;height:60px;margin:12px 0;border:0;background:transparent;position:relative}
button::before{content:"";position:absolute;inset:0;background:rgb(0 128 0/.5);opacity:0;transition:opacity 120ms linear}
button:hover::before{opacity:1}
#hero{width:120px;height:80px;background:light-dark(#111,#eee);view-transition-name:hero}
::view-transition{pointer-events:none}
::view-transition-old(*),::view-transition-new(*),::view-transition-group(*){animation-duration:200ms;animation-timing-function:linear}
:root[data-form=old][data-turn] *{view-transition-name:none !important}
:root[data-form=old][data-turn=live]{view-transition-name:none !important}
</style></head><body><div id="ground" style="width:60px;height:60px"></div><button id="t">T</button><button id="other">O</button><div id="hero"></div>
<script>
const root=document.documentElement; window.ev=[]; window.supp=[];
for(const k of ["pointerdown","pointerup","click"]) addEventListener(k,e=>ev.push([k,Math.round(performance.now()),e.target.id||e.target.tagName]),true);
window.turn=()=>{ const t0=performance.now(); root.dataset.turn="take";
 const v=document.startViewTransition(()=>{ window.upd=performance.now()-t0; root.classList.toggle("dark"); root.dataset.turn="live"; });
 v.ready.then(()=>{ supp.push([Math.round(window.upd),Math.round(performance.now()-t0)]) });
 v.finished.then(()=>{ delete root.dataset.turn; }); return v; };
t.addEventListener("click",()=>{window.n=(window.n||0)+1; if(!window.noturn&&!root.matches(":active-view-transition")) turn();}); other.addEventListener("click",()=>{window.o=(window.o||0)+1});
</script></body></html>`;
const browser = await ({ chromium, firefox, webkit })[eng].launch();
async function on(form, opts, body) {
    const ctx = await browser.newContext({ viewport: { width: 600, height: 500 }, ...opts });
    try {
        const page = await ctx.newPage();
        page.on("pageerror", (e) => (out.errors ??= []).push(String(e)));
        await page.setContent(html);
        await page.evaluate((f) => (document.documentElement.dataset.form = f), form);
        await page.waitForTimeout(200);
        return await body(page);
    } finally { await ctx.close(); }
}
const c = (page, id) => page.evaluate((i) => { const r = document.getElementById(i).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, id);
try {
    out.offers = { version: browser.version(), ...(await on("old", {}, (page) => page.evaluate(() => ({ start: typeof document.startViewTransition, active: CSS.supports("selector(:active-view-transition)"), types: CSS.supports("selector(:active-view-transition-type(theme))") })))) };
    console.log(JSON.stringify(out.offers));
    for (const form of ["both", "old"]) {
        for (const touch of [false, true]) {
            const rows = {};
            for (const gap of [0, 10, 20, 30, 45, 60, 100, 150]) rows[gap] = await on(form, { hasTouch: touch }, async (page) => {
                const [x, y] = await c(page, "t"), [a, b] = await c(page, "other");
                if (!touch) { await page.mouse.move(x, y); await page.waitForTimeout(200); }
                if (touch) await page.touchscreen.tap(x, y); else { await page.mouse.down(); await page.mouse.up(); }
                if (gap) await page.waitForTimeout(gap);
                if (touch) await page.touchscreen.tap(a, b); else { await page.mouse.move(a, b); await page.mouse.down(); await page.mouse.up(); }
                await page.waitForTimeout(500);
                return page.evaluate(() => ({ other: window.o || 0, ev: window.ev.slice(3).map((e) => [e[0], e[1] - window.ev[0][1], e[2]].join(" ")), supp: window.supp }));
            });
            out[`${form} ${touch ? "touch" : "mouse"}`] = rows;
        }
        out[`${form} hover per frame`] = await on(form, {}, async (page) => {
            const [x, y] = await c(page, "t");
            await page.mouse.move(x, y); await page.waitForTimeout(300);
            await page.evaluate(([x, y]) => { window.tr = (async () => { const r = [], t0 = performance.now(); while (performance.now() - t0 < 600) { const t = document.getElementById("t"); const h = document.elementFromPoint(x, y); r.push([Math.round(performance.now() - t0), h?.id || h?.tagName, t.matches(":hover"), +(+getComputedStyle(t, "::before").opacity).toFixed(2), document.documentElement.dataset.turn || "-"]); await new Promise((r) => requestAnimationFrame(r)); } return r; })(); }, [x, y]);
            await page.waitForTimeout(50); await page.mouse.down(); await page.mouse.up();
            return (await page.evaluate(() => window.tr)).map((r) => r.join(" ")).filter((r, i, a) => !i || r.split(" ").slice(1).join() !== a[i - 1].split(" ").slice(1).join());
        });
        out[`${form} pixels`] = await on(form, {}, async (page) => {
            const px = async () => { const p = PNG.sync.read(await page.screenshot()); const at = async (id) => { const [x, y] = await c(page, id); const i = (Math.round(y) * p.width + Math.round(x)) * 4; return [...p.data.subarray(i, i + 3)]; }; return { ground: await at("ground"), hero: await at("hero") }; };
            const r = { before: await px() };
            await page.evaluate(async () => { const v = turn(); await v.ready; window.A = document.getAnimations(); A.forEach((a) => a.pause()); });
            r.pseudos = await page.evaluate(() => A.map((a) => a.effect.pseudoElement + " " + a.animationName));
            for (const t of [0, 50, 100, 150, 199]) { await page.evaluate(async (t) => { A.forEach((a) => (a.currentTime = t)); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); }, t); r[t] = await px(); }
            await page.evaluate(() => A.forEach((a) => a.play())); await page.waitForTimeout(400); r.after = await px(); return r;
        });
    }
    // When does :active-view-transition match?
    out.active = await on("old", {}, (page) => page.evaluate(async () => {
        const m = () => [document.documentElement.matches(":active-view-transition"), document.activeViewTransition === undefined ? "absent" : document.activeViewTransition !== null]; const r = { before: m() };
        const v = document.startViewTransition(async () => { r.update = m(); await 0; r.updateAfterAwait = m(); }); r.called = m(); await v.ready; r.ready = m(); await v.finished; r.finished = m();
        const w = document.startViewTransition(() => {}); w.skipTransition(); r.skipped = m(); await w.finished; r.skippedFinished = m(); return r;
    }));
} finally { await browser.close(); }
writeFileSync(`${L}/readings/probe/live-page-${eng}.json`, JSON.stringify(out, null, 1));
for (const [k, v] of Object.entries(out)) console.log(k, JSON.stringify(v));
