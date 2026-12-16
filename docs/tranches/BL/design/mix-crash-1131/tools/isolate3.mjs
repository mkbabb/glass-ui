// isolate3.mjs <engine> <out.json>
// Round three: which arms WebKit 2311 counts as unresolved, and the last candidate
// resolvers (a registered plain colour, a paused animation, light-dark()).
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
    { name: "S0: control, two mixes, no var() and no calc()", css: `#c { border-color: color-mix(in srgb, ${M1}, ${M2}); }` },
    { name: "S1: color plain, currentcolor in both arms", css: `#c { color: red; border-color: ${edge("currentcolor", "currentcolor")}; }` },
    { name: "S2: color plain, currentcolor and a host mix", css: `#p { --b: ${M2}; } #c { color: red; border-color: ${edge("currentcolor", "var(--b)")}; }` },
    { name: "S3: color a host mix, currentcolor and a plain colour", css: `#p { --a: ${M1}; } #c { color: var(--a); border-color: ${edge("currentcolor", "red")}; }` },
    { name: "S4: a registered carrier holding a plain colour, and a host mix", css: `${reg("--ra")} #p { --ra: red; --b: ${M2}; } #c { border-color: ${edge("var(--ra)", "var(--b)")}; }` },
    { name: "S5: a registered carrier holding a relative colour of a plain colour, and a host mix", css: `${reg("--ra")} #p { --fg: rgb(28 25 23); --ra: rgb(from var(--fg) r g b / 0.08); --b: ${M2}; } #c { border-color: ${edge("var(--ra)", "var(--b)")}; }` },
    { name: "S6: a relative colour of a plain colour (the library token), and a host mix", css: `#p { --fg: rgb(28 25 23); --d: rgb(from var(--fg) r g b / 0.08); --b: ${M2}; } #c { border-color: ${edge("var(--d)", "var(--b)")}; }` },
    { name: "S7: a registered carrier held by a paused animation on a host mix, and a host mix", css: `${reg("--ra", false)} @keyframes hold { from { --ra: ${M1}; } to { --ra: ${M1}; } } #p { --b: ${M2}; } #c { animation: hold 1s paused both; border-color: ${edge("var(--ra)", "var(--b)")}; }` },
    { name: "S8: light-dark() of plain colours, and a host mix", css: `:root { color-scheme: light dark; } #p { --b: ${M2}; } #c { border-color: ${edge("light-dark(red, blue)", "var(--b)")}; }` },
    { name: "S9: a registered carrier holding a relative colour of a host mix, and a host mix", css: `${reg("--ra")} #p { --ra: rgb(from ${M1} r g b); --b: ${M2}; } #c { border-color: ${edge("var(--ra)", "var(--b)")}; }` },
    { name: "S10: transparent and a host mix (a fade of one end)", css: `#p { --b: ${M2}; } #c { border-color: ${edge("transparent", "var(--b)")}; }` },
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
