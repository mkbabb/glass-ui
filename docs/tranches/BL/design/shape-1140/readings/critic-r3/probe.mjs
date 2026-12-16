// probe.mjs <engine> <dist> <out.json>: corners, relay and paint of the critic page.
// One browser a run, a context per cell, each closed in finally; the server closed on exit.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import { serve } from "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140/tools/serve.mjs";
const [engine, dist, out, only] = process.argv.slice(2);
const pw = { chromium, webkit }[engine];
const measure = () => {
    const PLATE = '[data-slot="menu-content"], .command, .card, [data-slot="dialog-content"], [data-slot="sheet-content"], [data-slot="popover-content"]';
    const rd = (e, pseudo) => {
        if (!e) return null;
        const cs = getComputedStyle(e, pseudo);
        const b = e.getBoundingClientRect();
        return {
            r: cs.borderTopLeftRadius, rbr: cs.borderBottomRightRadius,
            h: Math.round(b.height * 10) / 10, w: Math.round(b.width * 10) / 10,
            bg: cs.backgroundColor, bf: cs.backdropFilter || cs.webkitBackdropFilter, sh: cs.boxShadow,
            ctx: cs.getPropertyValue("--radius-ctx").trim(), inset: cs.getPropertyValue("--radius-inset").trim(),
            ink: cs.getPropertyValue("--ink-perimeter").trim(), cls: (e.className && e.className.baseVal === undefined ? e.className : "").slice(0, 120),
        };
    };
    const res = { coarse: matchMedia("(pointer: coarse)").matches };
    for (const e of document.querySelectorAll("[data-k]")) {
        const k = e.getAttribute("data-k");
        res[k] = rd(e);
        const fc = e.matches(".field-control") ? null : e.querySelector(".field-control");
        if (fc) res[k + ":field"] = rd(fc);
        const ind = e.querySelector(".segmented-indicator"); if (ind) res[k + ":ind"] = rd(ind);
        const tab = e.querySelector('[role="tab"], [role="radio"]'); if (tab) res[k + ":tab"] = rd(tab);
        const trk = e.matches(".glass-capsule-track") ? e : e.querySelector(".glass-capsule-track"); if (trk) res[k + ":track"] = rd(trk);
        if (/row/.test(k)) {
            const plate = e.parentElement?.closest(PLATE);
            if (plate) {
                const pb = plate.getBoundingClientRect(), b = e.getBoundingClientRect();
                res[k + ":plate"] = { slot: plate.getAttribute("data-slot") ?? plate.className.slice(0, 40), r: getComputedStyle(plate).borderTopLeftRadius,
                    insetX: Math.round((b.left - pb.left) * 10) / 10, insetY: Math.round((b.top - pb.top) * 10) / 10 };
            }
        }
    }
    const dock = document.querySelector(".glass-dock");
    if (dock) res["dock:root"] = rd(dock);
    return res;
};
const server = await serve(dist);
const base = `http://127.0.0.1:${server.address().port}/`;
const browser = await pw.launch();
const results = [];
try {
    const cells = [];
    const W = ["", "dock", "menu", "popover", "dialog", "sheet"];
    for (const which of W) cells.push({ mode: "plain", which, w: 1440, pointer: "fine", scheme: "light" });
    for (const which of W) cells.push({ mode: "plain", which, w: 390, pointer: "coarse", scheme: "light" });
    for (const which of W) cells.push({ mode: "plain", which, w: 1440, pointer: "fine", scheme: "dark" });
    for (const which of ["", "menu", "dialog", "popover"]) cells.push({ mode: "pill", which, w: 1440, pointer: "fine", scheme: "light" });
    for (const mode of ["s24", "s2"]) for (const which of ["", "menu", "dialog"]) cells.push({ mode, which, w: 1440, pointer: "fine", scheme: "light" });
    cells.push({ mode: "sub", which: "", w: 1440, pointer: "fine", scheme: "light" });
    for (const mode of ["plain", "theme4", "ctl2", "pill"]) for (const which of ["select", "menu"]) cells.push({ mode, which, w: 1440, pointer: "fine", scheme: "light" });
    for (const cell of only ? cells.filter((c) => only.split(",").includes(c.which || "none") && c.mode !== "plain" || (only.split(",").includes(c.which) && c.mode === "plain")) : cells) {
        const extra = cell.pointer === "coarse" ? (engine === "chromium" ? { hasTouch: true, isMobile: true } : { hasTouch: true }) : {};
        const context = await browser.newContext({ viewport: { width: cell.w, height: 900 }, reducedMotion: "reduce", ...extra });
        try {
            const page = await context.newPage();
            const qs = new URLSearchParams({ c: "critic", mode: cell.mode });
            if (cell.which) qs.set("which", cell.which);
            if (cell.scheme === "dark") qs.set("scheme", "dark");
            await page.goto(base + "?" + qs.toString());
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 30000 });
            await page.waitForTimeout(500);
            results.push({ ...cell, m: await page.evaluate(measure) });
        } catch (err) {
            results.push({ ...cell, error: String(err).slice(0, 300) });
        } finally { await context.close(); }
    }
} finally { await browser.close(); server.close(); }
writeFileSync(out, JSON.stringify(results, null, 1));
console.log("wrote", out, results.length, "errors", results.filter((r) => r.error).length);
