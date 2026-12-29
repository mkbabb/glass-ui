// contrast.mjs [engine]: an invalid control that is also chosen, under more contrast, on the built accessibility.css of trees/t: the edge it draws.
import { createRequire } from "node:module"; import { readFileSync } from "node:fs"; import { dirname, join } from "node:path"; import { fileURLToPath } from "node:url";
const L = join(dirname(fileURLToPath(import.meta.url)), ".."); const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json")("playwright");
const e = process.argv[2] ?? "chromium", b = await pw[e].launch();
try { for (const t of ["t"]) for (const colorScheme of ["light", "dark"]) { const c = await b.newContext({ contrast: "more", colorScheme }); try { const p = await c.newPage();
  const css = readFileSync(join(L, "trees", t, "dist/styles/accessibility.css"), "utf8").replace(/@import[^;]*;/g, "");
  await p.setContent(`<!doctype html><style>:root{--destructive:rgb(200,0,0)} button{color:rgb(1,2,3);border:1px solid gray}${css}</style><button id=a aria-invalid=true aria-pressed=true>x</button><button id=b aria-pressed=true>x</button><button id=c data-state=on class=glass-chip__toggle>x</button><button id=d class=glass-menu-row aria-checked=true>x</button>`);
  console.log(e, t, colorScheme, JSON.stringify(await p.evaluate(() => ["a", "b", "c", "d"].map((i) => { const s = getComputedStyle(document.getElementById(i)); return i + " " + s.borderTopWidth + " " + s.borderTopColor; })))); } finally { await c.close(); } } } finally { await b.close(); }
