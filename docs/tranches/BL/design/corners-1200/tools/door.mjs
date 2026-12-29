// door.mjs <trees/dist-label>: what the overlay pages hold before and after a press on the stage's trigger. A debugging read for the `open` cell.
import { createRequire } from "node:module";
import { serve } from "./serve.mjs";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json")("playwright");
const s = await serve(process.argv[2]), b = await pw.chromium.launch();
try {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
    try {
        const p = await c.newPage();
        for (const x of ["dialog", "sheet", "popover", "dropdown-menu"]) {
            await p.goto(`http://127.0.0.1:${s.address().port}/containers/${x}`); await p.waitForTimeout(900);
            const read = () => p.evaluate(() => [...document.querySelectorAll("[data-slot$=-content],[data-slot=menu-sub-content]")].map((e) => [e.dataset.slot, Math.round(e.getBoundingClientRect().width)].join()).join(" "));
            console.log(x, "| before", await read(), "| doors", await p.evaluate(() => [...document.querySelectorAll("[aria-haspopup]")].map((e) => `${e.textContent.trim().slice(0, 14)}:${!!e.closest(".glass-dock")}`).join(" ")));
            await p.locator(`${{ dialog: ".dialog-stage", sheet: ".sheet-stage", popover: ".popover-stage", "dropdown-menu": ".menu-stage" }[x]} button`).first().click({ timeout: 3000 }).catch((e) => console.log(String(e).slice(0, 300)));
            await p.waitForTimeout(900); console.log("  after", await read());
        }
    } finally { await c.close(); }
} finally { await b.close(); s.close(); }
