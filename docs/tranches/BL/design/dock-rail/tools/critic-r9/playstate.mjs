// playstate.mjs <engine> <out.json> (the round-9 critic): which Web Animations calls take a CSS
// animation off its animation-play-state, in a plain page (no glass). Four CSS loops (1000 ms,
// infinite); one gets pause() then play(), one has its currentTime set, one its startTime set, one is
// left alone. Then a class sets animation-play-state: paused on all four; 200 ms later each one's
// playState and whether its time still moves. One browser, its context and the browser closed in
// finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const [engine = "chromium", out] = process.argv.slice(2);
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const html = `<!doctype html><style>@keyframes s { to { rotate: 360deg } } i { display:block; width:20px; height:20px; background:#888; animation: s 1000ms linear infinite } .hold i { animation-play-state: paused }</style><i id=a></i><i id=b></i><i id=c></i><i id=d></i>`;
const browser = await pw[engine].launch({ headless: true });
let ctx = null;
const result = { engine, version: browser.version() };
try {
    ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.setContent(html);
    result.cases = await page.evaluate(async () => {
        const wait = (ms) => new Promise((r) => setTimeout(r, ms));
        const frame = () => new Promise((r) => requestAnimationFrame(r));
        await wait(200);
        const an = (id) => document.getElementById(id).getAnimations()[0];
        const a = an("a"), b = an("b"), c = an("c"), d = an("d");
        a.pause(); await frame(); a.play();
        b.currentTime = 100;
        c.startTime = document.timeline.currentTime - 100;
        await wait(100);
        document.documentElement.classList.add("hold");
        await wait(50);
        const t0 = [a, b, c, d].map((x) => +x.currentTime);
        await wait(200);
        return Object.fromEntries([["pause then play", a], ["currentTime set", b], ["startTime set", c], ["untouched", d]].map(([k, x], i) => [k, { playState: x.playState, moved: +(+x.currentTime - t0[i]).toFixed(1) }]));
    });
    await page.close();
} finally {
    if (ctx) await ctx.close();
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 1));
console.log(JSON.stringify(result));
