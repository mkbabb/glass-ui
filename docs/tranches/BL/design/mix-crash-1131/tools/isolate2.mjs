// isolate2.mjs <engine> <out.json>
// Round two of isolate.mjs: the `color` property as the resolver, read by currentcolor.
// Plain pages, no glass: which ways of handing two host mixes to one color-mix() end the
// page. Each cell is a fresh context; the browser and every context close in finally.
// engine: webkit (the build Playwright 1.61.1 resolves, 2311), webkit-2287, chromium.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine = "webkit", out] = process.argv.slice(2);
const exe = engine === "webkit-2287" ? `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` : undefined;
const type = engine === "chromium" ? chromium : webkit;

// Host values: a translucent mix as a preset writes it, a mix of two colours, and the
// wedding site's first hairline (a mix with a calc() share).
const M1 = "color-mix(in srgb, rgb(40 30 20) 55%, transparent)";
const M2 = "color-mix(in oklab, rgb(0 0 200) 40%, rgb(0 160 0 / 0.5))";
const MW = "color-mix(in oklab, oklch(55% 0.11 82) calc(var(--g) * 100%), oklch(from oklch(55% 0.11 82) l c h / 0.5))";
const reg = (n, inh = true, init = "transparent") => `@property ${n} { syntax: "<color>"; inherits: ${inh}; initial-value: ${init}; }`;
const edge = (a, b) => `color-mix(in srgb, ${a} calc(var(--t) * 100%), ${b})`;

const cells = [
    { name: "control: two unregistered host mixes in one mix", css: `#p { --a: ${M1}; --b: ${M2}; } #c { border-color: ${edge("var(--a)", "var(--b)")}; }` },
    { name: "R1: color takes one host mix, the edge mixes currentcolor with the other", css: `#p { --a: ${M1}; --b: ${M2}; } #c { color: var(--a); border-color: ${edge("currentcolor", "var(--b)")}; }` },
    { name: "R1b: as R1, the other arm first", css: `#p { --a: ${M1}; --b: ${M2}; } #c { color: var(--a); border-color: ${edge("var(--b)", "currentcolor")}; }` },
    { name: "R2: color inherited from the parent", css: `#p { --a: ${M1}; --b: ${M2}; color: var(--a); } #c { border-color: ${edge("currentcolor", "var(--b)")}; }` },
    { name: "R3: the site's calc() mix on both", css: `@property --g { syntax: "<number>"; inherits: true; initial-value: 0.4; } #p { --a: ${MW}; } #c { color: var(--a); border-color: ${edge("currentcolor", "var(--a)")}; }` },
    { name: "R4: R1 wrapped in a relative colour (the capsule seam)", css: `#p { --a: ${M1}; --b: ${M2}; } #c { color: var(--a); border-color: rgb(from ${edge("currentcolor", "var(--b)")} r g b / calc(alpha * 0.5)); }` },
    { name: "R5: color through a registered carrier holding a mix", css: `${reg("--ra")} #p { --ra: ${M1}; --b: ${M2}; } #c { color: var(--ra); border-color: ${edge("currentcolor", "var(--b)")}; }` },
    { name: "R6: color a host mix that holds currentcolor", css: `#p { color: rgb(10 20 30); --a: color-mix(in srgb, currentcolor 40%, transparent); --b: ${M2}; } #c { color: var(--a); border-color: ${edge("currentcolor", "var(--b)")}; }` },
    { name: "R7: R1 with a translucent host mix of var(--foreground) (the spec's form)", css: `#p { --foreground: rgb(28 25 23); --a: color-mix(in srgb, var(--foreground) 55%, transparent); --b: color-mix(in srgb, var(--foreground) 30%, transparent); } #c { color: var(--a); border-color: ${edge("currentcolor", "var(--b)")}; }` },
    { name: "R8: currentcolor in both arms, color a host mix", css: `#p { --a: ${M1}; } #c { color: var(--a); border-color: ${edge("currentcolor", "currentcolor")}; }` },
];

const page = (css) => `<!doctype html><style>@property --t { syntax: "<number>"; inherits: true; initial-value: 0.5; }
#c { width: 120px; height: 40px; border: 4px solid transparent; } ${css}</style>
<div id="g"><div id="p"><div id="c"></div></div></div>`;

const browser = await type.launch(exe ? { executablePath: exe } : {});
const version = browser.version();
const rows = [];
try {
    for (const cell of cells) {
        const ctx = await browser.newContext();
        try {
            const pg = await ctx.newPage();
            let crashed = false;
            pg.on("crash", () => (crashed = true));
            let border = null, carriers = null, error = null;
            try {
                await pg.setContent(page(cell.css), { timeout: 5000 });
                await pg.waitForTimeout(350);
                [border, carriers] = await pg.evaluate(() => {
                    const c = document.getElementById("c");
                    const cs = getComputedStyle(c);
                    return [cs.borderTopColor, "color " + cs.color];
                });
            } catch (e) {
                error = String(e.message ?? e).split("\n")[0];
            }
            rows.push({ name: cell.name, crashed, border, carriers, error });
            console.log(`${crashed ? "CRASH" : "alive"} | ${cell.name} | ${border} | ${carriers}${error ? " | " + error : ""}`);
        } finally {
            await ctx.close().catch(() => {});
        }
    }
} finally {
    await browser.close().catch(() => {});
}
const result = { engine, version, at: new Date().toISOString(), rows };
if (out) writeFileSync(out, JSON.stringify(result, null, 2));
