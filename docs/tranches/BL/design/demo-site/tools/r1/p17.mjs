// p17.mjs <engine> <origin> <out.json>: demo P17's owed reads on a built demo, Chromium.
// Cold first paint of / and /data/metric and a cold "Code" tap at 390, each under CDP
// network emulation (400 ms RTT, 1.6 Mbps down, cache disabled), three loads each; two
// arrival captures of the Dialog page at 390 in each scheme. One browser, a context per
// load, both closed in finally.
import { writeFileSync } from "node:fs";
import { chromium } from "playwright";
import { PNG } from "pngjs";

const [engine, origin, out] = process.argv.slice(2);
if (engine !== "chromium") throw new Error("CDP network emulation: chromium only");
const ONLY = process.env.READS ? new RegExp(process.env.READS) : null;
const rows = [];
const browser = await chromium.launch();

async function load(name, opts, fn) {
    if (ONLY && !ONLY.test(name)) return;
    const context = await browser.newContext({ deviceScaleFactor: 1, ...opts });
    try {
        const page = await context.newPage();
        const cdp = await context.newCDPSession(page);
        await cdp.send("Network.enable");
        await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
        await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 400, downloadThroughput: (1.6e6 / 8) | 0, uploadThroughput: (750e3 / 8) | 0 });
        try {
            rows.push({ engine, read: name, ...(await fn(page)) });
        } catch (e) {
            rows.push({ engine, read: name, error: String(e).slice(0, 300) });
        }
    } finally {
        await context.close();
    }
}

const paints = (page) =>
    page.evaluate(
        () =>
            new Promise((done) => {
                let lcp = null;
                new PerformanceObserver((l) => { for (const e of l.getEntries()) lcp = Math.round(e.startTime); }).observe({ type: "largest-contentful-paint", buffered: true });
                const t0 = performance.now();
                const poll = () => {
                    if (!performance.getEntriesByName("first-contentful-paint")[0] && performance.now() - t0 < 20000) return setTimeout(poll, 100);
                    setTimeout(report, 500);
                };
                const report = () => {
                    const fcp = performance.getEntriesByName("first-contentful-paint")[0];
                    const nav = performance.getEntriesByType("navigation")[0];
                    const res = performance.getEntriesByType("resource").filter((r) => /\/icons\//.test(r.name)).map((r) => `${r.name.split("/").pop()} ${Math.round(r.startTime)}-${Math.round(r.responseEnd)}`);
                    done({ fcp: fcp ? Math.round(fcp.startTime) : null, lcp, dcl: Math.round(nav.domContentLoadedEventEnd), load: Math.round(nav.loadEventEnd), icons: res });
                };
                poll();
            }),
    );

try {
    for (const path of ["/", "/data/metric"]) {
        for (let i = 1; i <= 3; i++) {
            await load(`cold ${path} #${i}`, { viewport: { width: 1440, height: 900 }, colorScheme: "light" }, async (page) => {
                await page.goto(origin + path, { waitUntil: "load", timeout: 90000 });
                await page.waitForTimeout(1500);
                return paints(page);
            });
        }
    }

    for (const path of ["/display/card", "/forms/slider"]) {
        for (let i = 1; i <= 2; i++) {
            await load(`code tap 390 ${path} #${i}`, { viewport: { width: 390, height: 844 }, colorScheme: "dark", hasTouch: true, isMobile: true }, async (page) => {
                await page.goto(origin + path, { waitUntil: "load", timeout: 90000 });
                const trigger = page.locator("[data-story-code] button").first();
                await trigger.waitFor({ state: "visible", timeout: 30000 });
                await trigger.scrollIntoViewIfNeeded();
                await page.waitForTimeout(1500);
                const sample = page.evaluate(
                    () =>
                        new Promise((done) => {
                            const root = document.querySelector("[data-story-code]");
                            const chev = root.querySelector(".story-code-chevron");
                            const h0 = root.getBoundingClientRect().height;
                            const r0 = getComputedStyle(chev).rotate + "|" + getComputedStyle(chev).transform;
                            const out = [];
                            const t0 = performance.now();
                            const tick = () => {
                                out.push([Math.round(performance.now() - t0), Math.round(root.getBoundingClientRect().height - h0), getComputedStyle(chev).rotate + "|" + getComputedStyle(chev).transform !== r0]);
                                if (performance.now() - t0 < 1500) requestAnimationFrame(tick);
                                else done(out);
                            };
                            requestAnimationFrame(tick);
                        }),
                );
                await page.waitForTimeout(50);
                const tapAt = await page.evaluate(() => performance.now());
                await trigger.tap();
                const series = await sample;
                const firstGrow = series.find(([, h]) => h > 0);
                const firstChev = series.find(([, , c]) => c);
                const end = series.at(-1)[1];
                let step = 0;
                for (let k = 1; k < series.length; k++) step = Math.max(step, series[k][1] - series[k - 1][1]);
                return { panelGrowsAtMs: firstGrow?.[0] ?? null, chevronMovesAtMs: firstChev?.[0] ?? null, sampledFromMs: 50, panelTravel: end, largestStepShare: end ? +(step / end).toFixed(3) : null, tapAt: Math.round(tapAt) };
            });
        }
    }

    for (const scheme of ["dark", "light"]) {
        const shots = [];
        for (let i = 1; i <= 2; i++) {
            await load(`dialog arrival 390 ${scheme} #${i}`, { viewport: { width: 390, height: 844 }, colorScheme: scheme, hasTouch: true, isMobile: true }, async (page) => {
                await page.goto(origin + "/containers/dialog", { waitUntil: "load", timeout: 90000 });
                await page.waitForTimeout(3000);
                const png = await page.screenshot();
                writeFileSync(out.replace(/\.json$/, `-dialog-390-${scheme}-${i}.png`), png);
                shots.push(PNG.sync.read(png));
                const veil = await page.evaluate(() => {
                    const o = document.querySelector(".bg-overlay-scrim");
                    const v = document.querySelector(".glass-focus-veil");
                    const s = o ? getComputedStyle(o) : null;
                    const sv = v ? getComputedStyle(v) : null;
                    return {
                        scrim: s ? { backdrop: s.backdropFilter, bg: s.backgroundColor, opacity: s.opacity } : null,
                        veil: sv ? { backdrop: sv.backdropFilter, opacity: sv.opacity, bg: sv.backgroundImage.slice(0, 80) } : null,
                    };
                });
                return { veil };
            });
        }
        if (shots.length === 2) {
            const [a, b] = shots;
            let sum = 0, max = 0;
            for (let k = 0; k < a.data.length; k += 4) for (let c = 0; c < 3; c++) { const d = Math.abs(a.data[k + c] - b.data[k + c]); sum += d; max = Math.max(max, d); }
            rows.push({ engine, read: `dialog arrival 390 ${scheme} pair`, meanAbsDiff: +(sum / (a.data.length * 0.75)).toFixed(2), maxDiff: max });
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(rows, null, 1));
for (const r of rows) console.log(JSON.stringify(r));
