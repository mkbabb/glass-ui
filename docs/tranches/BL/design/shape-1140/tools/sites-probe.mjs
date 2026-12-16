// sites-probe.mjs --dist <dir> --engine chromium|webkit --label <name>
// Round 3's corner readings of the sites page (harness/pages/sites.vue) under each site's
// own lines and each line a letter offers (harness/entry.ts, SITE_LINES): the controls at
// 1440 with a fine pointer and at 390 with a coarse one, and one overlay a cell. Writes
// readings/<label>-<engine>.json. One browser a run, a context a cell, each closed in
// `finally`; the static server is closed with the browser. Run under the guard, WebKit
// under `--exclusive webkit`.
import { chromium, webkit } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "./serve.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const opt = { dist: "", engine: "chromium", label: "r3-sites" };
const av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];

const measure = () => {
    const q = (s) => document.querySelector(s);
    const f = (s) => {
        const e = q(s);
        if (!e) return null;
        return e.matches(".field-control") ? e : (e.querySelector(".field-control") ?? e);
    };
    const r = (e) => {
        if (!e) return null;
        const cs = getComputedStyle(e);
        const b = e.getBoundingClientRect();
        const px = (v) => {
            const x = v.split(" ")[0];
            return x.endsWith("%") ? (parseFloat(x) / 100) * Math.min(b.width, b.height) : parseFloat(x);
        };
        // The drawn corner: what the engine paints, a radius clamped to half the shorter side.
        const drawn = Math.min(px(cs.borderTopLeftRadius), Math.min(b.width, b.height) / 2);
        return { tl: cs.borderTopLeftRadius, drawn: Math.round(drawn * 100) / 100, h: Math.round(b.height * 10) / 10, w: Math.round(b.width * 10) / 10 };
    };
    const inset = (row, plate) => {
        if (!row || !plate) return null;
        return Math.round((row.getBoundingClientRect().left - plate.getBoundingClientRect().left) * 10) / 10;
    };
    const menu = q('[data-slot="menu-content"]');
    const cmd = q('[data-k="cmd"]');
    return {
        coarse: matchMedia("(pointer: coarse)").matches,
        btnXs: r(q('[data-k="btn-xs"]')),
        btnSm: r(q('[data-k="btn-sm"]')),
        btnMd: r(q('[data-k="btn-md"]')),
        btnLg: r(q('[data-k="btn-lg"]')),
        btnIcon: r(q('[data-k="btn-icon"]')),
        tgItem: r(q('[data-k="tg"] .toggle-group__item')),
        tab: r(q('[data-k="tabs"] [role="tab"]')),
        indicator: r(q('[data-k="tabs"] .segmented-indicator')),
        input: r(f('[data-k="input"]')),
        textarea: r(f('[data-k="textarea"]')),
        trigger: r(q('[data-k="trigger"]')),
        chip: r(q('[data-k="chip"]')),
        chipPill: r(q('[data-k="chip-pill"]')),
        badge: r(q('[data-k="badge"]')),
        checkbox: r(q('[data-k="checkbox"]')),
        sort: r(q('[data-k="sort"]')),
        well: r(q('[data-k="well"]')),
        card: r(q('[data-k="card"]')),
        cmd: r(cmd),
        cmdRow: r(cmd?.querySelector(".interactive-item")),
        cmdRowInset: inset(cmd?.querySelector(".interactive-item"), cmd),
        dialog: r(q('[data-slot="dialog-content"]')),
        close: r(q('[data-slot="dialog-close"]')),
        sheet: r(q('[data-slot="sheet-content"]')),
        popover: r(q('[data-slot="popover-content"]')),
        popInput: r(f('[data-k="pop-input"]')),
        menu: r(menu),
        menuRow: r(menu?.querySelector(".menu__item")),
        menuRowInset: inset(menu?.querySelector(".menu__item"), menu),
        select: r(q('[data-slot="select-content"]')),
        option: r(q('[data-slot="select-content"] [role="option"]')),
        hint: r(q('[data-slot="tooltip-content"]')),
        toast: r(q('[data-slot="toast"]')),
        dialogClass: q('[data-slot="dialog-content"]')?.className ?? null,
        sheetClass: q('[data-slot="sheet-content"]')?.className ?? null,
    };
};

const cells = [];
const OVERLAYS = ["", "dialog", "sheet", "popover", "menu", "select", "hint", "toast"];
for (const site of ["", "pill", "stadium"]) for (const which of OVERLAYS) cells.push({ site, which, w: 1440, pointer: "fine", scheme: "light" });
for (const site of ["", "pill", "stadium"]) for (const which of ["", "menu", "dialog"]) cells.push({ site, which, w: 390, pointer: "coarse", scheme: "light" });
for (const site of ["kf", "kfs", "tr", "trs", "inv", "invs"]) for (const which of OVERLAYS) cells.push({ site, which, w: 1440, pointer: "fine", scheme: "light" });
for (const site of ["ha", "has"]) for (const which of ["", "dialog", "sheet", "popover", "hint"]) cells.push({ site, which, w: 1440, pointer: "fine", scheme: "light" });
for (const site of ["ha", "has"]) for (const which of ["dialog", "sheet"]) cells.push({ site, which, w: 390, pointer: "coarse", scheme: "light" });
for (const site of ["", "pill"]) for (const which of ["", "menu", "dialog"]) cells.push({ site, which, w: 1440, pointer: "fine", scheme: "dark" });
for (const site of ["has", "trs"]) for (const which of ["dialog", "menu"]) cells.push({ site, which, w: 1440, pointer: "fine", scheme: "dark" });

const server = await serve(resolve(opt.dist));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await { chromium, webkit }[opt.engine].launch();
const results = [];
try {
    for (const cell of cells) {
        const extra = cell.pointer === "coarse" ? (opt.engine === "chromium" ? { hasTouch: true, isMobile: true } : { hasTouch: true }) : {};
        const context = await browser.newContext({
            viewport: { width: cell.w, height: cell.w <= 500 ? 844 : 900 },
            deviceScaleFactor: 2,
            colorScheme: cell.scheme,
            reducedMotion: "reduce",
            ...extra,
        });
        try {
            const page = await context.newPage();
            const qs = new URLSearchParams({ c: "sites" });
            if (cell.which) qs.set("which", cell.which);
            if (cell.site) qs.set("site", cell.site);
            if (cell.scheme === "dark") qs.set("scheme", "dark");
            await page.goto(`${base}/?${qs}`);
            await page.waitForFunction(() => window.__shapeReady === true, null, { timeout: 30000 });
            await page.waitForTimeout(500);
            results.push({ ...cell, m: await page.evaluate(measure) });
        } catch (e) {
            results.push({ ...cell, error: String(e).split("\n")[0].slice(0, 200) });
        } finally {
            await context.close();
        }
    }
} finally {
    await browser.close();
    server.close();
}
mkdirSync(join(HERE, "../readings"), { recursive: true });
const file = join(HERE, "../readings", `${opt.label}-${opt.engine}.json`);
writeFileSync(file, JSON.stringify({ label: opt.label, engine: opt.engine, dist: opt.dist, at: new Date().toString(), results }, null, 1));
console.log(`wrote ${file} (${results.length} cells, ${results.filter((x) => x.error).length} errors)`);
