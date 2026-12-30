// The tree an overlay goes to where a shadow root lies between its trigger and a native box: a slotted
// opener, an opener that is the slotted node, one in the named slot of a toolbar in the box, and a component that is itself the box. Reads what is seen
// and the plate's own style. node tree.mjs <engine> --build=<name>
import { open, wait } from "./lib.mjs";
const { cell, done } = await open();
const T = { sel: "selt", menu: "menut", tip: "tipt", pop: "popt", dlg: "dlgt", sheet: "sheett" };
const KINDS = Object.keys(T);
// The Select pads its list, not its plate, and a hint takes no press, so its share reads 0.
const plate = (r, k) => r.drawn && (k === "tip" ? r.layer === true : r.share >= 85) && r.radius !== "0px" && r.shadow !== "none" && (k === "sel" || r.pad !== "0px") && r.bg !== "rgba(0, 0, 0, 0)" && r.pos !== "static";
const seen = async (p, k) => { await p.evaluate((k) => (w.s[k] = true), k); await wait(p, 900); return p.evaluate((k) => w.seen(k), k); };
for (const box of ["slot-dialog", "slot-popover", "slot-trigger", "slot-bar", "host-popover", "host-full"]) for (const [i, k] of KINDS.entries())
    for (const [at, c] of [["light 1440", {}], ...(k === "menu" || k === "sheet" ? [["dark 390", { w: 390, h: 844, dark: true }]] : [])])
        await cell(`tree · ${box} · ${k} · ${at}`, { scene: "parts", opts: { box, only: i, t: T[k] }, ...c }, async (p) => {
            if (box === "host-full") { await p.click('[data-p="full"]', { position: { x: 540, y: 150 } }).catch(() => p.evaluate(() => 0)); await p.waitForFunction(() => !!document.fullscreenElement, null, { timeout: 3000 }); await wait(p, 300); }
            const r = await seen(p, k); const left = await p.evaluate(async (k) => { w.s[k] = false; await new Promise((r) => setTimeout(r, 900)); return w.q(k) !== null; }, k);
            return { pass: plate(r, k) && !left, left, ...r };
        });
await done("tree");
