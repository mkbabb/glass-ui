// thumbs.mjs <engine> <snapdir>: the Slider's coarse targets on the edges the lane's test leaves out:
// vertical, inverted, RTL and the sm and lg sizes, each thumb at p = 0, 0.5 and 1. CSS only (sizing.css and
// the slider's sheet), as the lane's browser test builds it. One browser, one context, closed in finally.
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const [engine = "chromium", snap] = process.argv.slice(2);
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const css = ["src/styles/tokens/sizing.css", "src/components/slider/styles.css"].map((f) => readFileSync(`${snap}/${f}`, "utf8"));
const W = 144;
const cell = (id, { size = "md", vertical = false, inverted = false, rtl = false, p }) => {
  const H = { sm: 12, md: 20, lg: 28 }[size];
  const along = vertical ? (inverted ? "top" : "bottom") : (inverted !== rtl ? "right" : "left");
  const cross = vertical ? "inset-inline-start:50%;margin-inline-start:-" + H / 2 + "px" : "inset-block-start:50%;margin-block-start:-" + H / 2 + "px";
  return `<div class="glass-slider" id="${id}" data-size="${size}"${vertical ? ' data-orientation="vertical"' : ""}${inverted ? " data-inverted" : ""} dir="${rtl ? "rtl" : "ltr"}" style="position:relative;${vertical ? `block-size:${W}px` : `inline-size:${W}px`}"><span class="slider-thumb" style="position:absolute;width:${H}px;height:${H}px;${cross};${along}:calc(${p} * (100% - ${H}px));--slider-p:${p}"></span></div>`;
};
const cases = [];
for (const v of [{}, { vertical: true }, { inverted: true }, { rtl: true }, { vertical: true, inverted: true }, { size: "sm" }, { size: "lg" }])
  for (const p of [0, 0.5, 1]) cases.push({ id: `c${cases.length}`, ...v, p });
const browser = await pw[engine].launch();
try {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 2400 }, hasTouch: true, isMobile: engine !== "firefox" });
  try {
    const page = await ctx.newPage();
    await page.setContent(`<meta name="viewport" content="width=device-width, initial-scale=1"><style>${css[0]}</style><style>${css[1]}</style><div style="display:grid;gap:30px;padding:30px">${cases.map((c) => cell(c.id, c)).join("")}</div>`);
    const rows = await page.evaluate((cases) => cases.map((c) => {
      const root = document.getElementById(c.id), t = root.querySelector(".slider-thumb");
      const bx = root.getBoundingClientRect(), b = t.getBoundingClientRect(), a = getComputedStyle(t, "::after");
      const L = b.left + parseFloat(a.left), R = b.right - parseFloat(a.right), T = b.top + parseFloat(a.top), B = b.bottom - parseFloat(a.bottom);
      return { ...c, coarse: matchMedia("(pointer: coarse)").matches, w: +(R - L).toFixed(1), h: +(B - T).toFixed(1), box: [+bx.width.toFixed(1), +bx.height.toFixed(1)], inside: L >= bx.left - 0.5 && R <= bx.right + 0.5 && T >= bx.top - 0.5 && B <= bx.bottom + 0.5, centred: +(((L + R) / 2) - (b.left + b.right) / 2).toFixed(1) + "/" + +(((T + B) / 2) - (b.top + b.bottom) / 2).toFixed(1) };
    }), cases);
    for (const r of rows) console.log(JSON.stringify(r));
  } finally { await ctx.close(); }
} finally { await browser.close(); }
