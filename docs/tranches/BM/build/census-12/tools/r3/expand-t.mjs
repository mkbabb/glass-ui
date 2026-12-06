// Round 3: can a site's script and a site's rule read --dock-expand-t where they read --dock-morph-t?
// Three arms, each with the rules copied verbatim from glass:
//   A. release/11.2.0 at 24cb192d1: the @property at src/components/dock/styles/index.css:109-113 and the four
//      --dock-expand-t rules at styles/morph.css:51-66; the morph value written inline as useDockMorph.ts:102/:107 do.
//      (The round-2 critic's witness, tools/critic-r2/expand-t.mjs, repeated.)
//   B. arm A with --dock-expand-t registered as <number>, the registration a carrier that derives it in CSS would need.
//   C. 11.3.0's carrier on bl/dock/wi8 at eeda4cc64: the @property at styles/index.css:86-90, the two class rules at
//      styles/morph.css:17-24, and the carrier's inline writes: --dock-expand-t as e.toFixed(4) on the root
//      (useDockBody.ts:1005-1009, called at mount :714, every frame :1019 and at rest :1180), and --dock-morph-t only
//      while a posture travels (:1022), removed at rest (:1177).
// Each state is read the way the site scripts read the root today (el.style.getPropertyValue: atlas
// useRailPosture.ts:33, daraksha SiteDock.vue:100) and with getComputedStyle. gaggle's two fold rules
// (dashboard/src/report/styles/dock.css:79, :89 at site-r-w6) are read as computed opacity on a leaving layer, on
// arm A with --dock-morph-t and on arm C with the census's rewrite on --dock-expand-t.
// node expand-t.mjs chromium|webkit   (one browser, one context, both closed in finally)
import { chromium, webkit } from "playwright";

const name = process.argv[2] === "webkit" ? "webkit" : "chromium";
const engine = name === "webkit" ? webkit : chromium;
const MORPH_PROP = `@property --dock-morph-t { syntax: "<number>"; inherits: true; initial-value: 0; }`;
const BASE = `${MORPH_PROP}
.glass-dock.expanded, .glass-dock.always-expanded { --dock-expand-t: 1; }
.glass-dock.collapsed { --dock-expand-t: 0; }
.glass-dock.expanded[data-morphing], .glass-dock.always-expanded[data-morphing] { --dock-expand-t: var(--dock-morph-t); }
.glass-dock.collapsed[data-morphing] { --dock-expand-t: calc(1 - var(--dock-morph-t)); }`;
const REG = `@property --dock-expand-t { syntax: "<number>"; inherits: true; initial-value: 0; }`;
const WI8 = `${MORPH_PROP}
.glass-dock.expanded, .glass-dock.always-expanded { --dock-expand-t: 1; }
.glass-dock.collapsed { --dock-expand-t: 0; }`;
// gaggle's rules as they stand, and as the census rewrites them
const GAGGLE_OLD = `
.r-dock.glass-dock[data-morphing] .dock-layer.is-leaving { opacity: clamp(0, calc((0.42 - var(--dock-morph-t)) / 0.12), 1); }
.r-dock.glass-dock.collapsed[data-morphing] .dock-layer.is-leaving { opacity: clamp(0, calc((0.12 - var(--dock-morph-t)) / 0.12), 1); }`;
const GAGGLE_NEW = `
.r-dock.glass-dock[data-morphing] .dock-layer.is-leaving { opacity: clamp(0, calc((0.42 - var(--dock-expand-t)) / 0.12), 1); }
.r-dock.glass-dock.collapsed[data-morphing] .dock-layer.is-leaving { opacity: clamp(0, calc((0.12 - (1 - var(--dock-expand-t))) / 0.12), 1); }`;

const ARMS = [
    { arm: "A 11.2.0", css: BASE + GAGGLE_OLD, carrier: "base" },
    { arm: "B 11.2.0 + <number>", css: REG + BASE + GAGGLE_OLD, carrier: "base" },
    { arm: "C 11.3.0 carrier", css: WI8 + GAGGLE_NEW, carrier: "wi8" },
];
// [label, open, morphing, travel progress t (0..1 along this travel), e = expand-t]
const STATES = [
    ["collapsed, at rest", false, false, null, 0],
    ["expanded, at rest", true, false, null, 1],
    ["folding, travel 0.04", false, true, 0.04, 0.96],
    ["folding, travel 0.4", false, true, 0.4, 0.6],
    ["opening, travel 0.35", true, true, 0.35, 0.35],
];

const browser = await engine.launch({ headless: true });
let context;
try {
    context = await browser.newContext();
    const page = await context.newPage();
    console.log(`${name} ${browser.version()}`);
    for (const { arm, css, carrier } of ARMS) {
        await page.setContent(`<!doctype html><style>${css}</style><div id="d" class="r-dock glass-dock"><div id="l" class="dock-layer is-leaving"></div></div>`);
        const rows = await page.evaluate(
            ({ STATES, carrier }) => {
                const el = document.getElementById("d");
                const layer = document.getElementById("l");
                return STATES.map(([label, open, morphing, t, e]) => {
                    el.className = `r-dock glass-dock ${open ? "expanded" : "collapsed"}`;
                    el.toggleAttribute("data-morphing", morphing);
                    el.removeAttribute("style");
                    if (carrier === "base") {
                        if (morphing) el.style.setProperty("--dock-morph-t", String(t));
                    } else {
                        el.style.setProperty("--dock-expand-t", e.toFixed(4));
                        if (morphing) el.style.setProperty("--dock-morph-t", (open ? e : 1 - e).toFixed(4));
                    }
                    const style = el.style.getPropertyValue("--dock-expand-t");
                    const computed = getComputedStyle(el).getPropertyValue("--dock-expand-t").trim();
                    const opacity = morphing ? getComputedStyle(layer).opacity : "";
                    return { label, style, computed, num: parseFloat(computed), e, opacity };
                });
            },
            { STATES, carrier },
        );
        console.log(`  ${arm}`);
        for (const r of rows)
            console.log(
                `    ${r.label.padEnd(22)} style=${JSON.stringify(r.style).padEnd(9)} computed=${JSON.stringify(r.computed).padEnd(17)} parseFloat=${String(r.num).padEnd(5)} expected=${String(r.e).padEnd(5)} ${r.opacity === "" ? "" : `leaving-layer opacity=${r.opacity}`}`,
            );
    }
} finally {
    await context?.close();
    await browser.close();
}
