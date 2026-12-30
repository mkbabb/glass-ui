// What a change of the scroller's stops does to where it stands, in each engine: from the one it stands at to all, and back.
// node stops.mjs <engine> --build=<name>. Every cell reads scrollTop at the change and on the frames after it.
import { open, wait } from "./lib.mjs";
const { cell, done } = await open(); const P = { w: 390, h: 844 };
const WAYS = ["plain", "none, layout, change, layout, back", "none, layout, change and back", "none, change and back", "change, scrolled there"];
for (const [k, o, at] of [["no detents", { rows: 8 }], ["0.4", { detents: [0.4, 0.6, 0.85], detent: 0.4, rows: 20 }], ["0.6", { detents: [0.4, 0.6, 0.85], detent: 0.6, rows: 20 }], ["0.85", { detents: [0.4, 0.6, 0.85], detent: 0.85, rows: 20 }]])
    for (const way of WAYS)
        await cell(`stops · ${way} · ${k}`, { scene: "sheet", opts: o, ...P }, async (p) => {
            await p.evaluate(() => w.set("open", true)); await wait(p, 1000);
            return p.evaluate(async (way) => {
                for (const t of ["scroll", "scrollend"]) addEventListener(t, (e) => e.stopImmediatePropagation(), true);
                const sc = w.scroller(), raf = () => new Promise(requestAnimationFrame), y = () => Math.round(sc.scrollTop);
                const change = (on) => {
                    const px = sc.scrollTop;
                    if (way.startsWith("none")) sc.style.scrollSnapType = "none";
                    if (way.startsWith("none, layout")) y();
                    sc.toggleAttribute("data-loose", on);
                    if (way.includes("change, layout")) y();
                    if (way.startsWith("none")) sc.style.scrollSnapType = "";
                    if (way.includes("there")) sc.scrollTo({ top: px, behavior: "instant" });
                };
                const read = async () => { const r = [y()]; for (let i = 0; i < 6; i++) { await raf(); r.push(y()); } return r; };
                const from = y(); change(true); const on = await read(); change(false); const off = await read();
                return { pass: [...on, ...off].every((v) => Math.abs(v - from) <= 1), from, on: on.join(" "), off: off.join(" ") };
            }, way);
        });
await done("stops");
