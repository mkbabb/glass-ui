// probe5c.mjs (repin-leave, the round-5 critic): one suite on critic5/app's page.
//
//   dlghide  a surface whose pick opens a modal Dialog: a modal menu, a non-modal menu,
//            a ContextMenu and a Select, picked from the keyboard (Enter) and, for the
//            menus, with the mouse. Every frame from the pick for 900 ms: is the Dialog
//            open, is the page's field (outside the Dialog, beside the trigger) under
//            aria-hidden="true", is the trigger, and where focus is. Then Escape closes the
//            Dialog; 900 ms later, where focus ends and whether anything is left hidden.
//            Green: on every frame with the Dialog open, the field is hidden; the Dialog
//            holds focus; after its close nothing of the page stays hidden.
//
//   node probe5c.mjs <chromium|webkit> <port> <out.jsonl> dlghide
//
// One browser per run, a new context per cell, each closed in finally.
import { chromium, webkit } from "playwright";
import { appendFileSync, writeFileSync } from "node:fs";

const [engine, port, out, suite] = process.argv.slice(2);
const DESK = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const SCHEMES = process.env.SCHEMES ? process.env.SCHEMES.split(",") : ["light", "dark"];
const MOTIONS = process.env.MOTIONS ? process.env.MOTIONS.split(",") : ["no-preference", "reduce"];
const ONLY = process.env.ONLY ? process.env.ONLY.split(",") : null;
const SLOT = { select: '[data-slot="select-content"]', menu: '[data-slot="menu-content"]' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function cells() {
    const list = [];
    for (const scheme of SCHEMES)
        for (const motion of MOTIONS) {
            const b = { scheme, motion };
            list.push({ ...b, id: "dlghide-menu-modal-key", q: "s=menudialog&modal=1", k: "menu", how: "key" });
            list.push({ ...b, id: "dlghide-menu-modal-mouse", q: "s=menudialog&modal=1", k: "menu", how: "mouse" });
            list.push({ ...b, id: "dlghide-menu-key", q: "s=menudialog&modal=0", k: "menu", how: "key" });
            list.push({ ...b, id: "dlghide-menu-mouse", q: "s=menudialog&modal=0", k: "menu", how: "mouse" });
            list.push({ ...b, id: "dlghide-ctx-key", q: "s=ctxdialog", k: "menu", how: "ctx" });
            list.push({ ...b, id: "dlghide-select-key", q: "s=seldialog", k: "select", how: "key" });
        }
    const SKIP = process.env.SKIP ? process.env.SKIP.split(",") : [];
    return list.filter((c) => (!ONLY || ONLY.some((o) => c.id.includes(o))) && !SKIP.includes(c.id));
}

// Every frame for `ms`: the Dialog, the field and the trigger against aria-hidden, focus.
function sample(ms) {
    return new Promise((done) => {
        const trig = document.querySelector('[data-testid="trigger"]');
        const field = document.querySelector('[data-testid="field"]');
        const t0 = performance.now();
        const rows = [];
        const step = () => {
            const a = document.activeElement;
            const dlg = document.querySelector('[role="dialog"][data-state="open"]');
            rows.push({
                t: Math.round(performance.now() - t0),
                dlg: !!dlg,
                field: !!field.closest('[aria-hidden="true"]'),
                trig: !!trig.closest('[aria-hidden="true"]'),
                focus: a === trig ? "trigger" : a === document.body ? "body" : dlg?.contains(a) ? "dialog" : a?.closest('[role="menu"],[role="listbox"]') ? "plate" : "other",
            });
            if (performance.now() - t0 > ms) return done(rows);
            requestAnimationFrame(step);
        };
        step();
    });
}

async function dlghide(page, c) {
    const t = page.locator('[data-testid="trigger"]');
    if (c.how === "mouse") {
        const tb = await t.boundingBox();
        await page.mouse.click(tb.x + tb.width / 2, tb.y + tb.height / 2);
    } else if (c.how === "ctx") {
        await page.focus('[data-testid="trigger"]');
        await page.evaluate(() => {
            const el = document.querySelector('[data-testid="trigger"]');
            const r = el.getBoundingClientRect();
            el.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, button: 2, clientX: r.x + 20, clientY: r.y + 10 }));
        });
    } else {
        await page.focus('[data-testid="trigger"]');
        await page.keyboard.press("Enter");
    }
    await page.waitForSelector(`${SLOT[c.k]}[data-state="open"]`, { timeout: 5000 });
    await sleep(350);
    const before = await page.evaluate(() => ({
        field: !!document.querySelector('[data-testid="field"]').closest('[aria-hidden="true"]'),
        active: document.activeElement?.getAttribute("role") ?? document.activeElement?.tagName,
    }));
    const run = page.evaluate(sample, 900);
    if (c.how === "mouse") {
        const rb = await page.locator('[data-testid="delete"]').boundingBox();
        await page.mouse.click(rb.x + rb.width / 2, rb.y + rb.height / 2);
    } else {
        // The menus open on their first row (ctx on the plate: one ArrowDown); the Select on
        // its value, so one ArrowDown picks the next.
        if (c.how === "ctx" || c.k === "select") await page.keyboard.press("ArrowDown");
        await sleep(60);
        await page.keyboard.press("Enter");
    }
    const rows = await run;
    const open = rows.filter((r) => r.dlg);
    const shown = open.filter((r) => !r.field);
    const mid = await page.evaluate(() => {
        const a = document.activeElement;
        return {
            dialogOpen: !!document.querySelector('[role="dialog"][data-state="open"]'),
            focusInDialog: !!document.querySelector('[role="dialog"]')?.contains(a),
            field: !!document.querySelector('[data-testid="field"]').closest('[aria-hidden="true"]'),
            hiddenNodes: [...document.querySelectorAll('body > [aria-hidden="true"]')].map((n) => n.id || n.getAttribute("data-slot") || n.tagName),
        };
    });
    await page.keyboard.press("Escape");
    await sleep(900);
    const end = await page.evaluate(() => {
        const a = document.activeElement;
        return {
            dialogOpen: !!document.querySelector('[role="dialog"][data-state="open"]'),
            focus: a?.getAttribute("data-testid") ?? (a === document.body ? "body" : a?.tagName),
            leftHidden: [...document.querySelectorAll('[aria-hidden="true"][data-aria-hidden], [data-aria-hidden]')].length,
            field: !!document.querySelector('[data-testid="field"]').closest('[aria-hidden="true"]'),
        };
    });
    return {
        before,
        openFrames: open.length,
        fieldShownFrames: shown.length,
        firstShownAt: shown[0]?.t ?? null,
        trace: [...new Set(rows.map((r) => `${r.dlg ? "D" : "-"}${r.field ? "h" : "S"}${r.trig ? "h" : "S"}:${r.focus}`))],
        mid,
        end,
        green: open.length > 0 && shown.length === 0 && mid.field && mid.focusInDialog && !end.field && end.leftHidden === 0,
    };
}

async function main() {
    const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
    writeFileSync(out, "");
    try {
        for (const c of cells()) {
            const ctx = await browser.newContext({ ...DESK, colorScheme: c.scheme, reducedMotion: c.motion });
            try {
                const page = await ctx.newPage();
                page.setDefaultTimeout(12000);
                await page.goto(`http://127.0.0.1:${port}/?rl=1&c3=1&${c.q}`);
                await page.waitForFunction(() => window.__rlReady === true, null, { timeout: 30000 });
                const r = await Promise.race([dlghide(page, c), sleep(30000).then(() => ({ hung: true }))]);
                appendFileSync(out, JSON.stringify({ ...c, ...r }) + "\n");
            } catch (e) {
                appendFileSync(out, JSON.stringify({ ...c, error: String(e).slice(0, 300) }) + "\n");
            } finally {
                await ctx.close();
            }
        }
    } finally {
        await browser.close();
    }
}
if (suite === "dlghide") main();
else console.error("suite: dlghide");
