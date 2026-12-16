// isolate.mjs <engine> <out.json>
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
    { name: "control: plain colours in both arms", css: `#p { --a: red; --b: blue; } #c { border-color: ${edge("var(--a)", "var(--b)")}; }` },
    { name: "control: one host mix, other plain", css: `#p { --a: ${M1}; --b: blue; } #c { border-color: ${edge("var(--a)", "var(--b)")}; }` },
    { name: "A: two unregistered host mixes on the parent", css: `#p { --a: ${M1}; --b: ${M2}; } #c { border-color: ${edge("var(--a)", "var(--b)")}; }` },
    { name: "A2: the same mix in both arms (the site's pair)", css: `#p { --a: ${M1}; } #c { border-color: ${edge("var(--a)", "var(--a)")}; }` },
    { name: "A3: the site's calc() mix in both arms", css: `@property --g { syntax: "<number>"; inherits: true; initial-value: 0.4; } #p { --a: ${MW}; } #c { border-color: ${edge("var(--a)", "var(--a)")}; }` },
    { name: "B: registered carriers set on the parent to the host mixes", css: `${reg("--ra")} ${reg("--rb")} #p { --ra: ${M1}; --rb: ${M2}; } #c { border-color: ${edge("var(--ra)", "var(--rb)")}; }` },
    { name: "B2: registered carriers on the parent, read from unregistered host vars on the grandparent", css: `${reg("--ra")} ${reg("--rb")} #g { --a: ${M1}; --b: ${M2}; } #p { --ra: var(--a); --rb: var(--b); } #c { border-color: ${edge("var(--ra)", "var(--rb)")}; }` },
    { name: "B3: as B2 with the site's calc() mix in both", css: `@property --g { syntax: "<number>"; inherits: true; initial-value: 0.4; } ${reg("--ra")} ${reg("--rb")} #g { --a: ${MW}; } #p { --ra: var(--a); --rb: var(--a); } #c { border-color: ${edge("var(--ra)", "var(--rb)")}; }` },
    { name: "C: registered carriers set on the same element that mixes them", css: `${reg("--ra")} ${reg("--rb")} #p { --a: ${M1}; --b: ${M2}; } #c { --ra: var(--a); --rb: var(--b); border-color: ${edge("var(--ra)", "var(--rb)")}; }` },
    { name: "D: as C with inherits: false", css: `${reg("--ra", false)} ${reg("--rb", false)} #p { --a: ${M1}; --b: ${M2}; } #c { --ra: var(--a); --rb: var(--b); border-color: ${edge("var(--ra)", "var(--rb)")}; }` },
    { name: "E: as B2 with a transition on the carriers", css: `${reg("--ra")} ${reg("--rb")} #g { --a: ${M1}; --b: ${M2}; } #p { --ra: var(--a); --rb: var(--b); transition: --ra 200ms, --rb 200ms; } #c { border-color: ${edge("var(--ra)", "var(--rb)")}; }` },
    { name: "F: registered carriers holding a currentcolor mix", css: `${reg("--ra")} ${reg("--rb")} #p { color: rgb(10 20 30); --ra: color-mix(in srgb, currentcolor 40%, transparent); --rb: ${M2}; } #c { border-color: ${edge("var(--ra)", "var(--rb)")}; }` },
    { name: "G: registered carriers, the mix wrapped in a relative colour (the capsule seam)", css: `${reg("--ra")} ${reg("--rb")} #p { --ra: ${M1}; --rb: ${M2}; } #c { border-color: rgb(from ${edge("var(--ra)", "var(--rb)")} r g b / calc(alpha * 0.5)); }` },
    { name: "H: unregistered, the mix wrapped in a relative colour (the capsule seam)", css: `#p { --a: ${M1}; --b: ${M2}; } #c { border-color: rgb(from ${edge("var(--a)", "var(--b)")} r g b / calc(alpha * 0.5)); }` },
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
                    return [cs.borderTopColor, [cs.getPropertyValue("--ra"), cs.getPropertyValue("--rb")].join(" | ")];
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
