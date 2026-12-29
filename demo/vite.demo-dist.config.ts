import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig, type Plugin } from "vite";
import { baseSize } from "../vite.base-size";
import { darkModeStamp } from "../vite.dark-stamp";
import { partSheets } from "../vite.part-sheets";
import { glassCssTarget } from "../vite.targets";
import { normalizeBackdropFilterPairs } from "../vite.style-fold";

// The paint-judge demo-dist build. This config builds the demo as a static SPA
// so the paint-judge can serve BUILT bytes (`vite preview`) instead of the dev
// server. Real Safari/WebKit renders the dev server as a bare shell (the route
// content never paints in WebKit off the dev transform pipeline); serving the
// built dist makes WebKit captures render real route content.
//
// This is a STANDALONE config (passed via `--config`), so it fully REPLACES the
// root `vite.config.ts` — it does NOT inherit the library `build.lib`/
// `publishStyleAssets` arm. It is a plain app build over the SAME demo entry +
// the SAME plugins + the SAME `@glass` alias the dev demo (`vite` from repo
// root) uses, so what builds here is byte-faithful to `npm run demo:serve`.
//
// The demo entry is the REPO-ROOT `index.html` (which loads `/demo/main.ts`),
// so `root` is the repo root, NOT `demo/`. Styles come through `demo.css`
// (the Tailwind v4 `@import` of the demo source plus the library style cascade)
// processed by the Tailwind v4 vite plugin — no `publishStyleAssets` needed.
const repoRoot = resolve(__dirname, "..");

function normalizeDemoCssAssets(): Plugin {
    return {
        name: "glass-ui:normalize-demo-backdrop-filter",
        generateBundle(_options, bundle) {
            for (const output of Object.values(bundle)) {
                if (
                    output.type !== "asset" ||
                    !output.fileName.endsWith(".css") ||
                    typeof output.source !== "string"
                ) {
                    continue;
                }
                output.source = normalizeBackdropFilterPairs(output.source);
            }
        },
    };
}

// The built page's one stylesheet goes after the boot shell instead of in the head. A
// stylesheet holds back only what follows it, so the shell in `#app` paints on the first
// response, and the app's module script still waits for the styles.
function stylesAfterBootShell(): Plugin {
    return {
        name: "glass-ui:styles-after-boot-shell",
        apply: "build",
        transformIndexHtml: {
            order: "post",
            handler(html) {
                const links = html.match(/\s*<link rel="stylesheet"[^>]*>/g) ?? [];
                const entry = '<script type="module"';
                const bare = links.reduce((page, link) => page.replace(link, ""), html);
                const end = bare.lastIndexOf("<script>");
                if (links.length === 0 || end < 0 || !bare.includes(entry)) {
                    throw new Error("the built index.html has no stylesheet, probe or entry");
                }
                return bare.slice(0, end) + links.join("").trim() + "\n" + bare.slice(end);
            },
        },
    };
}

// Cloudflare Pages reads `_headers` from the deployed directory. The template is
// `demo/_headers`; its CSP allows inline scripts by hash only, and the inline
// scripts (the text face's load, the dark-mode stamp) are known only once the HTML is
// written, so their hashes are computed here from the built index.html rather than
// pasted by hand.
function pagesHeaders(): Plugin {
    let outDir = "";
    return {
        name: "glass-ui:pages-headers",
        apply: "build",
        configResolved(config) {
            outDir = config.build.outDir;
        },
        writeBundle() {
            const html = readFileSync(resolve(outDir, "index.html"), "utf8");
            const hashes = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(
                (m) => `'sha256-${createHash("sha256").update(m[1]).digest("base64")}'`,
            );
            const template = readFileSync(resolve(__dirname, "_headers"), "utf8");
            writeFileSync(
                resolve(outDir, "_headers"),
                template.replaceAll("__INLINE_SCRIPT_HASHES__", hashes.join(" ")),
            );
        },
    };
}

// A request under /assets/ that matches no built file must answer 404, uncached: a
// chunk asked for before a deploy reaches the edge would otherwise get the SPA index
// with a 200 and the `/assets/*` `immutable` header, and Cloudflare caches it by the
// `.js` extension for a year. Pages answers a miss with the nearest `404.html` up the
// tree and serves the SPA index only when there is none, so `assets/404.html` turns
// misses under /assets/ into 404s while every client route still gets the index. Pages
// replaces the Cache-Control of every 404 with `no-store`, so the `immutable` rule
// never reaches a miss. Record: docs/release-infra/asset-miss.md. A root path that names a
// file takes the same walk from /icons/ (demo/public/_redirects).
function pagesAssetMiss(): Plugin {
    return {
        name: "glass-ui:pages-asset-miss",
        apply: "build",
        generateBundle() {
            this.emitFile({
                type: "asset",
                fileName: "assets/404.html",
                source: '<!doctype html>\n<meta charset="utf-8">\n<title>Not found</title>\n<p>No such file.</p>\n',
            });
        },
    };
}

export default defineConfig({
    root: repoRoot,
    // `base: "/"` — the deep-SPA-route asset-resolution fix. A deep route
    // (e.g. `/dock/overview`) must resolve its built `/assets/*.js` from the
    // server root, not relative to the route path.
    base: "/",
    // The icon set, `_redirects` and `icons/404.html`, copied to dist-demo/ as they are.
    publicDir: resolve(__dirname, "public"),
    resolve: {
        // The `@glass` source alias (`@glass/*` → `src/*`), mirrored
        // from the dev `vite.config.ts`. A stale alias = broken build (492 demo
        // call sites resolve through it).
        alias: {
            "@glass": resolve(repoRoot, "src"),
        },
    },
    // `darkModeStamp()` is the SAME plugin the dev server runs (`vite.dark-stamp.ts`,
    // the one module both configs import). It is listed here because this config
    // replaces the root one wholesale: without the line, the BUILT demo — the bytes
    // the paint-judge serves — carries the FOUC the dev server no longer has.
    plugins: [
        tailwindcss(),
        vue(),
        partSheets(),
        darkModeStamp(),
        normalizeDemoCssAssets(),
        stylesAfterBootShell(),
        pagesHeaders(),
        pagesAssetMiss(),
    ],
    css: { postcss: { plugins: [baseSize()] } },
    build: {
        cssTarget: glassCssTarget,
        // A dedicated output dir — NEVER the library `dist/` (which the
        // published package + the d.ts emit own).
        outDir: resolve(repoRoot, "dist-demo"),
        // `pagesHeaders()` sets `immutable` on `/assets/*`: the hashed chunks land here.
        assetsDir: "assets",
        emptyOutDir: true,
    },
});
