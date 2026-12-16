// Whether the engine paints the new picture of a named element during a view transition,
// with no author rule on the pseudo-elements: a plain named box, one without a class, one
// in the flow, and one whose colour changes in the update. The old picture is hidden by a
// hold at opacity 0, so the box shows only if its new picture paints.
// Usage: node probe-named-new.mjs chromium|webkit  (run through guarded; prints JSON).
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
import { PNG } from "/Users/mkbabb/Programming/glass-ui/node_modules/pngjs/lib/png.js";

const name = process.argv[2] === "webkit" ? "webkit" : "chromium";
const browser = await (name === "webkit" ? webkit : chromium).launch();
const boxes = {
    absolute: "position:absolute;left:100px;top:100px",
    flow: "margin:100px 0 0 100px",
};
const out = { engine: name };
try {
    for (const [key, place] of Object.entries(boxes))
        for (const hideOld of [false, true])
            for (const change of [false, true]) {
                const context = await browser.newContext({ viewport: { width: 400, height: 300 } });
                try {
                    const page = await context.newPage();
                    await page.setContent(`<style>
                        body{margin:0;background:#fff}
                        .g{${place};width:80px;height:80px;background:#00f;view-transition-name:g}
                        ::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation-duration:2s}
                        ${hideOld ? "@keyframes gone{from{opacity:0}to{opacity:0}}::view-transition-old(g){animation-name:gone}" : ""}
                    </style><div class="g"></div>`);
                    await page.evaluate(async (c) => {
                        const vt = document.startViewTransition(() => {
                            document.body.style.background = "#000";
                            if (c) document.querySelector(".g").style.background = "#0f0";
                        });
                        await vt.ready;
                        await new Promise((r) => setTimeout(r, 1000));
                    }, change);
                    const png = PNG.sync.read(await page.screenshot());
                    const at = (x, y) => [...png.data.subarray((y * png.width + x) * 4, (y * png.width + x) * 4 + 3)];
                    out[`${key} hideOld=${hideOld} change=${change}`] = { box: at(140, 140), ground: at(20, 20) };
                } finally {
                    await context.close();
                }
            }
} finally {
    await browser.close();
}
console.log(JSON.stringify(out, null, 1));
