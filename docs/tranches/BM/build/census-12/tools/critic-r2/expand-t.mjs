// Round-2 critic: can a site's script read --dock-expand-t, the successor the --dock-morph-t row names?
// The rules are the base's, copied verbatim: the @property at src/components/dock/styles/index.css:109-113 and
// the four --dock-expand-t rules at src/components/dock/styles/morph.css:51-66 (release/11.2.0 at 24cb192d1).
// Each case reads the dock root the way the two site scripts do today (el.style.getPropertyValue, atlas
// useRailPosture.ts:33 and daraksha SiteDock.vue:100) and the way a script would have to (getComputedStyle).
// node expand-t.mjs chromium|webkit   (one browser, one context, both closed in finally)
import { chromium, webkit } from "playwright";

const engine = process.argv[2] === "webkit" ? webkit : chromium;
const CSS = `
@property --dock-morph-t { syntax: "<number>"; inherits: true; initial-value: 0; }
.glass-dock.expanded, .glass-dock.always-expanded { --dock-expand-t: 1; }
.glass-dock.collapsed { --dock-expand-t: 0; }
.glass-dock.expanded[data-morphing], .glass-dock.always-expanded[data-morphing] { --dock-expand-t: var(--dock-morph-t); }
.glass-dock.collapsed[data-morphing] { --dock-expand-t: calc(1 - var(--dock-morph-t)); }
`;
const browser = await engine.launch({ headless: true });
let context;
try {
    context = await browser.newContext();
    const page = await context.newPage();
    await page.setContent(`<!doctype html><style>${CSS}</style><div id="d" class="glass-dock"></div>`);
    const rows = await page.evaluate(() => {
        const el = document.getElementById("d");
        const read = (label, cls, morphing, inline) => {
            el.className = `glass-dock ${cls}`;
            el.toggleAttribute("data-morphing", morphing);
            el.removeAttribute("style");
            if (inline != null) el.style.setProperty("--dock-morph-t", String(inline));
            const styleRead = el.style.getPropertyValue("--dock-expand-t");
            const computed = getComputedStyle(el).getPropertyValue("--dock-expand-t").trim();
            const m = parseFloat(el.style.getPropertyValue("--dock-morph-t"));
            const open = !el.classList.contains("collapsed");
            const today = morphing && !Number.isNaN(m) ? (open ? m : 1 - m) : open ? 1 : 0;
            return { label, styleRead: JSON.stringify(styleRead), computed: JSON.stringify(computed), parsed: parseFloat(computed), today };
        };
        return [
            read("collapsed, at rest", "collapsed", false, null),
            read("expanded, at rest", "expanded", false, null),
            read("folding, morph-t 0.4", "collapsed", true, 0.4),
            read("opening, morph-t 0.4", "expanded", true, 0.4),
        ];
    });
    console.log(`${process.argv[2] ?? "chromium"} ${browser.version()}`);
    for (const r of rows)
        console.log(`  ${r.label.padEnd(22)} style=${r.styleRead.padEnd(4)} computed=${r.computed.padEnd(18)} parseFloat=${String(r.parsed).padEnd(4)} today's site formula=${r.today}`);
} finally {
    await context?.close();
    await browser.close();
}
