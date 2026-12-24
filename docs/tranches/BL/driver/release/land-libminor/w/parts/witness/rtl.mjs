// A page read from the right is the same page mirrored: every part's box, and what the
// arrows, the snap and the presses do.
import { boxes, matrix, run } from "./lib.mjs";
const SCENES = ["parts", "fields", "hit", "dialog", "sheet", "popover", "menu", "options", "more", "rim", "snap", "turn"];
// Inside these the axis is time or space, not reading, or the digits read left to right.
const PHYSICAL = /slider-label|glass-hit|easing-/;
const mirror = (a, b, W) => { const off = []; if (a.length !== b.length) return [`count ${a.length} ${b.length}`]; a.forEach((x, i) => { const y = b[i]; if (PHYSICAL.test(x.k) || !x.shown) return; const d = Math.max(Math.abs(W - x.x - x.w - y.x), Math.abs(x.y - y.y), Math.abs(x.w - y.w), Math.abs(x.h - y.h)); if (d > 1.1) off.push(`${x.k} want x ${(W - x.x - x.w).toFixed(1)} got ${y.x.toFixed(1)} y ${x.y.toFixed(1)}/${y.y.toFixed(1)} w ${x.w.toFixed(1)}/${y.w.toFixed(1)}`); }); return off; };
const state = (page) => page.$eval("[data-p=state]", (e) => JSON.parse(e.textContent));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await run("rtl", matrix((o, id) => o.theme === "dark" ? [] : [
    ...SCENES.filter((s) => s !== "fields" || o.w > 900).map((s) => [`mirror ${s} ${id}`, o, async (_, open) => { const a = await open(`s=${s}`), A = await boxes(a), b = await open(`s=${s}&dir=rtl`), B = await boxes(b); const W = await a.evaluate(() => document.documentElement.clientWidth); const off = mirror(A, B, W); return [off.length === 0, { n: A.length, off: off.length, first: off.slice(0, 12) }]; }]),
    [`arrows ${id}`, { ...o, q: "s=parts&dir=rtl" }, async (page) => {
        const d = {}; const press = async (sel, key) => { await page.focus(sel); await page.keyboard.press(key); await wait(400); };
        await press("[data-p=tabs] [data-active]", "ArrowLeft"); d.tab = (await state(page)).tab;
        await press("[data-p=dots] button[data-active]", "ArrowLeft"); d.dot = (await state(page)).dot;
        await press("[data-p=slider] [role=slider]", "ArrowLeft"); d.level = (await state(page)).level[0];
        await page.focus("[data-p=timeline] button"); await page.keyboard.press("Home"); await page.keyboard.press("ArrowLeft"); d.mark = await page.evaluate(() => [...document.querySelectorAll("[data-p=timeline] button")].indexOf(document.activeElement));
        await page.focus("[data-p=sortable] button"); await page.keyboard.press("Enter"); await page.keyboard.press("ArrowLeft"); await page.keyboard.press("Enter"); await wait(500); d.rows = (await state(page)).rows;
        const next = "[data-slot=carousel-pager-next]"; await page.click(next); await wait(900); d.slide = (await state(page)).slide; d.left = await page.$eval(".carousel-strip", (e) => Math.round(e.scrollLeft)); d.pitch = await page.$$eval(".carousel-item", (e) => Math.round(e[0].getBoundingClientRect().left - e[1].getBoundingClientRect().left));
        await page.click(next); await page.waitForTimeout(700); await page.click(next); await wait(900); d.last = (await state(page)).slide;
        d.chevron = await page.$eval(`${next} svg`, (e) => getComputedStyle(e).scale);
        d.dir = await page.$$eval("[data-p=radio], [data-p=accordion], [data-p=slider], [data-p=command]", (e) => e.map((x) => getComputedStyle(x).direction));
        return [d.tab === "b" && d.dot === 2 && d.level === 41 && d.mark === 1 && d.rows === "bac" && d.slide === 1 && d.last === 3 && d.chevron.startsWith("-1") && d.dir.every((x) => x === "rtl"), d];
    }],
    [`worm ${id}`, { ...o, q: "s=parts&dir=rtl" }, async (page) => { const d = await page.evaluate(() => { const at = (e) => { const r = e.getBoundingClientRect(); return r.x + r.width / 2; }; return [...document.querySelectorAll("[data-p=dots], [data-p=dots-many]")].map((r) => ({ dot: at(r.querySelector("button[data-active]")), worm: at(r.querySelector(".goo-body")), w: r.querySelector(".goo-body").getBoundingClientRect().width })); }); return [d.every((x) => Math.abs(x.dot - x.worm) < 1), d]; }],
    [`deck ${id}`, o, async (_, open) => {
        const d = {}; for (const reg of ["snap", "turn"]) for (const dir of ["ltr", "rtl"]) {
            const page = await open(`s=${reg}&dir=${dir}`); const at = () => page.evaluate(() => window.deck.index.value); const box = () => page.$$eval(".deck-slide", (e) => { const P = document.querySelector(".deck-stage").getBoundingClientRect(); return e.map((x) => { const r = x.getBoundingClientRect(); return [Math.round(r.x - P.x), Math.round(P.right - r.right)]; }); });
            await page.evaluate(() => window.deck.next()); await wait(1300); const k = `${reg} ${dir}`; d[k] = { next: await at(), box: await box(), left: await page.$eval(".deck-strip", (e) => Math.round(e.scrollLeft)) };
            if (reg === "turn") { const b = await page.locator("[data-p=deck]").boundingBox(), y = b.y + b.height / 2, to = dir === "ltr" ? -120 : 120; await page.mouse.move(b.x + 170, y); await page.mouse.down(); await page.mouse.move(b.x + 170 + to, y, { steps: 4 }); await page.mouse.up(); d[k].swiped = await at(); }
        }
        const flip = (a, b) => a.every(([l, r], i) => Math.abs(l - b[i][1]) <= 1 && Math.abs(r - b[i][0]) <= 1);
        return [Object.values(d).every((x) => x.next === 1 && (x.swiped ?? 2) === 2) && flip(d["snap ltr"].box, d["snap rtl"].box) && flip(d["turn ltr"].box, d["turn rtl"].box) && d["snap rtl"].left === -d["snap ltr"].left && d["snap ltr"].left > 300, d];
    }],
    [`submenu ${id}`, o, async (_, open) => { const at = async (dir, key) => { const page = await open(`s=menu&dir=${dir}`); await page.focus(".menu__sub-trigger"); await page.keyboard.press(key); await wait(500); return page.evaluate(() => { const s = document.querySelector("[data-p=sub]"), b = s?.getBoundingClientRect(); return s && { left: b.left, right: b.right, W: document.documentElement.clientWidth, chevron: getComputedStyle(document.querySelector(".menu__sub-chevron")).scale }; }); }; const l = await at("ltr", "ArrowRight"), r = await at("rtl", "ArrowLeft"); return [!!l && !!r && r.chevron.startsWith("-1") && Math.abs(l.W - l.right - r.left) < 1.1, { l, r }]; }],
    [`turns ${id}`, { ...o, q: "s=parts" }, async (page, open) => { const W = await page.evaluate(() => document.documentElement.clientWidth); const A = await boxes(page); await page.evaluate(() => (document.documentElement.dir = "rtl")); await wait(700); const off = mirror(A, await boxes(page), W); return [off.length === 0, { off: off.length, first: off.slice(0, 8) }]; }],
]));
