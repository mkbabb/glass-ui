import { appendFileSync } from "node:fs"; const LOG = (...a: unknown[]) => appendFileSync("/private/tmp/claude-504/s/988127592248/scratchpad/past.txt", a.join(" ") + "\n");
import { effectScope, ref, watch } from "vue";
import { expect, it } from "vitest";
import { useSheetDetents } from "@glass/components/sheet/detents/use";
import { flyProgress } from "@glass/components/sortable-list/motion";
import { useDragMorph } from "@glass/composables/motion/morph/useDragMorph";
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const pointer = (type: string, at: { x?: number; y?: number }, time: number) => {
    const e = new PointerEvent(type, { bubbles: true, button: 0, pointerId: 1, clientX: at.x ?? 0, clientY: at.y ?? 0 });
    Object.defineProperty(e, "timeStamp", { value: time }); return e;
};
it("plates", async () => {
    for (const end of [140, 150, 151, 160]) {
        const el = document.createElement("div"); document.body.append(el);
        el.getBoundingClientRect = () => new DOMRect(0, 0, 100, 34);
        const landed: string[] = []; const scope = effectScope();
        scope.run(() => useDragMorph<string>({ handle: ref(el), axis: "x", snapTargets: () => [{ value: "a", center: 50 }, { value: "b", center: 150 }], onSnap: (v) => landed.push(v) }));
        el.dispatchEvent(pointer("pointerdown", { x: 50, y: 17 }, 1000));
        el.dispatchEvent(pointer("pointermove", { x: 60, y: 17 }, 1016));
        el.dispatchEvent(pointer("pointermove", { x: end, y: 17 }, 1024));
        const at0 = el.style.transform;
        el.dispatchEvent(pointer("pointerup", { x: end, y: 17 }, 1025));
        const seen: number[] = [];
        for (let i = 0; i < 250 && !landed.length; i++) { await wait(6); const m = /translate\((-?[\d.]+)px/.exec(el.style.transform); if (m) seen.push(+m[1]!); }
        LOG("PLATE released", end, at0, "rest 100 max", Math.max(...seen).toFixed(1), landed); scope.stop();
    }
}, 20000);
it("row", async () => {
    for (const [d, v] of [[12, 4800], [1, 4800], [12, -4800]] as const) { const s: number[] = []; await new Promise<void>((k) => flyProgress("dock", d, v, (t) => s.push(t), k)); LOG("ROW", d, v, "max", Math.max(...s).toFixed(3), "min", Math.min(...s).toFixed(3)); }
}, 20000);
it("sheet", async () => {
    for (const [from, to, last] of [[0.5, 1, 0.9], [0.5, 1, 1.0], [0.5, 1, 1.1], [0.5, 0.5, 0.49]] as const) {
        const open = ref(false), scope = effectScope(); let closes = 0;
        const api = scope.run(() => useSheetDetents({ open, side: () => "bottom", ladder: () => [0.5, 1], detent: ref<number | null>(from), requestClose: () => { closes++; } }))!;
        const host = document.createElement("div"), h = document.createElement("div"); h.dataset.slot = "sheet-detent-handle"; host.append(h); document.body.append(host);
        host.addEventListener("pointerdown", api.onPointerdown); open.value = true; await wait(700);
        const H = window.innerHeight, y = (t: number) => H * (1 - (t - from));
        h.dispatchEvent(pointer("pointerdown", { y: H }, 1000)); document.dispatchEvent(pointer("pointermove", { y: y(from + (last - from) * 0.4) }, 1016)); document.dispatchEvent(pointer("pointermove", { y: y(last) }, 1024));
        const at = api.t.value, seen: number[] = []; scope.run(() => watch(api.t, (t) => seen.push(t), { flush: "sync" }));
        document.dispatchEvent(pointer("pointerup", { y: y(last) }, 1025)); await wait(800);
        LOG("SHEET released", at.toFixed(3), "rest", api.t.value.toFixed(3), "max", Math.max(...seen).toFixed(3), "min", Math.min(...seen).toFixed(3), "closes", closes); scope.stop(); host.remove();
    }
    expect(1).toBe(1);
}, 20000);
