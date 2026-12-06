#!/usr/bin/env node
// edges.mjs <dist-dir>: the edge paths row 165's own witness leaves out, through the same
// Cloudflare Pages handler bundle the build seat's emulate.mjs builds (cache/cf/<sha>/pages.mjs).
import { existsSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
const CACHE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/demo-site/cache/cf/5f05841d4d4a4a67fee5ddc0150309b5ed782069";
const { generateHandler, parseRedirects, parseHeaders, createMetadataObject } = await import(pathToFileURL(join(CACHE, "pages.mjs")).href);
const dist = resolve(process.argv[2]);
const read = (n) => (existsSync(join(dist, n)) ? readFileSync(join(dist, n), "utf8") : "");
const redirects = parseRedirects(read("_redirects"));
const headers = parseHeaders(read("_headers"));
for (const bad of [...redirects.invalid, ...headers.invalid]) console.log(`INVALID ${JSON.stringify(bad)}`);
const metadata = createMetadataObject({ redirects, headers });
const CONTROL = new Set(["/_headers", "/_redirects", "/_routes.json", "/_worker.js"]);
const TYPES = { html: "text/html; charset=utf-8", js: "application/javascript", css: "text/css", svg: "image/svg+xml", png: "image/png", webmanifest: "application/manifest+json" };
async function serve(path, method = "GET") {
    const res = await generateHandler({
        request: new Request(`https://glass.babb.dev${path}`, { method }),
        metadata,
        logError: (e) => { throw e; },
        findAssetEntryForPath: async (p) => { const f = join(dist, p); return !CONTROL.has(p) && existsSync(f) && statSync(f).isFile() ? p : null; },
        getAssetKey: (e) => e,
        negotiateContent: () => ({ encoding: null }),
        fetchAsset: async (key) => ({ body: new Blob([readFileSync(join(dist, key))]).stream(), contentType: TYPES[key.split(".").pop()] ?? "application/octet-stream" }),
    });
    const body = method === "GET" ? await res.text() : "";
    const h = (n) => res.headers.get(n) ?? "";
    return `${String(res.status).padEnd(3)} ${h("content-type").padEnd(26)} ${String(body.length).padStart(6)} B  cc: ${h("cache-control") || "-"}${h("location") ? `  -> ${h("location")}` : ""}${body.includes("No such file") ? "  [the miss page]" : ""}`;
}
const paths = ["/404.html", "/icons/404", "/assets/404", "/FAVICON.SVG", "/favicon.svg?v=2", "/a.b.c", "/.env", "/favicon%2Esvg",
    "/dock/overview.png", "/data/metric.json", "/.well-known/security.txt", "/assets/sub/x.js", "/icons/", "/icons", "/index.html?x=1", "/index",
    "/sitemap.xml", "/apple-touch-icon-120x120.png", "/manifest.json", "/browserconfig.xml", "/_redirects", "/_headers"];
for (const p of paths) console.log(`${(await serve(p)).padEnd(90)} ${p}`);
console.log(`${(await serve("/favicon.svg", "HEAD")).padEnd(90)} HEAD /favicon.svg`);
