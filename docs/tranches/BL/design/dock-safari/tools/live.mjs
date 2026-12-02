// live.mjs <engine> <out.json> [--widths 1440,390] [--url https://tracker.wedding.babb.dev/#/today]
//
// The end of the morph on the live tracker, read-only and headless: one browser, a new
// context per cell, both closed in a finally. The page is only read and pointed at: the
// dock mounts folded (the tracker's `collapse="closed"`, or open and folds on its idle
// window, as before its 15:20 deploy); its folded face's centring is read at rest
// (lib.mjs analyseCentre); then a hover (1440,
// a mouse) or a tap (390, touch) on the folded face opens it, and a press on the page's
// empty margin (x 4 to 8 px, left of the content) folds it. Nothing on the page is
// pressed but the folded face and that margin. Every frame the plate's, the toggle's,
// the folded face's and the seats' boxes are read (lib.mjs), and the last 12 frames of
// each morph are analysed (analyseEnd), and the whole morph for up-and-down travel and any
// change in a seat's, the folded face's or the toggle's size (analyseWhole). The tail of a
// morph whose flag outlives its motion (11.1.1's settle) is read as frames with no step
// before the handover.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import { INIT, analyseCentre, analyseEnd, analyseWhole, boxOf, center, frame, morphSegments } from "./lib.mjs";

const [engineName, outPath, ...rest] = process.argv.slice(2);
const opt = (name, dflt) => {
    const i = rest.indexOf(`--${name}`);
    return i >= 0 ? rest[i + 1] : dflt;
};
const widths = opt("widths", "1440,390").split(",").map(Number);
const url = opt("url", "https://tracker.wedding.babb.dev/#/today");
const engine = engineName === "webkit" ? webkit : chromium;
const HEIGHT = { 390: 844, 430: 932, 1440: 900 };

async function cell(browser, w, scheme) {
    const desk = w >= 768;
    const ctx = await browser.newContext({
        viewport: { width: w, height: HEIGHT[w] },
        deviceScaleFactor: desk ? 2 : 3,
        isMobile: !desk,
        hasTouch: !desk,
        colorScheme: scheme,
    });
    try {
        await ctx.addInitScript(INIT);
        const page = await ctx.newPage();
        try {
            await page.goto(url, { waitUntil: "load" });
            await page.waitForSelector(".glass-dock");
            await page.evaluate(() => document.fonts.ready);
            // The tracker mounts the dock open; it folds after the idle window.
            await page.waitForFunction(
                () => {
                    const d = document.querySelector(".glass-dock");
                    return d?.classList.contains("collapsed") && !d.hasAttribute("data-morphing");
                },
                undefined,
                { timeout: 20000 },
            );
            await page.waitForTimeout(1200);
            const info = await page.evaluate(() => {
                const d = document.querySelector(".glass-dock");
                const cs = getComputedStyle(d);
                return {
                    classes: d.className,
                    sill: d.hasAttribute("data-sill"),
                    pitches: cs.getPropertyValue("--dock-open-pitches").trim(),
                    fadeWindow: cs.getPropertyValue("--dock-fade-window").trim(),
                    staggerWindow: cs.getPropertyValue("--dock-stagger-window-size").trim(),
                    navBottom: getComputedStyle(d.parentElement).bottom,
                };
            });
            const centreRead = await page.evaluate(() => window.__M.centre());
            await page.evaluate(() => window.__M.start());
            await frame(page, 3);
            const c = center(await boxOf(page, ".glass-dock .dock-layer--summary"));
            if (desk) await page.mouse.move(c.x, c.y, { steps: 2 });
            else await page.touchscreen.tap(c.x, c.y);
            await page.waitForTimeout(1300);
            if (desk) await page.mouse.click(8, 300);
            else await page.touchscreen.tap(4, 200);
            await page.waitForTimeout(1300);
            const frames = await page.evaluate(() => {
                window.__M.stop();
                return window.__M.frames;
            });
            const morphs = morphSegments(frames).map((seg) => ({ ...analyseEnd(frames, seg), whole: analyseWhole(frames, seg) }));
            return { witness: "live-end", engine: engineName, url, w, scheme, info, centre: analyseCentre(centreRead), centreRead, morphs, series: frames };
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

const browser = await engine.launch({ headless: true });
const rows = [];
const stamp = () => new Date().toISOString().slice(11, 19);
try {
    console.log(`[${stamp()}] ${engineName} ${browser.version()} ${url}`);
    for (const w of widths) {
        for (const scheme of ["light", "dark"]) {
            const r = await cell(browser, w, scheme);
            rows.push(r);
            console.log(
                `[${stamp()}] live ${w} ${scheme} (${r.info.staggerWindow ? "stagger " + r.info.staggerWindow : "fade " + r.info.fadeWindow}, pitches ${r.info.pitches}): ` +
                    r.morphs.map((m) => `${m.kind} ${m.frames}f ${m.ms}ms y ${m.whole.worstY} scale ${m.whole.worstScale} overlap ${m.whole.overlap} faults ${m.faults.length}${m.faults.length ? " " + JSON.stringify(m.faults.slice(0, 4)) : ""}`).join("; ") +
                    (r.centre ? ` | folded: pads ${r.centre.padStart}/${r.centre.padEnd}, icon+label ${r.centre.groupOffPlate} px off the pill's centre, ${r.centre.groupOffFace} off its face's, ${r.centre.groupOffRegion} off the summary's region` : ""),
            );
        }
    }
} finally {
    await browser.close();
    writeFileSync(outPath, JSON.stringify(rows));
    console.log(`[${stamp()}] wrote ${outPath} (${rows.length} rows)`);
}
