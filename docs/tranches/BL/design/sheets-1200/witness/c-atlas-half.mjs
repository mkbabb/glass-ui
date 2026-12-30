import { open, wait, ENG, BUILD } from "./lib.mjs";
const { cell, done } = await open(); const OLD = BUILD.startsWith("base");
const P = { w: 390, h: 844 }, D = { w: 1440, h: 900 };
const show = async (p, ms = 1000) => { await p.evaluate(() => w.set("open", true)); await wait(p, ms); };
const at = (p) => p.evaluate(() => w.read());
const film = async (p, fn, ms) => { await p.evaluate(() => w.record(true)); await fn(); await wait(p, ms); return p.evaluate(() => w.record(false)); };
const steps = (f, key) => { const v = f.filter((x) => x[key] != null); const hi = Math.max(...v.map((x) => x[key])), lo = Math.min(...v.map((x) => x[key])), all = hi - lo; let big = 0, moved = 0; for (let i = 1; i < v.length; i++) { const d = Math.abs(v[i][key] - v[i - 1][key]); if (d > all / 500) moved++; big = Math.max(big, (d / (all || 1)) / Math.max(1, v[i].dt / 16.7)); } return { all: +all.toFixed(1), hi, lo, big: +big.toFixed(3), moved }; };
async function touchSession(p) { const c = await p.context().newCDPSession(p); return (type, x, y) => c.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 1 }] }); }
async function swipe(p, x, y, dy, ms = 260) { const t = await touchSession(p); await t("touchStart", x, y); for (let i = 1; i <= 12; i++) { await t("touchMove", x, y + dy * i / 12); await wait(p, ms / 12); } await t("touchEnd"); }
const tap = async (p, sel) => { const b = await p.evaluate((s) => { const r = w.q(s).getBoundingClientRect(); return [r.x + 40, r.y + Math.min(20, r.height / 2)]; }, sel); await p.touchscreen.tap(...b); };
const S = "sheet";
const inFrame = (p, fn, arg) => p.evaluate(([f, a]) => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => { (0, eval)(`(${f})`)(a); r(); }))), [String(fn), arg]);
const glide = (a) => a.all < 4 || (a.big <= 0.4 && a.moved >= 5);
// atlas's FilterPanel as it is written: its own boxes and its own rules (FilterPanel.vue:524-690), a phone, live, detents 0.9 and 1.
const CSS = `[data-slot="sheet-content"]{inset-block-start:auto;border-end-start-radius:0;border-end-end-radius:0;display:flex;flex-direction:column}
[data-slot="sheet-content"]>[data-slot="dialog-close"]{display:none}
[data-slot="sheet-content"]>[data-slot="sheet-content-region"]{display:flex;flex-direction:column;min-block-size:0;gap:0}
.cp-room{display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);flex:0 1 auto;min-block-size:0}.cp-room>*{grid-area:1/1;min-block-size:0;min-inline-size:0}
.cp-drawer__sheet{display:flex;flex-direction:column;gap:.5rem;min-block-size:0;max-block-size:100%;overflow:visible}
.cp-drawer__lead{display:flex;flex-direction:column;flex:0 1 auto;gap:.5rem;min-block-size:0}
.cp-drawer__body{flex:0 1 auto;min-block-size:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;padding-block-end:.5rem}
.cp-drawer__foot{flex:none;padding-block-start:.5rem}.cp-drawer__show{inline-size:100%;min-block-size:48px}`;
const HTML = `<div class="cp-drawer__sheet"><div class="cp-drawer__lead"><div style="height:44px"><button data-grip style="height:44px;width:120px">Grip</button></div><div class="cp-drawer__body">${Array.from({ length: 20 }, (_, i) => `<div data-row="${i}" style="height:47px">Facet ${i}</div>`).join("")}</div></div><footer class="cp-drawer__foot"><button class="cp-drawer__show">Show 464 schools</button></footer></div>`;
for (const [n, dark] of [["light", false], ["dark", true]]) await cell(`A9 · atlas's filter sheet at half · ${n}`, { scene: S, opts: { detents: [0.5, 0.92], detent: 0.5, modal: false, stay: true, rows: 20, head: false }, site: CSS, ...P, dark }, async (p) => { await show(p); await p.evaluate((h) => { const b = w.q("[data-body]"); b.className = "cp-room"; b.removeAttribute("data-body"); b.innerHTML = h; w.q("[data-grip]").addEventListener("click", () => w.set("detent", w.s.detent === 0.92 ? 0.5 : 0.92)); }, HTML); await wait(p, 700);
  const look = () => p.evaluate(() => { const l = w.q(".cp-drawer__body"), s = w.q(".cp-drawer__show").getBoundingClientRect(); return { t: Math.round(w.read().t), d: w.s.detent, y: Math.round(l.scrollTop), max: l.scrollHeight - l.clientHeight, show: [Math.round(s.top), Math.round(s.bottom)] }; });
  const rest = await look(); let one = null, three = null; if (ENG === "chromium") { await swipe(p, 195, 600, -200); await wait(p, 1200); one = await look(); for (let i = 0; i < 3; i++) { await swipe(p, 195, 600, -300); await wait(p, 900); } three = await look(); }
  await p.evaluate(() => w.set("detent", 0.5)); await wait(p, 1200); await tap(p, "[data-grip]"); await wait(p, 1500); const grip = await look();
  return { pass: rest.show[1] <= 844 && (!one || one.d === 0.92) && grip.d === 0.92, rest, one, three, grip }; });
await done("atlas-half");
