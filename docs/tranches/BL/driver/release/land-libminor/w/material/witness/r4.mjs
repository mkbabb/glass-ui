// r4.mjs <chromium|webkit> [scenes]: round 4's cells, on the tag and on the cure. One browser, a context per cell.
// PW=<another repo's node_modules> reads the WebKit build that Playwright pins there.
import fs from "node:fs";
import path from "node:path";
import { HERE, chromium, dE, hex, lch, mean, read, serve, webkit } from "./lib.mjs";
const engine = process.argv[2], only = process.argv[3]?.split(","), want = (n) => !only || only.includes(n);
const labels = (process.env.LABELS ?? "base,cure").split(",");
const S = Object.fromEntries(await Promise.all(labels.map(async (l) => [l, await serve(path.join(HERE, "builds", l))])));
const rows = Object.fromEntries(labels.map((l) => [l, []]));
const row = (l, o) => { rows[l].push(o); console.log(l, JSON.stringify(o)); };
const launch = () => (engine === "webkit" ? webkit.launch() : chromium.launch({ args: ["--force-color-profile=srgb"] }));
let b = await launch();
const version = b.version(); console.log(engine, version, process.env.PW ?? "", (engine === "webkit" ? webkit : chromium).executablePath());
const RUNGS = ["glass-wash", "glass-quiet", "glass-resting", "glass-card", "glass-floating", "glass-overlay"], ALL = [...RUNGS, "dock-rung", "plate-token"];
const TAN = "oklch(0.8 0.1 70)";
async function cell(label, name, qs, fn) {
    let ended = false; const ctx = await b.newContext({ viewport: { width: 1000, height: 760 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
    try {
        const p = await ctx.newPage(); p.on("crash", () => { ended = true; });
        p.on("pageerror", (e) => row(label, { gate: "errors", name, err: String(e), pass: false }));
        await p.goto(`${S[label].base}/?${new URLSearchParams(qs)}`, { timeout: 15000 });
        await p.waitForFunction(() => window.__ready === true, null, { timeout: 12000 }); await p.waitForTimeout(500);
        return await fn(p, async () => read(await p.screenshot({ timeout: 10000 })));
    } catch (e) { row(label, { gate: "errors", name, ended, err: String(e).split("\n")[0].slice(0, 160), pass: false }); return { ended: true }; } finally { await ctx.close().catch(() => {}); if (!b.isConnected()) b = await launch(); }
}
const PLATES = `<div style="display:grid;grid-template-columns:repeat(4,150px);gap:20px">${RUNGS.map((r) => `<div class="${r} plate" data-probe="${r}"></div>`).join("")}<div class="glass-resting plate" data-probe="dock-rung" style="--glass-veil-tier:var(--glass-veil-dock)"></div><div class="plate" data-probe="plate-token" style="background:var(--glass-plate-quiet)"></div></div>`;
/** Home Assistant's own mount (its sheet and box): the page keeps the @property rules alone, a shadow root adopts the
 *  rest with each bare :root also naming :host, and the kit's box stands inside. */
const shadow = (p, box, html, css = "") => p.evaluate(async ([box, html, css, plates]) => {
    const raw = (await Promise.all([...document.querySelectorAll("link[rel=stylesheet]")].map((x) => fetch(x.href).then((r) => r.text())))).join("\n");
    const body = html === "dock" ? document.querySelector('[data-probe="dock"]').outerHTML : plates;
    document.querySelectorAll("link[rel=stylesheet],style").forEach((e) => e.remove());
    const PROP = /@property\s+--[\w-]+\s*\{[^{}]*\}/g, props = new CSSStyleSheet(), sheet = new CSSStyleSheet();
    props.replaceSync((raw.match(PROP) ?? []).join("\n")); document.adoptedStyleSheets = [props]; document.body.style.margin = "0";
    sheet.replaceSync(raw.replace(/(?<=(?:^|[{};,])\s*):root(?=\s*\{|\s*,(?!\s*:host\b))/g, ":root,:host").replace(/:where\(:root:not\(\[data-glass-scheme-flip\]\)\)/g, ":where(:root:not([data-glass-scheme-flip]), :host)").replace(PROP, "") + css);
    const h = document.createElement("div"); h.id = "host"; document.body.replaceChildren(h);
    const s = h.attachShadow({ mode: "open" }); s.adoptedStyleSheets = [sheet];
    s.innerHTML = box.reduceRight((inner, cls) => `<div class="${cls}" style="position:relative;padding:12px">${inner}</div>`, body);
    await new Promise((r) => setTimeout(r, 500));
}, [box, html, css, PLATES]);
const plates = async (p, im, ks) => { const o = {}; for (const k of ks) { const r = await p.locator(`[data-probe="${k}"]`).first().boundingBox(); o[k] = mean(im, r.x + 40, r.y + 90, 60, 30); } return o; };
try {
    // A dark section paints the dark page's glass: on a page, nested, and in a shadow root.
    if (want("section")) for (const ground of [TAN, "#26201a", "#fff"]) for (const label of labels) {
        const page = (inner, theme) => cell(label, `island ${theme} ${inner}`, { scene: "island", theme, inner, ground }, async (p, shot) => plates(p, await shot(), ALL));
        const nested = (theme) => cell(label, `nested ${theme}`, { scene: "island", theme, inner: "dark", ground }, async (p, shot) => { await p.evaluate(() => { const e = document.querySelector('[data-probe="glass-wash"]').parentElement, w = document.createElement("div"); w.className = "dark"; e.replaceWith(w); w.append(e); }); await p.waitForTimeout(300); return plates(p, await shot(), ALL); });
        const root = (...box) => cell(label, `shadow ${box}`, { scene: "island", theme: "light", ground }, async (p, shot) => { await shadow(p, box, "plates"); return plates(p, await shot(), ALL); });
        const ref = await page("", "dark");
        for (const [where, got] of [["a light page", await page("dark", "light")], ["a dark section in a light page", await nested("light")], ["a dark page", await nested("dark")], ["a shadow root, the kit's box", await root("glass-root dark")], ["a shadow root, nested", await root("glass-root dark", "dark")]]) {
            if (got.ended || ref.ended) continue;
            const o = {}; for (const k of ALL) o[k] = hex(got[k]);
            const far = Math.max(...ALL.map((k) => dE(got[k], ref[k]))); row(label, { gate: "dark-section", where, ground, ...o, card: hex(ref["glass-card"]), dE: far, pass: far <= 0.01 });
        }
        const light = await page("", "light"), lightRoot = await root("glass-root"); if (!light.ended && !lightRoot.ended) { const far = Math.max(...ALL.map((k) => dE(light[k], lightRoot[k]))); row(label, { gate: "light-box", where: "a shadow root, light", ground, card: hex(lightRoot["glass-card"]), dE: far, pass: far <= 0.01 }); }
    }
    // A real dock's plate at a known luminance: the clamp alone, wherever `dark` stands.
    if (want("dock")) for (const label of labels) {
        const alpha = (p) => p.evaluate(async () => { const root = document.getElementById("host")?.shadowRoot ?? document, d = root.querySelector('[data-probe="dock"]'), out = {}; for (const l of [0, 1]) { d.style.setProperty("--glass-backdrop-luma", String(l), "important"); await new Promise((r) => setTimeout(r, 400)); const cs = getComputedStyle(d.querySelector(".dock-plate")); out[l] = +(/\/\s*([\d.]+)\)|,\s*([\d.]+)\)$/.exec(cs.backgroundColor)?.slice(1).find(Boolean) ?? 1); out.ceiling = cs.getPropertyValue("--_glass-plate-ceiling"); } return out; });
        const forms = [["a dark page", "dark", "", "", null], [".glass-dock.dark in a light page", "light", "", "dark", null], [".glass-dock in .dark", "light", "dark", "", null], [".glass-dock.dark in .dark", "light", "dark", "dark", null], [".glass-dock in a dark shadow root", "light", "", "", ["glass-root dark"]], [".glass-dock.dark in a light shadow root", "light", "", "dark", ["glass-root"]], ["a light page", "light", "", "", null]];
        let ref; for (const [form, theme, inner, own, box] of forms) {
            const o = await cell(label, form, { scene: "docks", theme, inner, own, ground: "#fff" }, async (p, shot) => { if (box) await shadow(p, box, "dock"); const a = await alpha(p); const r = await p.locator('[data-probe="dock"]').first().boundingBox(); return { ...a, painted: hex(mean(await shot(), r.x + r.width / 2 - 20, r.y + 3, 40, 2)) }; });
            if (o.ended) continue; ref ??= o; const light = form === "a light page";
            row(label, { gate: "dock-dark", form, luma0: o[0], luma1: o[1], ceiling: o.ceiling, painted: o.painted, pass: light ? null : Math.abs(o[0] - ref[0]) < 0.005 && Math.abs(o[1] - ref[1]) < 0.005 && o[1] <= 0.225 });
        }
    }
    // A dark plate over a bright ground of known luminance stays at its ceiling, on a page, in a section and in a shadow root.
    if (want("dock")) for (const label of labels) for (const [where, theme, inner, box] of [["a dark page", "dark", "", null], ["a dark section", "light", "dark", null], ["a dark shadow root", "light", "", ["glass-root dark"]]])
        await cell(label, where, { scene: "island", theme, inner, ground: "#fff" }, async (p, shot) => {
            if (box) await shadow(p, box, "plates", ".plate { --glass-backdrop-luma: 1 }"); else await p.addStyleTag({ content: ".plate { --glass-backdrop-luma: 1 }" });
            await p.waitForTimeout(400); const o = await plates(p, await shot(), RUNGS), L = RUNGS.map((k) => lch(o[k]).L);
            row(label, { gate: "dark-floor", where, card: hex(o["glass-card"]), L: Math.max(...L), pass: Math.max(...L) <= 0.4 });
        });
    // The low-power mark in a light shadow root, and the level that does reach it; Home Assistant's own line, both themes.
    if (want("host")) for (const label of labels) {
        for (const [w, act] of [["no mark", ""], ["data-glass-power=low", "mark"], ["--glass-level: 0 on the page", "level"]]) await cell(label, w, { scene: "island", theme: "light", ground: TAN }, async (p, shot) => {
            await p.evaluate((a) => { const r = document.documentElement; if (a === "mark") r.setAttribute("data-glass-power", "low"); if (a === "level") r.style.setProperty("--glass-level", "0"); }, act);
            await shadow(p, ["glass-root"], "plates"); const o = await plates(p, await shot(), ALL), blur = await p.evaluate(() => { const c = getComputedStyle(document.getElementById("host").shadowRoot.querySelector('[data-probe="glass-resting"]')); return c.backdropFilter ?? c.webkitBackdropFilter; });
            row(label, { gate: "shadow-power", w, ...Object.fromEntries(ALL.map((k) => [k, hex(o[k])])), blur, pass: null });
        });
        // Judged: the level paints every plate the solid card with no blur, on the host and, with the sheet's one line, on the page. Without the line it is read, since WebKit 2370 stops it at the host.
        const LINE = "@layer properties { :host { --glass-level: inherit } }";
        for (const box of ["glass-root", "glass-root dark"]) for (const [w, at, line, solid] of [["on the host", "host", "", true], ["on the page, with the line", "page", LINE, true], ["nowhere, with the line", "", LINE, false], ["on the page, no line", "page", "", null]]) await cell(label, `level ${w}`, { scene: "island", theme: "light", ground: TAN }, async (p, shot) => {
            if (at === "page") await p.evaluate(() => document.documentElement.style.setProperty("--glass-level", "0"));
            await shadow(p, [box], "plates", line); if (at === "host") await p.evaluate(() => document.getElementById("host").style.setProperty("--glass-level", "0")); await p.waitForTimeout(600);
            const o = await plates(p, await shot(), ALL), blur = await p.evaluate(() => { const c = getComputedStyle(document.getElementById("host").shadowRoot.querySelector('[data-probe="glass-resting"]')); return c.backdropFilter ?? c.webkitBackdropFilter; }), b = +(/blur\(([\d.]+)px/.exec(blur)?.[1] ?? 0), apart = Math.max(...RUNGS.map((k) => dE(o[k], o["glass-resting"])));
            row(label, { gate: "shadow-level", w, box, resting: hex(o["glass-resting"]), blur: b, apart, pass: solid === null ? null : solid ? b < 0.1 && apart <= 0.004 : b > 8 });
        });
        for (const [box, ink] of [["glass-root", "oklch(1 0 0)"], ["glass-root dark", "oklch(0.17 0.03 70)"]]) for (const line of ["", ".plate { --glass-veil-resting: 0.14 }"]) await cell(label, "line", { scene: "island", theme: "light", ground: "#8a6a4a" }, async (p, shot) => { await shadow(p, [box], "plates", `.plate { --glass-veil-ink: ${ink} } ${line}`); row(label, { gate: "letter-line", site: "home-assistant", box, line, card: hex((await plates(p, await shot(), ["glass-card"]))["glass-card"]), pass: null }); });
    }
    if (want("rung")) for (const label of labels) await cell(label, "rung", { scene: "island", theme: "light", inner: "dark", ground: "#fff", css: ":root { --glass-veil-dock: .5; --glass-veil-resting: .5 }" }, async (p, shot) => { const o = await plates(p, await shot(), ["dock-rung", "glass-resting"]); row(label, { gate: "root-rung", dock: hex(o["dock-rung"]), resting: hex(o["glass-resting"]), pass: null }); });
    // Colours that are mixes themselves. The page must stand, and paint.
    if (want("mix")) {
        const CARD = ":root { --card: color-mix(in oklab, #fff 90%, tan) }", DCARD = ":root.dark { --card: color-mix(in oklab, #222 90%, tan) }", FILL = ":root { --control-surface-bg: color-mix(in oklab, #fff 90%, tan) }", CLEAR = ":root { --control-surface-bg: color-mix(in oklab, #fff 40%, transparent) }", TINT = ".toggle-group__item { --toggle-tint: color-mix(in oklab, red 80%, white) !important }", CTINT = ".toggle-group__item { --toggle-tint: color-mix(in oklab, red 80%, transparent) !important }", CCARD = ":root { --card: color-mix(in oklab, #fff 90%, transparent) }";
        const NEST = ":root { --card: color-mix(in oklab, color-mix(in oklab, #fff 90%, tan) 90%, color-mix(in srgb, tan 50%, transparent)) }";
        const VEIL = ":root { --glass-veil-ink: color-mix(in oklab, #fff 80%, tan) }", FIELD = ":root { --input-on-glass: color-mix(in oklab, #fff 90%, tan); --foreground: color-mix(in oklab, #222 90%, tan) }", RED = ":root, .dark { --destructive: color-mix(in oklab, red 80%, white) }";
        for (const [w, scene, theme, css] of [["plain", "plates", "light", ""], ["card a mix", "plates", "light", CARD], ["card a mix", "plates", "dark", DCARD], ["card a clear mix", "plates", "light", CCARD], ["card a mix of mixes", "plates", "light", NEST], ["card a mix", "fills", "light", CARD], ["card a clear mix", "fills", "light", CCARD], ["card a mix", "docks", "light", CARD], ["card a clear mix", "docks", "light", CCARD], ["card a mix", "menu", "light", CARD], ["card a mix", "parts", "light", CARD], ["card a mix", "dialog", "light", CARD], ["control fill a mix", "toggle", "light", FILL], ["tint a mix", "toggle", "light", TINT], ["fill and tint mixes", "toggle", "light", FILL + TINT], ["fill and tint mixes", "toggle", "dark", FILL + TINT], ["fill and tint clear mixes", "toggle", "light", CLEAR + CTINT], ["fill and tint mixes, seated", "seated", "dark", FILL + TINT], ["card a mix", "dialog", "dark", DCARD], ["card a mix", "menu", "dark", DCARD], ["card a mix", "popover", "light", CARD], ["card a mix", "select", "light", CARD], ["card a mix", "tooltip", "light", CARD], ["card a mix", "cmd", "light", CARD], ["card a mix", "field", "light", CARD], ["card a mix", "host", "light", CARD], ["card a mix", "danger", "dark", DCARD], ["card a mix", "seated", "light", CARD], ["card and veil ink mixes", "plates", "light", CARD + VEIL], ["field fill and page ink mixes", "field", "light", FIELD], ["field fill and page ink mixes", "toggle", "light", FIELD], ["field fill and page ink mixes", "menu", "light", FIELD], ["red a mix", "danger", "dark", RED], ["red a mix", "menu", "dark", RED], ["red a mix", "fills", "light", RED], ...["plates", "fills", "docks", "menu", "select", "popover", "parts", "dialog", "field", "toggle", "seated"].map((sc) => ["card a mix, plain veil ink", sc, "light", CARD + " :root { --glass-veil-ink: #faf5ee }"])])
            for (const label of labels) await cell(label, `${w}, ${scene} ${theme}`, { scene, theme, css }, async (p, shot) => { if (scene === "toggle") { await p.locator('[data-probe="tint-fourier"]').hover(); await p.waitForTimeout(300); } await shot(); row(label, { gate: "mix", w, scene, theme, stands: await p.evaluate(() => 1 + 1 === 2), pass: true }); });
    }
} finally { await b.close().catch(() => {}); for (const s of Object.values(S)) s.close(); }
const tag = process.env.TAG ?? "";
for (const l of labels) { const out = path.join(HERE, "../readings", `${l}-${engine}`); fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(path.join(out, `rows-r4${tag}.json`), JSON.stringify(rows[l]).replaceAll("},{", "},\n{"));
    const by = {}; for (const r of rows[l]) { const k = (by[r.gate] ??= { pass: 0, fail: 0, read: 0 }); k[r.pass === null ? "read" : r.pass ? "pass" : "fail"]++; } console.log(l, engine, version); console.table(by); }
