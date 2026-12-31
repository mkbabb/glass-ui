// A figure with one Select. ?n= options, ?y= the trigger's place in the figure, ?at= the chosen option.
import "./app.css";
import { createApp, h, ref } from "vue";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
const p = new URLSearchParams(location.search);
const n = +(p.get("n") ?? 13), y = +(p.get("y") ?? 157), at = +(p.get("at") ?? n - 1);
// ?words: four options whose words take one, two and three lines at 390 px.
const WORDS = ["All schools", "Schools that met or passed the growth they were expected to make", "Schools with a grade of C or lower in each of the last three years, by the count the state gives", "Schools where more than half of the students come from a home with a low income, as the state counts it"];
const words = p.has("words");
const value = ref(`v${at}`);
const css = "position:absolute;left:16px;right:16px;margin:0;font:16px/1.4 Georgia,serif";
createApp(() => [
    ...Array.from({ length: 40 }, (_, i) => i * 48).filter((t) => t < y - 30 || t > y + 50).map((t) => h("p", { style: `${css};top:${t + 8}px` }, `The figure, ${t} px from its top`)),
    h("div", { style: `position:absolute;left:16px;top:${y}px` }, h(Select as any, { modelValue: value.value, "onUpdate:modelValue": (v: string) => (value.value = v) }, () => [
        h(SelectTrigger as any, { id: "t", "aria-label": "School year" }, () => h(SelectValue as any)),
        h(SelectContent as any, null, () => Array.from({ length: n }, (_, i) => h(SelectItem as any, { value: `v${i}`, disabled: n > 10 && i < 4 }, () => words ? WORDS[i % 4] : `${2013 + i}-${14 + i}`))),
    ])),
]).mount("#app");
const q = (s: string) => document.querySelector<HTMLElement>(s);
const box = (e: Element | null) => { if (!e) return null; const r = e.getBoundingClientRect(); return { t: r.top, b: r.bottom, l: r.left, r: r.right }; };
const w = { frames: [] as any[], value, pressed: 0,
    read() { const l = q('[data-slot="select-content"]'), o = q('[role="option"][data-state="checked"]'), v = q('[data-slot="select-viewport"]'); if (!l) return null; const c = getComputedStyle(l);
        return { list: box(l), chosen: box(o), port: box(v), trigger: box(q("#t")), side: l.dataset.side, form: l.dataset.form ?? "", plate: l.dataset.plate ?? "", op: +c.opacity, clip: c.clipPath, focus: document.activeElement?.textContent?.trim(), scrolls: v ? v.scrollHeight - v.clientHeight : 0 }; } };
(window as any).w = w;
// One reading a frame, once the frame is drawn, while a list is up.
const ch = new MessageChannel(); ch.port1.onmessage = () => { const r = w.read(); if (r) w.frames.push({ ms: Math.round(performance.now()), t: Math.round(r.list!.t), b: Math.round(r.list!.b), side: r.side, form: r.form, op: r.op, clip: r.clip }); };
const tick = () => { ch.port2.postMessage(0); requestAnimationFrame(tick); }; requestAnimationFrame(tick);
for (const k of ["click", "keydown", "mousedown"]) addEventListener(k, () => { if (!q('[data-slot="select-content"]')) w.pressed = performance.now(); }, { capture: true });
