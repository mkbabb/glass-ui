// probe-ink.mjs <base-url> <chromium|webkit> <label> [pages] [schemes]
// The narrow Select's rows on the firm plate, at 390: each row's description (and its
// name) against the painted plate behind it. The ink is the element's computed colour;
// the ground is the median of the row's own pixels with every text in it made
// transparent, read off an element screenshot (colour's plate-ink method). One browser
// per run, one context per cell, each closed in a finally. Prints one JSON line a cell.
// INK_CSS, when set, is added to the page once the sheet is open (a trial of a rule).
import { createRequire } from "node:module";
const req = createRequire("/Users/mkbabb/Programming/glass-ui/");
const pw = req("@playwright/test");
const [BASE, ENGINE = "chromium", LABEL = "?", PAGES = "dark,light,spec,default,stripes", SCHEMES = "light,dark"] = process.argv.slice(2);
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await pw[ENGINE].launch();
try {
    for (const scheme of SCHEMES.split(","))
        for (const bg of PAGES.split(",")) {
            const ctx = await browser.newContext({
                viewport: { width: 390, height: 844 }, deviceScaleFactor: 2,
                hasTouch: true, isMobile: ENGINE === "chromium", colorScheme: scheme,
            });
            try {
                const page = await ctx.newPage();
                const q = new URLSearchParams({ ink: "1", s: "select", scheme, ...(bg === "default" ? {} : { bg }) });
                await page.goto(`${BASE}/?${q}`, { waitUntil: "load" });
                await page.waitForFunction(() => window.__inkReady === true, null, { timeout: 30_000 });
                await wait(300);
                await page.locator('[data-testid="trigger"]').tap();
                const sheet = page.locator('[data-slot="select-content"]').last();
                await sheet.waitFor({ state: "visible" });
                if (process.env.INK_CSS) await page.addStyleTag({ content: process.env.INK_CSS });
                await wait(900);
                const attrs = await sheet.evaluate((el) => ({ form: el.dataset.form ?? null, plate: el.dataset.plate ?? null, surface: el.dataset.surface ?? null }));
                // colour's mobile/space-sheet census, read before any text is hidden: each line's ground is its ancestors'
                // background colours composited over oklch(L 0 0), L the page's lightness
                // (0.35 for the light case, 0.90 for the dark), the ink through its alpha
                // and opacity chain, WCAG 2.x, floor 4.5.
                const AMBIENT = { spec: 0.35, "spec-dark": 0.9 };
                const census = AMBIENT[bg] == null ? null : await sheet.evaluate((root, L) => {
                    const cv = document.createElement("canvas"); cv.width = cv.height = 1;
                    const g = cv.getContext("2d");
                    const resolve = (css) => {
                        const draw = (ground) => { g.fillStyle = ground; g.fillRect(0, 0, 1, 1); g.fillStyle = "#000"; g.fillStyle = css; g.fillRect(0, 0, 1, 1); return g.getImageData(0, 0, 1, 1).data; };
                        const [r0, g0, b0] = draw("#000"); const [r1] = draw("#fff");
                        const a = 1 - (r1 - r0) / 255;
                        return a <= 0 ? [0, 0, 0, 0] : [r0 / a, g0 / a, b0 / a, a];
                    };
                    const over = (t, u) => [0, 1, 2].map((i) => t[3] * t[i] + (1 - t[3]) * u[i]);
                    const lum = (c) => c.map((v) => v / 255).map((s) => (s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
                    const pg = resolve(`oklch(${L} 0 0)`);
                    return Array.from(root.querySelectorAll('[role="option"] .ink-desc, [role="option"] [id^="reka-select-item-text"], [role="option"] > div > span:first-child')).map((el) => {
                        const layers = [];
                        for (let n = el; n && n !== document.body; n = n.parentElement) { const c = resolve(getComputedStyle(n).backgroundColor); if (c[3] > 0) layers.unshift(c); }
                        const ground = layers.reduce((gr, l) => over(l, gr), [pg[0], pg[1], pg[2]]);
                        const raw = resolve(getComputedStyle(el).color);
                        let op = 1; for (let n = el; n; n = n.parentElement) op *= Number(getComputedStyle(n).opacity);
                        const ink = over([raw[0], raw[1], raw[2], raw[3] * op], ground);
                        const [hi, lo] = [lum(ink), lum(ground)].sort((a, b) => b - a);
                        return { desc: el.classList.contains("ink-desc"), ratio: Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100 };
                    });
                }, AMBIENT[bg]);
                const rows = sheet.locator('[role="option"]');
                const n = await rows.count();
                const out = [];
                for (let i = 0; i < n; i++) {
                    const row = rows.nth(i);
                    const ink = await row.evaluate((el) => {
                        const rgb = (node) => {
                            const c = getComputedStyle(node).color;
                            const g = document.createElement("canvas").getContext("2d");
                            g.fillStyle = c; g.fillRect(0, 0, 1, 1);
                            const d = g.getImageData(0, 0, 1, 1).data;
                            return [d[0], d[1], d[2]];
                        };
                        const desc = el.querySelector(".ink-desc");
                        const name = el.querySelector('[id^="reka-select-item-text"], span:not(.ink-desc)') ?? el;
                        const res = { desc: rgb(desc), name: rgb(name), hl: el.hasAttribute("data-highlighted") };
                        el.style.setProperty("color", "transparent", "important");
                        for (const k of el.querySelectorAll("*")) k.style.setProperty("color", "transparent", "important");
                        return res;
                    });
                    await wait(60);
                    const b64 = (await row.screenshot()).toString("base64");
                    const px = await page.evaluate(async (b64) => {
                        const img = new Image();
                        img.src = `data:image/png;base64,${b64}`;
                        await img.decode();
                        const c = document.createElement("canvas");
                        c.width = img.width; c.height = img.height;
                        const g = c.getContext("2d");
                        g.drawImage(img, 0, 0);
                        const d = g.getImageData(0, 0, c.width, c.height).data;
                        const o = [];
                        for (let y = 2; y < c.height - 2; y += 2) for (let x = 2; x < c.width - 2; x += 3) { const j = (y * c.width + x) * 4; o.push([d[j], d[j + 1], d[j + 2]]); }
                        return o;
                    }, b64);
                    px.sort((a, b) => lum(a) - lum(b));
                    const ground = px[Math.floor(px.length / 2)];
                    out.push({ desc: +ratio(ink.desc, ground).toFixed(2), name: +ratio(ink.name, ground).toFixed(2), hl: ink.hl, ground, ink: ink.desc });
                }
                const min = (k) => Math.min(...out.map((o) => o[k]));
                console.log(JSON.stringify({
                    label: LABEL, engine: ENGINE, scheme, page: bg, ...attrs,
                    descMin: min("desc"), nameMin: min("name"),
                    desc: out.map((o) => `${o.desc}${o.hl ? "*" : ""}`).join(" "),
                    ground: out[0]?.ground, descInk: out[0]?.ink,
                    ...(census ? { censusDescMin: Math.min(...census.filter((c) => c.desc).map((c) => c.ratio)), censusNameMin: Math.min(...census.filter((c) => !c.desc).map((c) => c.ratio)), censusUnder: census.filter((c) => c.ratio < 4.5).length, censusLines: census.length } : {}),
                }));
            } finally {
                await ctx.close();
            }
        }
} finally {
    await browser.close();
}
