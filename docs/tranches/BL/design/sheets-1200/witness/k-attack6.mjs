// Round 2's critic. node attack3.mjs <chromium|webkit> --build=<cure|base1> [--only=]
import { open, wait, ENG, BUILD } from "./lib.mjs";
const { cell, done } = await open(); const CR = ENG === "chromium", S = "sheet", OLD = BUILD.startsWith("base");
const P = { w: 390, h: 844 }, D = { w: 1440, h: 900 };
const show = async (p, ms = 1000) => { await p.evaluate(() => w.set("open", true)); await wait(p, ms); };
const at = (p) => p.evaluate(() => w.read());
const film = async (p, fn, ms) => { await p.evaluate(() => w.record(true)); await fn(); await wait(p, ms); return p.evaluate(() => w.record(false)); };
const log = (p) => p.evaluate(() => w.log.map((l) => l.v));
const st = (p) => p.evaluate(() => ({ open: w.s.open, d: w.s.detent }));
const L = { detents: [0.4, 0.85], detent: 0.4 };
async function cdp(p) { const c = await p.context().newCDPSession(p); return (type, pts) => c.send("Input.dispatchTouchEvent", { type, touchPoints: pts }); }
const pt = (x, y, id) => ({ x, y, id });
async function swipe(p, x, y, dy, ms = 260) { const t = await cdp(p); await t("touchStart", [pt(x, y, 1)]); for (let i = 1; i <= 12; i++) { await t("touchMove", [pt(x, y + dy * i / 12, 1)]); await wait(p, ms / 12); } await t("touchEnd", []); }


// I. daraksha's picker (PickerDrawer.vue:95-165): `scroll`, contain on every box, an iframe 44rem long; and an iframe with none of that
const pull = async (p, y) => { const t = await cdp(p); await t("touchStart", [pt(195, y, 1)]); const v = []; for (let i = 1; i <= 12; i++) { await t("touchMove", [pt(195, y + 25 * i, 1)]); await wait(p, 22); v.push((await at(p)).t); } await t("touchEnd", []); await wait(p, 2000); return Math.max(...v); };
const inner = (p) => p.evaluate(() => { const f = document.createElement("iframe"); f.src = "/inner"; f.style.cssText = "display:block;border:0;width:100%;height:600px;flex:none"; w.q("[data-body]").replaceChildren(f); });
if (CR) for (const [n, css, scroll] of [["daraksha's rules", '[data-slot="sheet-content"],[data-slot="sheet-content"] *{overscroll-behavior:contain}', true], ["a plain sheet", "", false]]) for (const [spot, dy] of [["its head", 24], ["the frame", 300]]) await cell(`I frame · ${n}: a 300 px pull on ${spot} closes it`, { scene: S, opts: { rows: 1, scroll }, site: css, ...P }, async (p) => { await show(p); await inner(p); await wait(p, 900); const a = await at(p); const far = await pull(p, a.t + dy); const b = await at(p); return { pass: b === null, a: a.t, far, b: b && b.t }; });
await done("k-attack6");
