// scale.mjs <base rev> <cure rev>: a site's sheet (Tailwind, then glass's styles) compiled over each rev.
// Prints what a site's scale utilities and `var()` reads resolve to. No browser.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
const T = new URL("../trees/t", import.meta.url).pathname;
const require = createRequire(join(T, "package.json"));
const reqTw = createRequire(require.resolve("@tailwindcss/vite"));
const { compile, optimize } = await import(pathToFileURL(reqTw.resolve("@tailwindcss/node")));
const { Scanner } = await import(pathToFileURL(reqTw.resolve("@tailwindcss/oxide")));
const CLS = ["rounded", "rounded-xs", "rounded-lg", "rounded-xl", "rounded-2xl", "shadow-sm", "shadow-lg", "rounded-mark", "rounded-control", "rounded-surface", "rounded-panel", "rounded-badge", "rounded-button"];
const VARS = ["--radius", "--radius-xs", "--radius-sm", "--radius-md", "--radius-lg", "--radius-xl", "--radius-2xl", "--radius-3xl", "--shadow-sm", "--shadow-md", "--shadow-lg", "--radius-mark", "--radius-control", "--radius-surface"];
const out = {};
for (const rev of process.argv.slice(2)) {
    const d = mkdtempSync(join(T, ".scale-"));
    try {
        execFileSync("sh", ["-c", `git -C '${T}' archive ${rev} src | tar -x -C '${d}'`]);
        const css = `@import "tailwindcss" source(none);\n@import "tw-animate-css";\n@import "./src/styles/index.css";\n`;
        const run = async (candidates) => {
            const c = await compile(css, { base: d, onDependency() {} });
            return c.build(candidates);
        };
        // A site's own component, as Tailwind's scanner reads it: classes, and a `var()` in a style block.
        const vue = `<template><div class="${CLS.join(" ")}"/></template><style scoped>.a{${VARS.map((v) => `border:var(${v})`).join(";")}}</style>`;
        const scanned = new Scanner({}).scanFiles([{ content: vue, extension: "vue" }]);
        const [none, all] = [await run([]), await run(scanned)];
        const vals = (s, v) => [...s.matchAll(new RegExp(`(?<![\\w-])${v}:\\s*([^;]+);`, "g"))].map((m) => m[1].replace(/\s+/g, " "));
        const rule = (s, c) => (s.match(new RegExp(`\\.${c} \\{([^}]*)\\}`)) ?? [])[1]?.replace(/\s+/g, " ").trim() ?? "no rule";
        out[rev] = {
            unread: Object.fromEntries(VARS.map((v) => [v, vals(none, v)])),
            read: Object.fromEntries(VARS.map((v) => [v, vals(all, v)])),
            classes: Object.fromEntries(CLS.map((c) => [c, rule(all, c)])),
        };
    } finally { rmSync(d, { recursive: true, force: true }); }
}
const revs = process.argv.slice(2);
for (const k of ["classes", "read", "unread"]) for (const n of Object.keys(out[revs[0]][k])) console.log(k, n, "|", revs.map((r) => { const v = out[r][k][n]; return Array.isArray(v) ? v.join(" ; ") || "absent" : v; }).join("  =>  "));
writeFileSync(new URL("../readings/scale.json", import.meta.url), JSON.stringify(out, null, 1));
