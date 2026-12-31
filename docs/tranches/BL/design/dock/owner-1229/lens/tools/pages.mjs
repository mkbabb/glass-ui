// node pages.mjs <width> <scheme> <query> [page ...] : every dock page and the tabs page: errors, width, and a picture of each page's docks.
import { withBrowser, withPage, OUT } from "./lib.mjs"; import { mkdirSync } from "node:fs";
const [w, scheme, q, ...only] = process.argv.slice(2); const width = +w; mkdirSync(`${OUT}gates/pages`, { recursive: true });
const P = only.length ? only : ["nav", "rail", "canvas-tools", "capsule", "transport", "figure-tools", "action-row", "pager", "corner-controls", "chrome", "dials", "/navigation/tabs"];
await withBrowser(async (b) => { for (const page of P) { try { await withPage(b, page, { width, scheme, arms: Object.fromEntries(new URLSearchParams(q)), height: 844, scale: width < 500 ? 2 : 1 }, async (p, d, errs) => {
  const wide = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); await p.screenshot({ path: `${OUT}gates/pages/${page.replace(/.*\//, "")}-${width}-${scheme}.png` }); console.log(page, width, scheme, "wide", wide.join("/"), "errors", errs.length, errs.slice(0, 2).join(" | ")); }); } catch (e) { console.log(page, "FAILED", String(e).slice(0, 200)); } } });
