// What a press beside a live Sheet does, event by event. node trace.mjs [webkit] --build=<name> [--focus]
import { open, wait } from "./lib.mjs";
const { cell, browser } = await open();
for (const [from, scene, opts, host, spot] of [["dialog", "dialog", { inner: "live" }, "dlg", "dlghead"], ["figure", "ec", { inner: "live" }, "ec", "fig"], ["page", "sheet", { modal: false }, null, "besidebtn"]])
    await cell(`trace ${from}`, { scene, opts }, async (page) => {
        if (host) { await page.evaluate((k) => w.set(k, true), host); await wait(page, 900); }
        await page.evaluate(() => {
            window.log = []; const t0 = performance.now();
            const say = (t) => (e) => log.push(`${Math.round(performance.now() - t0)} ${t}${e.type} ${e.target?.dataset?.p ?? e.target?.tagName ?? "doc"}${e.relatedTarget ? ` from ${e.relatedTarget.dataset?.p}` : ""}${e.defaultPrevented ? " prevented" : ""} open=${w.state().sheet}`);
            for (const t of ["pointerdown", "mousedown", "click", "focusin", "focusout", "dismissableLayer.pointerDownOutside", "dismissableLayer.focusOutside"]) document.addEventListener(t, say(""), true);
            const set = EventTarget.prototype.dispatchEvent; EventTarget.prototype.dispatchEvent = function (e) { if (e.type.startsWith("dismissable")) { const r = set.call(this, e); log.push(`   sent ${e.type} at ${this.dataset?.p ?? this.tagName} prevented=${e.defaultPrevented} open=${w.state().sheet}`); return r; } return set.call(this, e); };
        });
        await page.click('[data-p="sheett"]'); await wait(page, 900); await page.evaluate(() => log.push("-- press"));
        const [x, y] = await page.evaluate((s) => { const b = w.box(s); return [b.l + 8, b.b - 2]; }, spot); await page.mouse.click(x, y); await wait(page, 700);
        const log = await page.evaluate(() => log); console.log(`== ${from}\n${log.join("\n")}`); return { pass: true, sheet: await page.evaluate(() => w.state().sheet) };
    });
await browser.close();
