// look.mjs <engine> <outdir>: the dock cell of the lane's witness page, built in the critic's tree
// (trees/c/w-dist-{base,cure}), served by a route on a fake host. For each branch, scheme and ink:
// a screenshot of the docks, and every element inside a static dock with its computed background,
// backdrop-filter and box-shadow, so base and cure can be diffed element by element. One browser per
// run, a context per cell, everything closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync, mkdirSync } from "node:fs";
import { join, extname } from "node:path";
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sci70-1121/trees/c";
const [engine = "chromium", out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await pw[engine].launch();
const result = {};
try {
  for (const b of ["base", "cure"]) {
    for (const scheme of ["light", "dark"]) {
      for (const ink of ["default", "paper"]) {
        const ctx = await browser.newContext({ viewport: { width: 1100, height: 420 }, deviceScaleFactor: 1 });
        try {
          await ctx.route(`http://${b}.test/**`, (rt) => {
            let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
            if (!p || p.endsWith("/")) p += "index.html";
            const f = join(TREE, `w-dist-${b}`, p);
            if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
            return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
          });
          const page = await ctx.newPage();
          await page.goto(`http://${b}.test/w/?c=dock&scheme=${scheme}&ink=${ink}`);
          await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
          await sleep(600);
          const key = `${b}/${scheme}/${ink}`;
          await page.screenshot({ path: join(out, `${engine}-${b}-${scheme}-${ink}.png`) });
          result[key] = await page.evaluate(() => {
            const rows = [];
            document.querySelectorAll('.glass-dock[data-backdrop-mode="static"]').forEach((d, di) => {
              d.querySelectorAll("*").forEach((el, i) => {
                const s = getComputedStyle(el);
                const bf = s.backdropFilter || s.webkitBackdropFilter || "";
                rows.push({
                  id: `${d.dataset.w}>${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 3).join(".")}#${i}`,
                  bg: s.backgroundColor, bgi: s.backgroundImage === "none" ? "" : s.backgroundImage.slice(0, 160),
                  bf, sh: s.boxShadow === "none" ? "" : s.boxShadow.slice(0, 200),
                });
              });
            });
            return rows;
          });
        } finally {
          await ctx.close();
        }
      }
    }
  }
} finally {
  await browser.close();
}
writeFileSync(join(out, `${engine}-look.json`), JSON.stringify(result));
// the diff, base to cure, per scheme and ink
const diff = {};
for (const scheme of ["light", "dark"]) for (const ink of ["default", "paper"]) {
  const a = result[`base/${scheme}/${ink}`], c = result[`cure/${scheme}/${ink}`];
  const rows = [];
  for (let i = 0; i < Math.max(a.length, c.length); i++) {
    const x = a[i], y = c[i];
    if (!x || !y || x.id !== y.id) { rows.push({ i, base: x?.id, cure: y?.id, note: "structure" }); continue; }
    const d = {};
    for (const k of ["bg", "bgi", "bf", "sh"]) if (x[k] !== y[k]) d[k] = [x[k], y[k]];
    if (Object.keys(d).length) rows.push({ id: x.id, ...d });
  }
  diff[`${scheme}/${ink}`] = rows;
}
writeFileSync(join(out, `${engine}-look-diff.json`), JSON.stringify(diff, null, 1));
const nonNoneCure = Object.entries(result).filter(([k]) => k.startsWith("cure")).flatMap(([k, rows]) => rows.filter((r) => r.bf && r.bf !== "none").map((r) => `${k} ${r.id} ${r.bf}`));
console.log("cure elements with a backdrop-filter:", nonNoneCure.length, nonNoneCure.slice(0, 10));
for (const [k, rows] of Object.entries(diff)) console.log(k, rows.length, "changed");
