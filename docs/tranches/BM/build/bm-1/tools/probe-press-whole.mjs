// A press in the first frames of a turn, read whole: what its pointerdown, mousedown, pointerup,
// mouseup and click meet, whether a control that answers pointerdown ran, where focus lands, and
// whether typing then reaches a text field. Chromium at CPU rates 1, 4 and 8 on a long page
// (1,500 glass panels); both engines on a page whose own work in the task that turns the theme
// takes 120 ms (a click listener after the toggle's), with the next press sent 20 or 60 ms
// after the toggle's, while that task still runs, so it is handled before the engine's next
// frame. "held" presses down in the window and lifts 300 ms later.
// Usage: guarded -- node probe-press-whole.mjs <engine> <label>   (on trees/t as it stands)
import { writeFileSync } from "node:fs";
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
import { build } from "/Users/mkbabb/Programming/glass-ui/node_modules/vite/dist/node/index.js";
import vue from "/Users/mkbabb/Programming/glass-ui/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import tailwindcss from "/Users/mkbabb/Programming/glass-ui/node_modules/@tailwindcss/vite/dist/index.mjs";

const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1";
const T = `${L}/trees/t`;
const [engineName, label] = process.argv.slice(2);
const engine = engineName === "webkit" ? webkit : chromium;
const built = await build({
    configFile: false, logLevel: "silent", root: T, plugins: [tailwindcss(), vue()],
    resolve: { alias: { "@glass": `${T}/src` } },
    define: { "process.env.NODE_ENV": JSON.stringify("production") },
    build: { write: false, minify: false, cssCodeSplit: false,
        lib: { entry: `${T}/tests/components/dark-mode-toggle/theme-turn.fixture.ts`, formats: ["iife"], name: "fixture" } },
});
let js = "", css = "";
for (const o of [built].flat()) for (const f of o.output) f.type === "chunk" ? (js += f.code) : f.fileName.endsWith(".css") && (css += f.source);

const cases = [];
for (const rate of process.env.ONLY_KEY ? [] : engineName === "chromium" ? [1, 4, 8] : [1])
    for (const target of ["pd", "field"])
        for (const gap of [0, 20, 40]) cases.push({ rate, target, gap, slow: false, held: false, long: rate > 1 });
for (const target of process.env.ONLY_KEY ? [] : ["pd", "field"])
    for (const held of [false, true])
        for (const gap of [20, 60]) cases.push({ rate: 1, target, gap, slow: true, held, long: false });
for (const target of ["pd", "field"]) cases.push({ rate: 1, target, gap: 20, slow: true, held: false, long: false, key: true });
for (const target of ["pd", "field"]) cases.push({ rate: 1, target, gap: 20, slow: true, held: false, long: false, touch: true });
// The field holds words and the press falls between them: where does the caret go?
cases.push({ rate: 1, target: "field", gap: 20, slow: true, held: false, long: false, filled: true });

const out = { engine: engineName, label, cases: {} };
const browser = await engine.launch();
try {
    for (const c of cases) {
        const ctx = await browser.newContext({ viewport: { width: 900, height: 900 }, colorScheme: "light", hasTouch: !!c.touch });
        try {
            const p = await ctx.newPage();
            await p.route("**/*", (r) => r.fulfill({ contentType: "text/html", body: `<!doctype html><style>${css}</style>` }));
            await p.goto("http://glass.test/");
            await p.addScriptTag({ content: js });
            await p.evaluate(() => window.fixture.mount({}));
            await p.evaluate(([slow, long]) => {
                const b = document.createElement("button");
                b.id = "pd"; b.textContent = "Opens on press";
                b.style.cssText = "position:fixed;left:600px;top:40px;width:160px;height:44px";
                window.pd = 0; window.clicks = 0;
                b.addEventListener("pointerdown", () => window.pd++);
                b.addEventListener("click", () => window.clicks++);
                const f = document.createElement("input");
                f.id = "field"; f.style.cssText = "position:fixed;left:600px;top:120px;width:160px;height:32px";
                document.body.append(b, f);
                window.ev = [];
                for (const k of ["pointerdown", "mousedown", "pointerup", "mouseup", "click", "focusin", "touchstart", "touchend"])
                    addEventListener(k, (e) => ev.push([k, e.isTrusted ? "" : "given", e.target.id || e.target.tagName,
                        // What the page's own hit test says inside the window, for a press the engine gave to <html>.
                        e.isTrusted && e.target === document.documentElement && e.clientX ? "under:" + (document.elementFromPoint(e.clientX, e.clientY)?.id || document.elementFromPoint(e.clientX, e.clientY)?.tagName) : ""]), true);
                // After the toggle's own handler, in the same task, as a site's click work would be.
                if (slow) document.getElementById("toggle").addEventListener("click", () => {
                    const t = performance.now(); while (performance.now() - t < 120); });
                if (long) { const m = document.createElement("section"); m.innerHTML = "<p class='glass-resting'>words <b>and</b> more</p>".repeat(1500); document.body.append(m); }
            }, [c.slow, c.long]);
            await p.waitForTimeout(500);
            if (c.rate > 1) await (await ctx.newCDPSession(p)).send("Emulation.setCPUThrottlingRate", { rate: c.rate });
            const at = (id) => p.evaluate((i) => { const r = document.getElementById(i).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, id);
            const [tx, ty] = await at("toggle");
            let [ox, oy] = await at(c.target);
            if (c.filled) {
                await p.evaluate(() => (document.getElementById("field").value = "aaaa bbbb cccc dddd")); ox -= 40;
                out.caretAt = await p.evaluate(([x, y]) => {
                    const c = document.caretPositionFromPoint?.(x, y);
                    const r = document.caretRangeFromPoint?.(x, y);
                    return { position: c && [c.offsetNode.nodeName, c.offsetNode.id, c.offset], range: r && [r.startContainer.nodeName, r.startContainer.id, r.startOffset] };
                }, [ox, oy]);
            }
            await p.mouse.move(tx, ty);
            await p.waitForTimeout(200);
            // On the busy page the second press is sent while the first is still handled.
            if (c.key) await p.evaluate(() => document.getElementById("toggle").focus());
            const first = c.key ? p.keyboard.press("Space") : c.touch ? p.touchscreen.tap(tx, ty) : (async () => { await p.mouse.down(); await p.mouse.up(); })();
            if (!c.slow) await first;
            if (c.gap) await p.waitForTimeout(c.gap);
            if (c.touch) await p.touchscreen.tap(ox, oy);
            else {
                await p.mouse.move(ox, oy);
                await p.mouse.down();
                if (c.held) await p.waitForTimeout(300);
                await p.mouse.up();
            }
            await first;
            await p.waitForTimeout(900);
            if (c.target === "field") await p.keyboard.type("ab");
            await p.waitForTimeout(100);
            const key = `x${c.rate}${c.long ? " long" : ""} ${c.target} gap=${c.gap}${c.slow ? " busy click" : ""}${c.held ? " held" : ""}${c.key ? " key" : ""}${c.filled ? " filled" : ""}${c.touch ? " touch" : ""}`;
            out.cases[key] = await p.evaluate(() => ({
                dark: document.documentElement.classList.contains("dark"),
                pd: window.pd,
                clicks: window.clicks,
                focused: document.activeElement?.id || document.activeElement?.tagName,
                focusVisible: document.activeElement?.matches(":focus-visible") ?? null,
                field: document.getElementById("field").value,
                caret: document.getElementById("field").selectionStart,
                met: ev.some((e) => e[0] === "pointerdown" && e[2] === "HTML" && !e[1]),
                ev: ev.slice(3).map((e) => e.join(" ").replace(/ +/g, " ").trim()),
            }));
        } finally { await ctx.close(); }
    }
} finally {
    await browser.close();
}
writeFileSync(`${L}/readings/probe/press-whole-${label}${process.env.ONLY_KEY ? "-key-touch" : ""}-${engineName}.json`, JSON.stringify(out, null, 1));
for (const [k, v] of Object.entries(out.cases)) console.log(k, JSON.stringify({ ...v, ev: v.ev.join(", ") }));
