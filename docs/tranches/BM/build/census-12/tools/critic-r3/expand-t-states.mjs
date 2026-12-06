// Critic, round 3: two states the census's witness (tools/r3/expand-t.mjs) leaves out, on 11.3.0's carrier as
// bl/dock/wi8 at eeda4cc64 has it.
//   1. The mount frame. useDockBody.ts:1257-1260 writes nothing at mount; its first write of --dock-expand-t is
//      sync("mount") inside a requestAnimationFrame. Until then the root's style has no --dock-expand-t, and only
//      the class rules (styles/morph.css:17-24) give a value.
//   2. A content change in the open dock. useDockBody.ts:825-833 sets [data-morphing] on any layout change, not
//      only a posture's (W-I.8 R-10: "[data-morphing] also opens on a content change"), and writes
//      --dock-morph-t only while a posture travels (:1022), so it reads its @property initial value, 0
//      (styles/index.css:86-90), while --dock-expand-t rests at 1 (:1180, e = 1 open).
// gaggle's rule at dashboard/src/report/styles/dock.css:79 (site-r-w6) is read on a leaving layer in state 2,
// as it stands and as the census rewrites it.
// node expand-t-states.mjs chromium|webkit   (one browser, one context, both closed in finally)
import { chromium, webkit } from "playwright";

const name = process.argv[2] === "webkit" ? "webkit" : "chromium";
const engine = name === "webkit" ? webkit : chromium;
const WI8 = `@property --dock-morph-t { syntax: "<number>"; inherits: true; initial-value: 0; }
.glass-dock.expanded, .glass-dock.always-expanded { --dock-expand-t: 1; }
.glass-dock.collapsed { --dock-expand-t: 0; }`;
const OLD79 = `.r-dock.glass-dock[data-morphing] .dock-layer.is-leaving { opacity: clamp(0, calc((0.42 - var(--dock-morph-t)) / 0.12), 1); }`;
const NEW79 = `.r-dock.glass-dock[data-morphing] .dock-layer.is-leaving { opacity: clamp(0, calc((0.42 - var(--dock-expand-t)) / 0.12), 1); }`;

const browser = await engine.launch({ headless: true });
let context;
try {
    context = await browser.newContext();
    const page = await context.newPage();
    console.log(`${name} ${browser.version()}`);
    for (const [arm, rule] of [["as it stands (dock.css:79)", OLD79], ["the census's rewrite", NEW79]]) {
        await page.setContent(`<!doctype html><style>${WI8}${rule}</style><div id="d" class="r-dock glass-dock expanded"><div id="l" class="dock-layer is-leaving"></div></div>`);
        const r = await page.evaluate(() => {
            const el = document.getElementById("d");
            const layer = document.getElementById("l");
            const read = () => ({
                style: el.style.getPropertyValue("--dock-expand-t"),
                computed: getComputedStyle(el).getPropertyValue("--dock-expand-t").trim(),
            });
            // 1. the mount frame: open, no inline write yet
            const mount = read();
            const scriptRead = parseFloat(mount.style);
            // 2. a content change in the open dock: [data-morphing], no --dock-morph-t, --dock-expand-t at rest 1
            el.style.setProperty("--dock-expand-t", (1).toFixed(4));
            el.setAttribute("data-morphing", "");
            const content = { ...read(), leavingOpacity: getComputedStyle(layer).opacity };
            return { mount, scriptRead: String(scriptRead), content };
        });
        console.log(`  ${arm}`);
        console.log(`    mount frame, open:            style=${JSON.stringify(r.mount.style)} parseFloat(style)=${r.scriptRead} computed=${JSON.stringify(r.mount.computed)}`);
        console.log(`    content change, open dock:    style=${JSON.stringify(r.content.style)} leaving-layer opacity=${r.content.leavingOpacity}`);
    }
} finally {
    await context?.close();
    await browser.close();
}
