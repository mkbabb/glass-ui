// probe.mjs <engine> <dist> <out.json>: corner readings of the critic page.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import { serve } from "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140/tools/serve.mjs";
const [engine, dist, out] = process.argv.slice(2);
const server = await serve(dist);
const base = `http://127.0.0.1:${server.address().port}/`;
const pw = { chromium, webkit }[engine];
const browser = await pw.launch();
const results = [];
const measure = () => {
    const q = (s) => document.querySelector(s);
    const f = (s) => { const e = q(s); if (!e) return null; return e.matches(".field-control") ? e : e.querySelector(".field-control") ?? e; };
    const r = (e, pseudo) => {
        if (!e) return null;
        const cs = getComputedStyle(e, pseudo);
        const b = e.getBoundingClientRect();
        return { tl: cs.borderTopLeftRadius, br: cs.borderBottomRightRadius, h: Math.round(b.height * 10) / 10, w: Math.round(b.width * 10) / 10 };
    };
    return {
        coarse: matchMedia("(pointer: coarse)").matches,
        btnXs: r(q('[data-k="btn-xs"]')), btnSm: r(q('[data-k="btn-sm"]')), btnMd: r(q('[data-k="btn-md"]')), btnLg: r(q('[data-k="btn-lg"]')), btnIcon: r(q('[data-k="btn-icon"]')),
        tgItem: r(q('[data-k="tg"] .toggle-group__item')),
        tab: r(q('[data-k="tabs"] [role="tab"]')), indicator: r(q('[data-k="tabs"] .segmented-indicator')),
        input: r(f('[data-k="input"]')), textarea: r(f('[data-k="textarea"]')), trigger: r(q('[data-k="trigger"]')),
        chip: r(q('[data-k="chip"]')), badge: r(q('[data-k="badge"]')), checkbox: r(q('[data-k="checkbox"]')),
        sort: r(q('[data-k="sort"]')), well: r(q('[data-k="well"]')), card: r(q('[data-k="card"]')),
        dialog: r(q('[data-slot="dialog-content"]')), close: r(q('[data-slot="dialog-close"]')), closeBefore: r(q('[data-slot="dialog-close"]'), "::before"),
        sheet: r(q('[data-slot="sheet-content"]')),
        popover: r(q('[data-slot="popover-content"]')), popInput: r(f('[data-k="pop-input"]')),
        menu: r(q('[data-slot="menu-content"]')), menuRow: r(q(".menu__item")),
        select: r(q('[data-slot="select-content"]')), option: r(q('[data-slot="select-content"] [role="option"]')),
        hint: r(q('[data-slot="tooltip-content"]')), toast: r(q('[data-slot="toast"]')),
        dialogClass: q('[data-slot="dialog-content"]')?.className ?? null, dialogCtx: q('[data-slot="dialog-content"]') ? getComputedStyle(q('[data-slot="dialog-content"]')).getPropertyValue("--radius-ctx") : null, dialogInline: q('[data-slot="dialog-content"]')?.getAttribute("style") ?? null,
    };
};
try {
    const cells = [];
    for (const mode of ["plain", "pill"]) for (const which of ["", "dialog", "menu"]) cells.push({ mode, which, w: 1440, pointer: "fine" });
    for (const which of ["dialog", "sheet"]) cells.push({ mode: "ha", which, w: 1440, pointer: "fine" });
    for (const mode of ["plain", "pill"]) cells.push({ mode, which: "", w: 390, pointer: "coarse" });
    for (const cell of cells) {
        const extra = cell.pointer === "coarse" ? (engine === "chromium" ? { hasTouch: true, isMobile: true } : { hasTouch: true }) : {};
        const context = await browser.newContext({ viewport: { width: cell.w, height: 900 }, reducedMotion: "reduce", ...extra });
        try {
            const page = await context.newPage();
            const qs = new URLSearchParams({ c: "critic", scheme: "dark" });
            if (cell.which) qs.set("which", cell.which);
            if (cell.mode !== "plain") qs.set(cell.mode, "1");
            await page.goto(base + "?" + qs.toString());
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 30000 });
            await page.waitForTimeout(500);
            results.push({ ...cell, dark: await page.evaluate(() => document.documentElement.classList.contains("dark")), m: await page.evaluate(measure) });
        } finally { await context.close(); }
    }
} finally { await browser.close(); server.close(); }
writeFileSync(out, JSON.stringify(results, null, 1));
console.log("wrote", out, results.length);
