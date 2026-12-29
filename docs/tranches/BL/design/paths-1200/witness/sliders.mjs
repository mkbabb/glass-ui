// Every Slider a site draws, base package against cure: node sliders.mjs [--only sci-o95] [--cure cure7] [--eng webkit] [--show 6]
// A slider behind a dock, a menu or a panel is reached by pressing the page's own triggers, the same ones in both builds.
// Each slider's host and everything in it is read, with ::before and ::after, at rest.
import fs from "node:fs"; import { arg, eng, F, launch, only, save, serve, SETTLE, sleep } from "./lib.mjs";
const CURE = arg("cure", "cure7"), O = F + "/trees/out";
const EMBED = "/school-grades/embed/growth-weight", SCI = [EMBED, "/school-grades", "/school-grades/year", "/demand", "/svf", "/ecf"];
const SITES = {
    "sci-grades": SCI, "sci-o95": SCI,
    daraksha: ["/", "/portraits", "/colour", "/motion"],
    "fourier-f62g": ["/", "/morph", "/demo/shape-extractor", "/equation"], fourier: ["/", "/morph", "/demo/shape-extractor", "/equation"],
    "keyframes-kf662": ["/", "/#/cube", "/#/easing", "/#/spring"],
    speedtest: ["/dashboard/map", "/dashboard"],
    "value-431": ["/", "/#/gradient", "/#/generate", "/#/extract", "/#/blob", "/#/atmosphere"],
};
const TRIGGERS = '[aria-expanded="false"], [aria-haspopup], .glass-dock, .glass-dock button, .glass-dock [role="tab"], [role="tab"], main button';
const READ = () => [...document.querySelectorAll(".glass-slider")].filter((s) => s.checkVisibility()).map((s) => [s, ...s.querySelectorAll("*")].flatMap((e) => [null, "::before", "::after"].map((ps) => {
    const c = getComputedStyle(e, ps); if (ps && c.content === "none") return null; const o = { at: e.getAttribute("class") + (ps ?? "") };
    for (const p of c) if (!p.startsWith("--") && !/^(perspective-origin|transform-origin|-webkit-locale|font-family)/.test(p)) o[p] = c.getPropertyValue(p); for (const p of ["--slider-track-height", "--slider-radius", "--slider-ground", "--slider-fill"]) o[p] = c.getPropertyValue(p); return o; })).filter(Boolean));
const ENV = { light: [1440, { colorScheme: "light" }], "phone-dark": [390, { colorScheme: "dark", hasTouch: true, isMobile: true }] };
const b = await launch(), rows = []; const PIN = ':root { --font-stack-text: "Plus Jakarta Sans", Arial, sans-serif !important; }';
try { for (const [site, urls] of Object.entries(SITES)) { if (only && !only.split(",").includes(site)) continue; if (!fs.existsSync(`${O}/${site}-${CURE}`)) { console.log("no build", site); continue; }
    const base = fs.existsSync(`${O}/${site}-base`) ? "base" : null; if (!base) { console.log("no base build", site); continue; }
    const ss = await Promise.all([base, CURE].map((t) => serve(`${O}/${site}-${t}`)));
    try { for (const [env, [w, o]] of Object.entries(ENV)) for (const u of urls) { const cs = []; try {
        for (let i = 0; i < 2; i++) cs.push(await b.newContext({ viewport: { width: w, height: 1000 }, reducedMotion: "reduce", ...o })); const ps = await Promise.all(cs.map((c) => c.newPage()));
        await Promise.all(ps.map(async (p, i) => { await p.goto(ss[i].url + u, { waitUntil: "load", timeout: 20000 }); await p.addStyleTag({ content: PIN }); })); await sleep(2500);
        const count = () => Promise.all(ps.map((p) => p.evaluate(() => [...document.querySelectorAll(".glass-slider")].filter((s) => s.checkVisibility()).length)));
        let n = await count(), by = "at rest"; for (let y = 0; y < 5 && !n[0]; y++) { await Promise.all(ps.map((p) => p.mouse.wheel(0, 1500).catch(() => p.evaluate(() => scrollBy(0, 1500))))); await sleep(350); n = await count(); if (n[0]) by = "scrolled"; }
        if (!n[0]) await Promise.all(ps.map((p) => p.evaluate(() => scrollTo(0, 0))));
        const most = Math.min(14, await ps[0].locator(TRIGGERS).count()); for (let k = 0; k < most && !n[0]; k++) { await Promise.all(ps.map((p) => p.locator(TRIGGERS).nth(k).click({ timeout: 700 }).catch(() => {}))); await sleep(500); n = await count(); if (n[0]) by = "trigger " + k; }
        await sleep(700); for (const p of ps) { await p.mouse.move(1, 1); await p.evaluate(SETTLE); } await sleep(100);
        const [x, y] = await Promise.all(ps.map((p) => p.evaluate(READ))); const diffs = []; if (x.length !== y.length) diffs.push({ at: "page", sliders: [x.length, y.length] });
        x.slice(0, y.length).forEach((s, i) => { if (s.length !== y[i].length) diffs.push({ at: "slider " + i, parts: [s.length, y[i].length] }); else s.forEach((e, k) => { const d = {}; for (const p in e) if (p !== "at" && e[p] !== y[i][k][p]) d[p] = [e[p], y[i][k][p]]; if (Object.keys(d).length) diffs.push({ at: `${i} ${e.at}`, ...d }); }); });
        const tr = (s) => s[0]?.find((e) => /slider-track/.test(e.at))?.height ?? null; rows.push({ site, env, u, by: x.length ? by : "none found", sliders: x.length, track: [tr(x), tr(y)], diffs });
        console.log(`${!x.length ? "none" : diffs.length ? "DIFF" : "same"} ${site} ${env} ${u} ${x.length} sliders, ${by}, track ${tr(x)} | ${tr(y)}`); for (const d of diffs.slice(0, +arg("show", 5))) console.log("    ", JSON.stringify(d).slice(0, 420));
    } catch (e) { rows.push({ site, env, u, error: String(e).split("\n")[0] }); console.log("ERR ", site, env, u, String(e).split("\n")[0]); } finally { for (const c of cs) await c.close().catch(() => {}); } } } finally { for (const s of ss) s.close(); } } } finally { await b.close().catch(() => {}); }
const read = rows.filter((r) => r.sliders); save(`sliders-${CURE}-${eng}${only ? "-" + only.replace(/,/g, "_") : ""}`, { rows }); console.log(`${read.filter((r) => !r.diffs.length).length}/${read.length} pages with a slider the same; ${read.reduce((n, r) => n + r.sliders, 0)} sliders`); process.exit(read.length && read.every((r) => !r.diffs.length) ? 0 : 1);
