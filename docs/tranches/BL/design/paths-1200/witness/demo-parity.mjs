// The demo built from the base and from the cure, page by page: every element's computed style.
// node demo-parity.mjs --a <dist-demo> --b <dist-demo> [--env light,dark,...] [--only re] [--eng e]
import fs from "node:fs"; import { arg, compare, eng, launch, motion, motionTag, only, save, serve, sleep, F } from "./lib.mjs";
// The stand-ins changed on purpose; a glyph the brand face lacks draws in the next family. --pin 1 gives both builds one stack, so only the sheets are compared. A disclosure's own leading never resolved in the base's demo (it does in the sites), and both are given it.
const pin = arg("pin", "1") === "1", PIN = ':root { --font-stack-text: "Plus Jakarta Sans", Arial, sans-serif !important; } .disclosure-content { line-height: var(--type-leading-small) !important; }';
const A = arg("a", F + "/../upkeep-minor/trees/t/dist-demo"), B = arg("b", F + "/trees/t/dist-demo"); const tag = arg("tag", "demo-parity");
const pages = JSON.parse(fs.readFileSync(F + "/../upkeep-minor/readings/ssr-render-cure.json")).rows.map((r) => r.url).filter((u) => new RegExp(only || ".").test(u));
const ENV = { light: [1440, { colorScheme: "light" }], dark: [1440, { colorScheme: "dark" }], "phone-dark": [390, { colorScheme: "dark", hasTouch: true, isMobile: eng !== "firefox" }], forced: [1440, { forcedColors: "active" }], contrast: [1440, { contrast: "more" }] };
const envs = arg("env", "light,dark,phone-dark,forced,contrast").split(","); const [sa, sb] = await Promise.all([serve(A), serve(B)]);
const browser = await launch(); const rows = []; const kinds = new Map();
try { for (const env of envs) for (const url of pages) { const [w, o] = ENV[env]; const ctx = []; let r;
    try { for (let i = 0; i < 2; i++) ctx.push(await browser.newContext({ viewport: { width: w, height: 1000 }, reducedMotion: motion, ...o }));
        const ps = await Promise.all(ctx.map((c) => c.newPage())); await Promise.all(ps.map(async (p, i) => { await p.goto([sa, sb][i].url + url, { waitUntil: "load" }); if (pin) await p.addStyleTag({ content: PIN }); await p.evaluate(() => document.fonts.ready); })); await sleep(700);
        r = await compare(...ps);
        // Each closed trigger in the stage, opened on both.
        const n = Math.min(4, await ps[0].locator("main [aria-haspopup][data-state=closed]").count()); for (let k = 0; k < n; k++) { try { await Promise.all(ps.map((p) => p.locator("main [aria-haspopup]").nth(k).click({ timeout: 1500 }))); await sleep(500); const c = await compare(...ps); r.n += c.n; r.out.push(...c.out.map((x) => ({ ...x, at: `[open ${k}] ${x.at}` }))); await Promise.all(ps.map((p) => p.keyboard.press("Escape"))); await sleep(400); } catch {} }
    } catch (e) { r = { n: 0, out: [{ at: "harness", props: { error: [String(e).split("\n")[0], ""] } }] }; } finally { for (const c of ctx) await c.close().catch(() => {}); }
    rows.push({ env, url, n: r.n, diffs: r.out.length }); for (const d of r.out) { const k = d.at + " " + JSON.stringify(d.props).slice(0, 500); (kinds.get(k) ?? kinds.set(k, []).get(k)).push(env + " " + url); }
} } finally { await browser.close().catch(() => {}); sa.close(); sb.close(); }
const same = rows.filter((r) => !r.diffs).length; save(`${tag}${motionTag}-${eng}`, { A, B, same, of: rows.length, elements: rows.reduce((s, r) => s + r.n, 0), rows, kinds: [...kinds].map(([k, v]) => ({ k, n: v.length, at: v.slice(0, 5) })).sort((a, b) => b.n - a.n) });
console.log(`${same}/${rows.length} pages the same`); for (const [k, v] of [...kinds].sort((a, b) => b[1].length - a[1].length).slice(0, 40)) console.log(v.length, v[0], k.slice(0, 420)); process.exit(same === rows.length ? 0 : 1);
