// letter.mjs: what value.js's own two e2e tests read, on a tile group shaped as its letter writes it. Chromium.
import { createRequire } from "node:module"; import { serve } from "./serve.mjs";
const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tile-minor/trees/crit2"; const pw = createRequire(`${T}/package.json`)("playwright"); const s = await serve(`${T}/dist-c-pcure`), b = await pw.chromium.launch();
try { const c = await b.newContext({ viewport: { width: 1440, height: 900 } }); try { const p = await c.newPage(); await p.goto(`http://127.0.0.1:${s.address().port}/`); await p.waitForFunction(() => window.__ready);
 console.log("shadow", await p.evaluate(() => [...document.querySelectorAll('[data-s="curves"] button')].slice(0, 2).map((e) => getComputedStyle(e).boxShadow)));
 for (const r of ["group", "radiogroup"]) console.log(r, await p.getByRole(r, { name: "Curves" }).count()); for (const r of ["button", "radio"]) console.log(r, await p.locator('[data-s="curves"]').getByRole(r, { name: "ease-in-sine" }).count());
} finally { await c.close(); } } finally { await b.close(); s.close(); }
