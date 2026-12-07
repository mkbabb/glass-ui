// fvopt.mjs <engine>: does focus({ focusVisible: false }) keep :focus-visible off when the
// previously focused element matched it (the Select's return after a pointer pick)?
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const browser = await pw[process.argv[2]].launch({ headless: true });
try {
    const ctx = await browser.newContext();
    try {
        const page = await ctx.newPage();
        await page.setContent(`<button id=t>Trigger</button><div id=o tabindex=-1>Row</div><script>t.addEventListener("pointerdown", (e) => e.preventDefault())</script>`);
        const r = await page.locator("#t").boundingBox();
        await page.mouse.click(r.x + 4, r.y + 4);
        const out = await page.evaluate(() => {
            const t = document.getElementById("t"), o = document.getElementById("o");
            o.focus();
            const rowFv = o.matches(":focus-visible");
            t.focus({ preventScroll: true });
            const plain = t.matches(":focus-visible");
            o.focus();
            t.focus({ preventScroll: true, focusVisible: false });
            const opt = t.matches(":focus-visible");
            return { rowFv, plain, opt };
        });
        console.log(process.argv[2], browser.version(), JSON.stringify(out));
    } finally {
        await ctx.close();
    }
} finally {
    await browser.close();
}
