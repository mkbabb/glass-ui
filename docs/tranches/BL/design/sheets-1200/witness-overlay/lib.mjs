// Builds the witness page from a tree, serves it from memory and opens one context a cell.
import { createRequire, registerHooks } from "node:module";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
export const here = fileURLToPath(new URL(".", import.meta.url));
const T = `${here}../trees/w`;
const require = createRequire(`${T}/package.json`);
const imp = async (n) => import(pathToFileURL(require.resolve(n)).href);
export const ENG = process.argv.includes("webkit") ? "webkit" : "chromium";
export const BUILD = (process.argv.find((a) => a.startsWith("--build=")) ?? "--build=cure").slice(8);
export const ONLY = (process.argv.find((a) => a.startsWith("--only=")) ?? "").slice(7);
export const APP = (process.argv.find((a) => a.startsWith("--app=")) ?? "--app=app").slice(6);
const OUT = `${here}../trees/out/${BUILD}`;

export async function buildPage(name) {
    const { build } = await import(`${T}/node_modules/vite/dist/node/index.js`);
    const tailwind = (await import(`${T}/node_modules/@tailwindcss/vite/dist/index.mjs`)).default;
    const vue = (await import(`${T}/node_modules/@vitejs/plugin-vue/dist/index.mjs`)).default;
    // On release/12.0.0 a part's sheet loads with its script, by the tree's own plugin; its helpers import each other with no extension.
    registerHooks({ resolve(at, c, next) { try { return next(at, c); } catch (e) { if (at.startsWith(".")) return next(`${at}.ts`, c); throw e; } } });
    const parts = existsSync(`${T}/vite.part-sheets.ts`) ? (await import(`${T}/vite.part-sheets.ts`)).partSheets() : [];
    const alias = [{ find: "@glass", replacement: `${T}/src` }, ...["vue", "reka-ui"].map((n) => ({ find: new RegExp(`^${n}$`), replacement: require.resolve(n).replace(/index\.js$/, n === "vue" ? "dist/vue.runtime.esm-bundler.js" : "index.js") }))];
    const out = await build({
        configFile: false, logLevel: "warn", root: T, plugins: [tailwind(), vue(), ...parts], resolve: { alias, dedupe: ["vue", "reka-ui"] },
        define: { "process.env.NODE_ENV": '"production"' },
        build: { write: false, minify: false, cssCodeSplit: false, lib: { entry: `${here}${APP}/main.ts`, formats: ["iife"], name: "wit" }, rollupOptions: { output: { inlineDynamicImports: true } } },
    });
    let js = "", css = "";
    for (const o of [out].flat()) for (const f of o.output) f.type === "chunk" ? (js += f.code) : f.fileName.endsWith(".css") && (css += String(f.source));
    mkdirSync(`${here}../trees/out/${name}`, { recursive: true });
    writeFileSync(`${here}../trees/out/${name}/w.js`, js); writeFileSync(`${here}../trees/out/${name}/w.css`, css);
    console.log(name, js.length, css.length);
}

export async function open() {
    const pw = require("playwright");
    let browser = await pw[ENG].launch(); const version = browser.version();
    /** A browser that stops answering is closed, and the next cell gets a new one. */
    const limit = (p, ms, what) => { let t; return Promise.race([p, new Promise((_, no) => { t = setTimeout(() => no(new Error(`${what} hung`)), ms); })]).finally(() => clearTimeout(t)); };
    const [js, css] = ["w.js", "w.css"].map((f) => readFileSync(`${OUT}/${f}`, "utf8"));
    const rows = []; const started = new Date().toString();
    /** One cell: a fresh context, the scene mounted, `fn(page)` giving `{ pass, ...reading }`. */
    async function cell(name, { scene, opts = {}, w = 1440, h = 900, touch = w === 390, dark = false, site = "", frame = false, motion = "no-preference" }, fn) {
        if (ONLY && !ONLY.split("|").some((o) => name.includes(o))) return;
        let ctx; const make = () => limit(browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch && ENG === "chromium", colorScheme: dark ? "dark" : "light", reducedMotion: motion }), 20000, "newContext");
        let row;
        const run = async () => {
            ctx = await make();
            const page = await ctx.newPage(); page.setDefaultTimeout(4000);
            const errors = []; page.on("pageerror", (e) => errors.push(String(e).split("\n")[0]));
            await page.route("**/*", (r) => {
                const u = new URL(r.request().url());
                if (u.pathname === "/w.js") return r.fulfill({ contentType: "text/javascript; charset=utf-8", body: js });
                if (u.pathname === "/w.css") return r.fulfill({ contentType: "text/css; charset=utf-8", body: css });
                if (u.pathname === "/outer") return r.fulfill({ contentType: "text/html", body: '<!doctype html><button id="outside" style="display:block;height:60px;width:200px">Outside</button><iframe src="/" style="width:800px;height:500px"></iframe>' });
                if (u.pathname === "/inner") return r.fulfill({ contentType: "text/html", body: '<!doctype html><button style="width:180px;height:100px">Inner</button>' });
                if (u.pathname === "/") return r.fulfill({ contentType: "text/html; charset=utf-8", body: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/w.css"><style data-site>${site}</style></head><body><script src="/w.js"></script></body></html>` });
                return r.fulfill({ status: 204, body: "" });
            });
            await page.goto(frame ? "http://w.test/outer" : "http://w.test/", { timeout: 20000 });
            const f = frame ? page.frames().find((x) => x.url() === "http://w.test/") : page;
            await f.waitForFunction(() => !!window.w);
            await f.evaluate(([s, o]) => window.w.mount(s, o), [scene, { ...opts, dark }]);
            await page.waitForTimeout(200);
            const r = await fn(f, page); row = { cell: name, ...r }; if (errors.length) row.errors = [...new Set(errors)];
        };
        try { await limit(run(), 60000, "cell"); } catch (e) { row = { cell: name, pass: false, error: String(e).split("\n")[0] }; }
        try { await limit(ctx?.close(), 10000, "close"); } catch { await limit(browser.close(), 10000, "browser").catch(() => {}); browser = await pw[ENG].launch(); }
        rows.push(row); console.log(`${row.pass ? "PASS" : "FAIL"} ${name} ${row.pass ? "" : JSON.stringify({ ...row, cell: undefined, pass: undefined })}`);
    }
    async function done(script) {
        await limit(browser.close(), 15000, "browser").catch(() => {});
        const fails = rows.filter((r) => !r.pass).length;
        const at = new Date().toString();
        if (!ONLY) { const p = `${here}../readings/${script}-${BUILD}-${ENG}.json`; writeFileSync(p, JSON.stringify({ eng: ENG, version, build: BUILD, started, at, cells: rows.length, fails, rows }, null, 1)); }
        console.log(`${script} ${BUILD} ${ENG}: ${rows.length - fails} of ${rows.length} pass`);
        process.exitCode = fails ? 1 : 0;
    }
    return { cell, done };
}
export const wait = (page, ms) => page.waitForTimeout(ms);
if (process.argv[1]?.endsWith("lib.mjs")) await buildPage(process.argv[2] ?? "cure");
