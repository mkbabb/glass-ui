import { appendFileSync } from "node:fs";
import { effectScope, ref } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import { useDragMorph } from "@glass/composables/motion/morph/useDragMorph";
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const pointer = (type: string, x: number, time: number) => { const e = new PointerEvent(type, { bubbles: true, button: 0, pointerId: 1, clientX: x, clientY: 17 }); Object.defineProperty(e, "timeStamp", { value: time }); return e; };
afterEach(() => { document.body.innerHTML = ""; });
async function go(end: number, from = 50, mid = 60, cancel = false) {
  const el = document.createElement("div"); document.body.append(el); el.getBoundingClientRect = () => new DOMRect(from - 50, 0, 100, 34);
  const landed: string[] = []; const scope = effectScope();
  const api = scope.run(() => useDragMorph<string>({ handle: ref(el), axis: "x", snapTargets: () => [{ value: "a", center: 50 }, { value: "b", center: 150 }], onSnap: (v) => landed.push(v) }))!;
  el.dispatchEvent(pointer("pointerdown", from, 1000)); el.dispatchEvent(pointer("pointermove", mid, 1016)); el.dispatchEvent(pointer("pointermove", end, 1024)); el.dispatchEvent(pointer(cancel ? "pointercancel" : "pointerup", end, 1025));
  const seen: number[] = [api.position.value]; const early = landed.length; const t0 = performance.now(); let at = -1;
  while (performance.now() - t0 < 1600) { await wait(8); seen.push(api.position.value); if (landed.length && at < 0) at = performance.now() - t0; }
  scope.stop(); return { landed, max: Math.max(...seen), min: Math.min(...seen), last: seen.at(-1), at: Math.round(at), early, n: seen.slice(0, 8).map((v) => +v.toFixed(2)) };
}
describe("near rest", () => { it.each([149.8, 149.95, 150.05, 150.2, 150.3, 152, 200, 400])("end %s", async (e) => { const r = await go(e); appendFileSync(process.env.C3OUT!, `${e} ${JSON.stringify(r)}\n`); expect(r.landed).toEqual(["b"]); }, 9000);
 it.each([50.1, 49.9, 30, 0])("back %s", async (e) => { const r = await go(e, 150, 140); appendFileSync(process.env.C3OUT!, `${e} ${JSON.stringify(r)}\n`); expect(r.landed).toEqual(["a"]); }, 9000);
 it("cancel", async () => { appendFileSync(process.env.C3OUT!, `cancel ${JSON.stringify(await go(151, 50, 60, true))}\n`); }, 9000); });
