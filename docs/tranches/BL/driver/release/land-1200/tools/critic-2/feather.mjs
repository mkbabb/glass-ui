// feather.mjs <chromium|webkit>: the documented way to take a feather off a landed edge, read a frame at a time as the port leaves the edge.
// Sheets: 11.5.0's and the head's recipe from source; `eased` is the head's with the two widths added to the recipe's own transition.
import { createRequire } from "node:module"; import { readFileSync } from "node:fs"; import { dirname, join } from "node:path"; import { fileURLToPath } from "node:url";
const H = dirname(fileURLToPath(import.meta.url)); const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json")("playwright");
const read = (f) => readFileSync(join(H, "css", f + ".css"), "utf8"); const head = read("12.0.0");
const legs = "outline-color var(--duration-instant) var(--ease-standard),\n            mask-size var(--duration-instant) var(--ease-standard);";
const eased = head.replaceAll(legs, legs.replace(/;$/, ",\n            --fade-start var(--duration-instant) var(--ease-standard),\n            --fade-end var(--duration-instant) var(--ease-standard);"));
if (eased === head) throw new Error("the recipe's transition was not found");
const sheets = { "11.5.0": read("222fe6487"), head, eased };
const e = process.argv[2] ?? "chromium", b = await pw[e].launch();
try { for (const [name, css] of Object.entries(sheets)) for (const colorScheme of ["light", "dark"]) for (const reducedMotion of ["no-preference", "reduce"]) {
  const c = await b.newContext({ colorScheme, reducedMotion, viewport: { width: 1440, height: 800 } });
  try { const p = await c.newPage();
    await p.setContent(`<!doctype html><style>:root{--fade-scroll-width:1rem;--duration-instant:100ms;--ease-standard:cubic-bezier(.2,0,0,1);--focus-ring-width:2px;--_focus-ring-rest:solid}</style><style>${css}</style>
      <div style="padding:40px"><div id=p class="fading-scroll fading-scroll--y" data-fade-axis=y data-fade-start data-fade-end style="height:200px;width:200px">${Array.from({ length: 20 }, () => '<div style="height:40px;margin-bottom:8px;background:#000"></div>').join("")}</div></div>`);
    const r = await p.evaluate(async (old) => { const port = document.getElementById("p"), frame = () => new Promise(requestAnimationFrame), at = () => +parseFloat(getComputedStyle(port).getPropertyValue("--fade-end")).toFixed(1);
      const off = () => (old ? port.removeAttribute("data-fade-end") : port.style.setProperty("--fade-end", "0px")), on = () => (old ? port.setAttribute("data-fade-end", "") : port.style.removeProperty("--fade-end"));
      off(); for (let i = 0; i < 20; i++) await frame(); const rest = at(); port.scrollTop = 1; on(); const back = []; const t0 = performance.now(); while (performance.now() - t0 < 200) { back.push(at()); await frame(); }
      return { rest, back: back.filter((v, i) => !i || v !== back[i - 1]) }; }, name === "11.5.0");
    console.log(e, name, colorScheme, reducedMotion, "at the landed edge", r.rest, "after the first px", JSON.stringify(r.back)); } finally { await c.close(); } } } finally { await b.close(); }
