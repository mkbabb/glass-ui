import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { baseSize } from "./vite.base-size";
import { darkModeStamp } from "./vite.dark-stamp";
import {
    libraryEntries,
    libraryExternal,
    libraryFileName,
    vueOptions,
} from "./vite.library";
import { publishStyleAssets } from "./vite.style-assets";
import { partSheets, publishPartSheets } from "./vite.part-sheets";
import { glassCssTarget, glassLightningcss } from "./vite.targets";

export default defineConfig({
    // BH.B2.0 — the `@glass` source alias (`@glass/*` → `src/*`). Decouples the
    // demo's deep-relative `../../src/...` imports from src depth so a later src
    // move is a one-line target change, not a 492-site rewrite. Vite needs its
    // own `resolve.alias` (the demo dev server + any demo build); vitest does not
    // read this (it has the twin in `vitest.config.ts`); tsconfig carries the
    // type-plane `paths` twin. Inert in the library `build.lib` arm — src entries
    // import relatively, the demo files are not entries.
    resolve: {
        alias: {
            "@glass": resolve(__dirname, "src"),
        },
    },
    // The demo's dependency scan starts from its one page. Left to itself, Vite crawls every html
    // file in the tree (built demos and visual-test harnesses among them), and one that fails
    // stops the scan, so nothing is pre-bundled and the first visit reloads as deps are found.
    optimizeDeps: { entries: ["index.html"] },
    // The demo's icon set, served at the dev server's root. The library build copies none
    // of it (`copyPublicDir: false` below).
    publicDir: "demo/public",
    plugins: [
        tailwindcss(),
        vue(vueOptions),
        partSheets(),
        darkModeStamp(),
        // The ONE publish lifecycle: JS/SFC-CSS/declarations/relays/styles are
        // staged outside `dist/`, verified as a complete tuple, then atomically
        // renamed into place. Declarations come from the repo-native `vue-tsc
        // --project tsconfig.build.json` (spawned inside the plugin), NOT from a
        // dts plugin with its own bundled TypeScript pin.
        publishPartSheets(),
        publishStyleAssets(),
    ],
    // Cross-repo dev-resolution contract-v2
    // (docs/precepts/cross-repo-dev-resolution.md §2).
    // glass-ui consumes `@mkbabb/keyframes.js`. Under contract-v2 the
    // `development` condition is abrogated fleet-wide: there is no longer a
    // `development`-branch in any `@mkbabb/*` `exports` map, so the consumer
    // half is struck too. A bare `@mkbabb/keyframes.js` specifier resolves
    // through the sibling's `exports` map to its built `dist/` via the `file:`
    // symlink in `node_modules` — `import`/`default`, the same path dev and
    // prod alike. keyframes.js's `build:watch` keeps that `dist/` fresh while
    // the demo runs (`npm run dev`). For the library `build` below keyframes.js
    // is `external` (vite.library libraryExternal) and never bundled at all.
    // The `fs.allow` widening that the `development` condition once required
    // (to reach a sibling's `src/` over the `/@fs/` channel) is gone with it —
    // `dist/` resolves inside `node_modules`, no widening needed.
    // The SFC sheets are lowered to `glassCssTarget` by lightningcss, which must never lower
    // `light-dark()` (vite.targets.ts, U/B8 N-1).
    // Every `rem` reads the base size a page may set (vite.base-size.ts).
    css: { lightningcss: glassLightningcss, postcss: { plugins: [baseSize()] } },
    build: {
        cssTarget: glassCssTarget,
        copyPublicDir: false,
        // The parts' sheets are written by `publishPartSheets`; Vite emits none.
        cssCodeSplit: true,
        lib: {
            entry: libraryEntries(__dirname),
            name: "GlassUI",
            fileName: libraryFileName,
            formats: ["es"],
        },
        rolldownOptions: {
            external: libraryExternal,
            // No `//#region src/…` comments: a chunk's text says nothing of where a file sits.
            experimental: { attachDebugInfo: "none" },
            output: {
                // BB.W-PAYLOAD-DEFER (scope 3) — the canonical Vite-8 `manualChunks`
                // recipe, shipped as the LIVE reference (the verified-by-build
                // copy-paste a consumer lifts). The single-arg
                // Rolldown-compatible form, ordered glass-ui → vueuse → vendor so the
                // node_modules catch-all never swallows the two named splits (both
                // resolve under node_modules). NEVER set `output.advancedChunks`
                // alongside it — Rolldown IGNORES `manualChunks` when both are set.
                //
                // In glass-ui's OWN library build every `@mkbabb`/`@vueuse` peer is
                // `external` (vite.library libraryExternal), so this recipe is inert
                // here (no peer is bundled to split) — it is the CONSUMER reference,
                // verified to load + survive the build, not a library-output change.
                // A consumer building an APP that depends on glass-ui drops this
                // recipe into their `build.rollupOptions.output` to isolate the
                // glass-ui chunk from app code.
                manualChunks(id: string) {
                    if (id.includes("@mkbabb/glass-ui")) return "glass-ui";
                    if (id.includes("@vueuse")) return "vueuse";
                    if (id.includes("node_modules")) return "vendor";
                },
            },
        },
    },
});
