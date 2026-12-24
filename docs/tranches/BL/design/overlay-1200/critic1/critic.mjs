// Critic's cells over the lane's own built page (trees/out/cure, trees/out/base).
import { open, wait } from "../witness/lib.mjs";
const { cell, browser } = await open();
const set = (p, k) => p.evaluate((k) => w.set(k, true), k);
await cell("letter: a fixed layer given popover=manual and shown stands over the Dialog and is seen", { scene: "dialog", site: ".r-morph--top{position:fixed;inset:0;z-index:calc(var(--z-modal,140) + 1);pointer-events:none;overflow:hidden}.r-ghost{position:absolute;left:0;top:0;width:200px;height:100px;background:rgb(255,0,0)}" }, async (p) => {
    await set(p, "dlg"); await wait(p, 700);
    const r = await p.evaluate(() => { const l = document.createElement("div"); l.className = "r-morph--top"; l.setAttribute("popover", "manual"); l.innerHTML = '<div class="r-ghost" style="transform:translate(620px,400px)"></div>'; document.body.append(l); l.showPopover(); const c = getComputedStyle(l), b = l.getBoundingClientRect(); return { layer: [b.left, b.top, b.width, b.height], bg: c.backgroundColor, border: c.borderTopWidth, margin: c.marginLeft }; });
    return { pass: r.layer[2] === 1440 && /, 0\)|transparent/.test(r.bg), ...r }; });
await cell("root full screen: a Popover's plate is under body", { scene: "parts" }, async (p) => {
    await p.evaluate(() => addEventListener("click", () => document.documentElement.requestFullscreen(), { once: true })); await p.mouse.click(700, 860); await wait(p, 700);
    await set(p, "pop"); await wait(p, 700); const r = await p.evaluate(() => ({ fs: document.fullscreenElement?.tagName, inBody: document.body.contains(w.q("pop")), font: getComputedStyle(w.q("pop")).fontFamily.slice(0, 40), body: getComputedStyle(document.body).fontFamily.slice(0, 40) })); return { pass: r.inBody, ...r }; });
await cell("a live Sheet opened from a native popover is seen", { scene: "sheet", opts: { modal: false } }, async (p) => {
    await p.evaluate(() => { const a = w.q("app"); a.setAttribute("popover", "manual"); a.style.cssText = "inset:0;width:auto;height:auto;margin:0"; a.showPopover(); }); await p.click('[data-p="sheett"]'); await wait(p, 800);
    const r = await p.evaluate(() => ({ hit: w.hit("sheet"), open: w.state().sheet })); return { pass: r.hit === "sheet", ...r }; });
await cell("a tall Dialog keeps its close button in view when scrolled", { scene: "dialog", opts: { tall: true } }, async (p) => {
    await set(p, "dlg"); await wait(p, 700); const r = await p.evaluate(() => { const d = w.q("dlg"); d.scrollTop = 1e5; const x = d.querySelector('[data-slot="dialog-close"]').getBoundingClientRect(), b = d.getBoundingClientRect(); return { x: x.top, top: b.top }; }); return { pass: r.x >= r.top, ...r }; });
await browser.close();
