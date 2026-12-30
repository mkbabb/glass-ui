// Where the focus stands on each Tab in an open sheet.
import { open, wait, BUILD } from "./lib.mjs";
const { cell, done } = await open();
const D = { w: 1440, h: 900 };
for (const key of ["Tab", "Alt+Tab", "Shift+Tab"]) await cell(`tab ${key}`, { scene: "sheet", opts: { detents: [0.4, 0.85], detent: 0.4, body: "one", foot: true }, ...D }, async (p) => {
    await p.evaluate(() => w.set("open", true)); await wait(p, 900); const seen = [];
    const who = () => p.evaluate(() => { const e = document.activeElement; return `${e.tagName}.${e.dataset.slot ?? e.id ?? ""}|${(e.textContent ?? "").trim().slice(0, 12)}|${!!e.closest('[data-slot="sheet-content"]')}`; });
    seen.push(await who()); for (let i = 0; i < 6; i++) { await p.keyboard.press(key); seen.push(await who()); }
    console.log(BUILD, key, JSON.stringify(seen)); return { pass: true }; });
await done("tab");
