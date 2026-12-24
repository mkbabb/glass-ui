// cancel.mjs <engine> <label...>: a tab drag the system takes away (touchcancel) chooses nothing; and when a thrown plate past the last stop says it landed.
import { F, run, cell } from "../lib.mjs";
const [, , engine, ...labels] = process.argv;
for (const label of labels) await run(engine, `${F}/trees/out/${label}`, async (b, u) => {
  for (const theme of ["light", "dark"]) for (const reduced of [false, true]) for (const [how, dx] of [["cancel", 0.9], ["cancel", 0.7], ["cancel, still", 0.9], ["release", 0.9]]) {
    const r = await cell(b, u, { scene: "engage", theme, reduced, touch: true, width: 390 }, async (p) => {
      await p.evaluate(() => set("tab", "a")); await p.waitForTimeout(700);
      const q = '[data-t="tabs-full"] .segmented-indicator', bb = await p.locator(q).boundingBox(), x = bb.x + bb.width / 2, y = bb.y + bb.height / 2, before = await p.evaluate(() => get("tab"));
      if (engine === "chromium") { const c = await p.context().newCDPSession(p), send = (type, X) => c.send("Input.dispatchTouchEvent", { type, touchPoints: X === undefined ? [] : [{ x: X, y }] });
        await send("touchStart", x); await p.waitForTimeout(60); for (const f of [0.1, 0.4, dx]) { await send("touchMove", x + f * bb.width); await p.waitForTimeout(12); } if (how === "cancel, still") await p.waitForTimeout(400); await send(how === "release" ? "touchEnd" : "touchCancel");
      } else await p.evaluate(async ([q, x, y, w, dx, how]) => { const el = document.querySelector(q), W = (ms) => new Promise((k) => setTimeout(k, ms)), f = (t, X) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, composed: true, cancelable: true, pointerId: 1, isPrimary: true, button: 0, buttons: 1, pointerType: "touch", clientX: X, clientY: y })); f("pointerdown", x); await W(60); for (const g of [0.1, 0.4, dx]) { f("pointermove", x + g * w); await W(12); } if (how === "cancel, still") await W(400); f(how === "release" ? "pointerup" : "pointercancel", x + dx * w); }, [q, x, y, bb.width, dx, how]);
      const now = await p.evaluate(() => get("tab")); await p.waitForTimeout(1300); return { before, atOnce: now, after: await p.evaluate(() => get("tab")) };
    });
    console.log(label, engine, theme, reduced ? "reduced" : "motion", how, dx, JSON.stringify(r));
  }
});
