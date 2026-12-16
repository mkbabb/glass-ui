// What each engine offers the theme turn: view transitions, their typed form, the
// active-transition probes, view-transition-class, the pseudo animations in
// document.getAnimations(), and the forced-colours and contrast emulation.
// Usage: node probe-engines.mjs chromium|webkit  (run through guarded; prints JSON).
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";

const name = process.argv[2] === "webkit" ? "webkit" : "chromium";
const engine = name === "webkit" ? webkit : chromium;
const browser = await engine.launch();
const out = { engine: name, version: browser.version() };
try {
    for (const opts of [{}, { forcedColors: "active" }, { contrast: "more" }]) {
        let context;
        try {
            context = await browser.newContext(opts);
        } catch (e) {
            out[JSON.stringify(opts)] = `newContext threw: ${String(e).slice(0, 120)}`;
            continue;
        }
        try {
            const page = await context.newPage();
            await page.setContent(`<style>
                body{background:#fff;color:#000}
                .x{view-transition-name:x;view-transition-class:k;width:40px;height:40px;background:red}
                ::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation-duration:2s}
            </style><div class="x"></div><p>t</p>`);
            out[JSON.stringify(opts)] = await page.evaluate(async () => {
                const r = {};
                r.forced = matchMedia("(forced-colors: active)").matches;
                r.more = matchMedia("(prefers-contrast: more)").matches;
                r.vt = typeof document.startViewTransition === "function";
                r.typesSelector = CSS.supports("selector(:active-view-transition-type(theme))");
                r.activeSelector = CSS.supports("selector(:active-view-transition)");
                r.activeProp = "activeViewTransition" in document;
                r.vtClass = CSS.supports("view-transition-class", "k");
                r.vtClassPseudo = (() => {
                    try {
                        const s = new CSSStyleSheet();
                        s.replaceSync("::view-transition-group(.k){opacity:1}");
                        return s.cssRules.length;
                    } catch (e) {
                        return String(e);
                    }
                })();
                if (!r.vt) return r;
                let inside = null;
                const vt = r.typesSelector
                    ? document.startViewTransition({ update: () => { inside = document.documentElement.matches(":active-view-transition"); document.body.style.background = "#000"; }, types: ["theme"] })
                    : document.startViewTransition(() => { inside = document.documentElement.matches(":active-view-transition"); document.body.style.background = "#000"; });
                await vt.ready;
                r.matchesInsideUpdate = inside;
                const anims = document.getAnimations();
                r.anims = anims.map((a) => [a.constructor.name, a.effect?.target?.tagName, a.effect?.pseudoElement, a.effect?.getTiming?.().duration]);
                r.typeMatches = r.typesSelector ? document.documentElement.matches(":active-view-transition-type(theme)") : null;
                const vtAnims = anims.filter((a) => a.effect?.pseudoElement?.startsWith("::view-transition"));
                vtAnims.forEach((a) => a.pause());
                vtAnims.forEach((a) => (a.currentTime = 1000));
                await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
                r.seeked = vtAnims.map((a) => a.currentTime);
                vtAnims.forEach((a) => a.reverse());
                r.reversedRates = vtAnims.map((a) => a.playbackRate);
                const t0 = performance.now();
                await vt.finished;
                r.finishedAfterReverseMs = Math.round(performance.now() - t0);
                return r;
            });
        } finally {
            await context.close();
        }
    }
} finally {
    await browser.close();
}
console.log(JSON.stringify(out, null, 1));
