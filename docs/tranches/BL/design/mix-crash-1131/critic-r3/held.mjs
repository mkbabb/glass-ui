// held.mjs <engine> <port>: the README's held sentence on the real dock, read settled. Each
// cell sets data-held on the dock, turns the plate's transition off (as the release spec's
// edge test does), and reads the edge at t = 0 and t = 1. One browser; each context and the
// browser close in finally.
const [engine = "chromium", port = "5861"] = process.argv.slice(2);
const { chromium, webkit } = await import("/Users/mkbabb/Programming/glass-ui/node_modules/playwright-core/index.mjs");
const type = engine === "chromium" ? chromium : webkit;
const P = { red: "rgb(200 0 0)", blue: "rgb(0 0 200)", green: "rgb(0 160 0)", yellow: "rgb(200 200 0)" };
const cells = [
    ["d red, f blue", { d: P.red, f: P.blue }],
    ["d red, f blue, c green", { d: P.red, f: P.blue, c: P.green }],
    ["d red, f blue, e yellow", { d: P.red, f: P.blue, e: P.yellow }],
    ["d red, f blue, e yellow, c green", { d: P.red, f: P.blue, e: P.yellow, c: P.green }],
    ["d red, f blue, c green, static", { d: P.red, f: P.blue, c: P.green, mode: "static" }],
];
const browser = await type.launch();
try {
    for (const [name, q] of cells) {
        const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
        try {
            const page = await ctx.newPage();
            let crashed = false;
            page.on("crash", () => (crashed = true));
            await page.goto(`http://127.0.0.1:${port}/tests-visual/crit/crit-harness.html?${new URLSearchParams(q)}`, { timeout: 15000 });
            await page.locator(".crit-dock .dock-plate").first().waitFor({ timeout: 8000 });
            const r = await page.evaluate(async () => {
                const plate = document.querySelector(".crit-dock .dock-plate");
                const read = (t) => {
                    plate.style.setProperty("--dock-expand-t", String(t));
                    const v = getComputedStyle(plate).borderTopColor;
                    plate.style.removeProperty("--dock-expand-t");
                    return v;
                };
                plate.style.setProperty("transition", "none");
                const rest = [read(0), read(1)];
                document.querySelector(".crit-dock").setAttribute("data-held", "");
                await new Promise((d) => setTimeout(d, 300));
                return { rest, held: [read(0), read(1)] };
            });
            console.log(`${crashed ? "CRASH" : "alive"} | ${engine} ${browser.version()} | ${name} | rest t0 ${r.rest[0]} t1 ${r.rest[1]} | held t0 ${r.held[0]} t1 ${r.held[1]}`);
        } catch (e) {
            console.log(`ERROR | ${engine} | ${name} | ${String(e?.message ?? e).split("\n")[0].slice(0, 120)}`);
        } finally {
            await ctx.close().catch(() => {});
        }
    }
} finally {
    await browser.close().catch(() => {});
}
