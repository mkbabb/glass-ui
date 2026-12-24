// hang.mjs <label> <engine>: a page crossing begun while a window crossing runs; does the page still draw frames after it?
import { F, run, cell } from "../lib.mjs";
const [, , label, engine] = process.argv; const L = (...a) => console.log(new Date().toISOString().slice(14, 23), ...a);
await run(engine, `${F}/trees/out/${label}`, async (b, u) => {
  for (const [k, w1, w2, gap] of [["none alone", null, "none", 0], ["both, none", "both", "none", 120], ["both, none, after the end", "both", "none", 900], ["none, none", "none", "none", 120], ["source, none", "source", "none", 120], ["both, source", "both", "source", 120]]) {
    let out; const job = cell(b, u, { scene: "place" }, async (p) => {
      await p.evaluate(([w1, w2, gap]) => { window.__f = 0; const tick = () => { window.__f++; requestAnimationFrame(tick); }; tick(); window.__log = [];
        const s = document.startViewTransition.bind(document); document.startViewTransition = (o) => { const t = s(o), i = __log.length; __log.push({}); for (const q of ["updateCallbackDone", "ready", "finished"]) t[q].then(() => (__log[i][q] = Math.round(performance.now())), (e) => (__log[i][q] = String(e.message).slice(0, 60))); return t; };
        if (w1) go(1, w1); setTimeout(() => go(-1, w2), gap); }, [w1, w2, gap]);
      const r = []; for (let i = 0; i < 6; i++) { await new Promise((k) => setTimeout(k, 500)); r.push(await Promise.race([p.evaluate(() => window.__f), new Promise((k) => setTimeout(() => k("no answer"), 1500))])); }
      const st = await Promise.race([p.evaluate(() => ({ log: __log, done: window.__done, page: document.querySelector("article").dataset.page, left: document.documentElement.getAttributeNames(), vt: document.getAnimations().map((a) => (a.effect?.pseudoElement ?? "") + a.animationName + a.playState) })), new Promise((k) => setTimeout(() => k("no answer"), 1500))]);
      return { frames: r, st };
    }).catch((e) => ({ err: String(e.message).slice(0, 200) }));
    out = await Promise.race([job, new Promise((k) => setTimeout(() => k("cell stuck"), 16000))]); L(k, JSON.stringify(out)); if (out === "cell stuck") break;
  }
});
process.exit(0);
