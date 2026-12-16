// isolate4.mjs <engine> <out.json>
// Round four: a registered <color> carrier held by a paused CSS animation, read after
// each step: at first style (with a plain declaration of the same value beside it), on an
// element inserted later, and as its inputs change. Each cell is a fresh context; the
// browser and every context close in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine = "webkit", out] = process.argv.slice(2);
const exe = engine === "webkit-2287" ? `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` : undefined;
const type = engine === "chromium" ? chromium : webkit;

const M1 = "color-mix(in srgb, var(--fg) 55%, transparent)";
const M2 = "color-mix(in oklab, rgb(0 0 200) 40%, rgb(0 160 0 / 0.5))";
const M3 = "color-mix(in oklab, rgb(200 0 0) 70%, rgb(0 0 200 / 0.4))";
// The carrier and the edge mix, as the cure would write them on the plate (#c).
const base = `@property --t { syntax: "<number>"; inherits: true; initial-value: 0.5; }
@property --ink { syntax: "<color>"; inherits: false; initial-value: transparent; }
@keyframes ink { from, to { --ink: var(--a); } }
#p { --fg: rgb(28 25 23); --a: ${M1}; --b: ${M2}; }
#p.flip { --a: ${M3}; }
#p.night { --fg: rgb(240 235 225); }
.c { width: 120px; height: 40px; border: 4px solid transparent; --ink: var(--a);
     border-color: color-mix(in srgb, var(--ink) calc(var(--t) * 100%), var(--b)); }`;
const anim = (a) => `.c { animation: ${a}; }`;
const PAUSED = "ink 1s linear paused both";

const cells = [
    { name: "K1: paused animation, with a plain declaration beside it, at first style", css: anim(PAUSED), steps: [] },
    { name: "K2: as K1, the element inserted after load", css: anim(PAUSED), late: true, steps: [] },
    { name: "K3: as K1, the host mix changed after load", css: anim(PAUSED), steps: [["flip", "document.getElementById('p').classList.add('flip')"]] },
    { name: "K4: as K1, a colour inside the host mix changed after load (a theme)", css: anim(PAUSED), steps: [["night", "document.getElementById('p').classList.add('night')"]] },
    {
        name: "K5: as K1, the host mix fed by a registered colour that transitions (the site's form)",
        css: `${anim(PAUSED)} @property --line { syntax: "<color>"; inherits: true; initial-value: red; }
              #p { --line: rgb(120 90 40 / 0.5); --a: var(--line); --b: var(--line); transition: --line 400ms linear; } #p.flip { --line: rgb(40 60 160 / 0.8); --a: var(--line); }`,
        steps: [["flip", "document.getElementById('p').classList.add('flip')", 150], ["mid", "", 150], ["end", "", 400]],
    },
    { name: "K6: as K1 under a reset to animation: none", css: `${anim(PAUSED)} .c { animation: none !important; }`, steps: [] },
    { name: "K7: as K1 under a reset to animation-duration: 0.01ms", css: `${anim(PAUSED)} .c { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }`, steps: [] },
    { name: "K8: as K1, each animation finished (a test's animations: disabled)", css: anim(PAUSED), steps: [["finish", "document.getAnimations().forEach((a) => a.finish())"], ["flip", "document.getElementById('p').classList.add('flip')"]] },
    { name: "K9: as K1, each animation cancelled", css: anim(PAUSED), steps: [["cancel", "document.getAnimations().forEach((a) => a.cancel())"]] },
    { name: "K10: a zero-length animation that fills, with a plain declaration beside it", css: anim("ink 0s linear both"), steps: [["flip", "document.getElementById('p').classList.add('flip')"]] },
    { name: "K11: as K1, the play state set running by a host", css: `${anim(PAUSED)} .c { animation-play-state: running !important; }`, steps: [["later", "", 1200], ["flip", "document.getElementById('p').classList.add('flip')"]] },
];

const html = (cell) => `<!doctype html><style>${base} ${cell.css}</style><div id="p">${cell.late ? "" : '<div class="c" id="c"></div>'}</div>`;
const read = () => {
    const c = document.getElementById("c");
    if (!c) return null;
    const cs = getComputedStyle(c);
    return { border: cs.borderTopColor, ink: cs.getPropertyValue("--ink").trim(), anims: document.getAnimations().length };
};

const browser = await type.launch(exe ? { executablePath: exe } : {});
const version = browser.version();
const rows = [];
try {
    for (const cell of cells) {
        const ctx = await browser.newContext();
        const row = { name: cell.name, crashed: false, reads: [], error: null };
        try {
            const pg = await ctx.newPage();
            pg.on("crash", () => (row.crashed = true));
            try {
                await pg.setContent(html(cell), { timeout: 5000 });
                if (cell.late) {
                    await pg.waitForTimeout(200);
                    await pg.evaluate(() => {
                        const c = document.createElement("div");
                        c.className = "c";
                        c.id = "c";
                        document.getElementById("p").append(c);
                    });
                }
                await pg.waitForTimeout(250);
                row.reads.push(["load", await pg.evaluate(read)]);
                for (const [label, js, wait = 250] of cell.steps) {
                    if (js) await pg.evaluate(js);
                    await pg.waitForTimeout(wait);
                    row.reads.push([label, await pg.evaluate(read)]);
                }
            } catch (e) {
                row.error = String(e.message ?? e).split("\n")[0];
            }
        } finally {
            await ctx.close().catch(() => {});
        }
        rows.push(row);
        console.log(`${row.crashed ? "CRASH" : "alive"} | ${cell.name} | ${row.reads.map(([l, r]) => `${l}: ${r?.border} [${r?.ink}] n=${r?.anims}`).join(" ; ")}${row.error ? " | " + row.error : ""}`);
    }
} finally {
    await browser.close().catch(() => {});
}
if (out) writeFileSync(out, JSON.stringify({ engine, version, at: new Date().toISOString(), rows }, null, 1));
