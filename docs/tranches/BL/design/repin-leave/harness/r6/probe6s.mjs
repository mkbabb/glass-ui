// probe6s.mjs (repin-leave round 6): the round-5 critic's probe5s.mjs on harness/r6/app,
// with the same cells on a ContextMenu (s=ctxsub): opened by a contextmenu event on the
// focused button (as the ContextMenu key does), ArrowDown twice to Export, or, for
// `mouse`, by a right click. Green there: focus ends where it was at the open (reka's
// focus scope returns it there on 11.1.1), one pick. `open` is that node.
//
// The round-5 critic's notes:
//
//   sub  a DropdownMenu with an Export sub-menu (s=menusub), non-modal (glass's default)
//        and modal. Open the root from the focused trigger with Enter, ArrowDown to
//        Export, ArrowRight into the sub-menu, then pick its first row:
//          key   Enter on the row; every frame for 900 ms, where focus is; then where it
//                ends. Green: focus ends on the trigger, one pick.
//          twin  the same, then Enter 60 ms after the pick. Green: one pick, and focus on
//                the trigger or in a reopened root.
//          mouse the root opened with a click, Export hovered, the row clicked. Green:
//                focus ends on the trigger, one pick.
//        On 11.1.1 reka's root menu returns focus to its trigger at its unmount.
//
//   node probe5s.mjs <chromium|webkit> <port> <out.jsonl> sub
//
// One browser per run, a new context per cell, each closed in finally.
import { chromium, webkit } from "playwright";
import { appendFileSync, writeFileSync } from "node:fs";

const [engine, port, out, suite] = process.argv.slice(2);
const DESK = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const SCHEMES = process.env.SCHEMES ? process.env.SCHEMES.split(",") : ["light", "dark"];
const MOTIONS = process.env.MOTIONS ? process.env.MOTIONS.split(",") : ["no-preference", "reduce"];
const ONLY = process.env.ONLY ? process.env.ONLY.split(",") : null;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function cells() {
    const list = [];
    for (const scheme of SCHEMES)
        for (const motion of MOTIONS)
            for (const fam of ["menu", "ctx"])
                for (const modal of ["0", "1"])
                    for (const how of ["key", "twin", "mouse"])
                        list.push({ scheme, motion, id: `${fam === "ctx" ? "ctxsub" : "sub"}-${how}-${modal === "1" ? "modal" : "nonmodal"}`, q: `s=${fam}sub&modal=${modal}`, how, ctx: fam === "ctx" });
    return list.filter((c) => !ONLY || ONLY.some((o) => c.id.includes(o)));
}

// Every frame for `ms`: where focus is, the root and the sub plates' states.
function sample(ms) {
    return new Promise((done) => {
        const trig = document.querySelector('[data-testid="trigger"]');
        const t0 = performance.now();
        const rows = [];
        const step = () => {
            const a = document.activeElement;
            const root = document.querySelector('[data-slot="menu-content"]');
            const sub = document.querySelector('[data-slot="menu-sub-content"]');
            rows.push({
                t: Math.round(performance.now() - t0),
                root: root?.getAttribute("data-state") ?? "-",
                sub: sub?.getAttribute("data-state") ?? "-",
                focus:
                    a === trig ? "trigger" : a === document.body ? "body" : sub?.contains(a) ? "sub:" + (a.textContent ?? "").trim() : root?.contains(a) ? "root:" + (a.textContent ?? "").trim() : "other",
            });
            if (performance.now() - t0 > ms) return done(rows);
            requestAnimationFrame(step);
        };
        step();
    });
}

async function sub(page, c) {
    const t = page.locator('[data-testid="trigger"]');
    let open = "trigger";
    if (c.ctx) {
        const tb = await t.boundingBox();
        if (c.how === "mouse") await page.mouse.click(tb.x + 20, tb.y + 10, { button: "right" });
        else {
            await page.focus('[data-testid="trigger"]');
            await page.evaluate(() => {
                const el = document.querySelector('[data-testid="trigger"]');
                const r = el.getBoundingClientRect();
                el.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, button: 2, clientX: r.x + 20, clientY: r.y + 10 }));
            });
        }
        open = await page.evaluate(() => {
            const f = window.__c2.focus.filter((x) => !/^(div|button):menu|menuitem/.test(x.who) && x.who !== "subtrigger");
            return f.length ? f[f.length - 1].who : "body";
        });
        await page.waitForSelector('[data-slot="menu-content"][data-state="open"]', { timeout: 5000 });
        await sleep(300);
        if (c.how === "mouse") {
            const sb = await page.locator('[data-testid="subtrigger"]').boundingBox();
            await page.mouse.move(sb.x + 10, sb.y + sb.height / 2);
            await page.mouse.move(sb.x + sb.width / 2, sb.y + sb.height / 2, { steps: 4 });
        } else {
            await page.keyboard.press("ArrowDown");
            await sleep(80);
            await page.keyboard.press("ArrowDown");
            await sleep(80);
            await page.keyboard.press("ArrowRight");
        }
        await page.waitForSelector('[data-slot="menu-sub-content"][data-state="open"]', { timeout: 5000 });
        await sleep(300);
    } else if (c.how === "mouse") {
        const tb = await t.boundingBox();
        await page.mouse.click(tb.x + tb.width / 2, tb.y + tb.height / 2);
        await page.waitForSelector('[data-slot="menu-content"][data-state="open"]', { timeout: 5000 });
        await sleep(300);
        const sb = await page.locator('[data-testid="subtrigger"]').boundingBox();
        await page.mouse.move(sb.x + 10, sb.y + sb.height / 2);
        await page.mouse.move(sb.x + sb.width / 2, sb.y + sb.height / 2, { steps: 4 });
        await page.waitForSelector('[data-slot="menu-sub-content"][data-state="open"]', { timeout: 5000 });
        await sleep(300);
    } else {
        await page.focus('[data-testid="trigger"]');
        await page.keyboard.press("Enter");
        await page.waitForSelector('[data-slot="menu-content"][data-state="open"]', { timeout: 5000 });
        await sleep(300);
        await page.keyboard.press("ArrowDown");
        await sleep(80);
        await page.keyboard.press("ArrowRight");
        await page.waitForSelector('[data-slot="menu-sub-content"][data-state="open"]', { timeout: 5000 });
        await sleep(300);
    }
    const before = await page.evaluate(() => (document.activeElement?.textContent ?? "").trim());
    const run = page.evaluate(sample, 900);
    if (c.how === "mouse") {
        const rb = await page.locator('[data-testid="sub-PNG"]').boundingBox();
        await page.mouse.move(rb.x + rb.width / 2, rb.y + rb.height / 2, { steps: 3 });
        await sleep(60);
        await page.mouse.click(rb.x + rb.width / 2, rb.y + rb.height / 2);
    } else {
        await page.keyboard.press("Enter");
        if (c.how === "twin") {
            await sleep(60);
            await page.keyboard.press("Enter");
        }
    }
    const rows = await run;
    await sleep(300);
    const end = await page.evaluate(() => {
        const a = document.activeElement;
        return {
            focus: a?.getAttribute("data-testid") ?? (a === document.body ? "body" : `${a?.tagName}:${(a?.textContent ?? "").trim().slice(0, 10)}`),
            root: document.querySelector('[data-slot="menu-content"]')?.getAttribute("data-state") ?? "-",
            picks: window.__c2.picks,
        };
    });
    const trace = [];
    for (const r of rows) {
        const k = `${r.root}/${r.sub}:${r.focus}`;
        if (trace[trace.length - 1]?.k !== k) trace.push({ k, t: r.t });
    }
    const onePick = end.picks.length === 1 && end.picks[0] === "PNG";
    const focusOk = end.focus === (c.ctx ? open : "trigger") || (c.how === "twin" && end.root === "open");
    return { open, before, trace: trace.map((x) => `${x.t}:${x.k}`), end, green: before.includes("PNG") || c.how === "mouse" ? onePick && focusOk : null };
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
                const r = await Promise.race([sub(page, c), sleep(30000).then(() => ({ hung: true }))]);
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
if (suite === "sub") main();
else console.error("suite: sub");
