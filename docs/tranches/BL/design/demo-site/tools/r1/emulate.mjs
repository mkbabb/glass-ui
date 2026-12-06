#!/usr/bin/env node
// emulate.mjs <dist-dir> <tree>: serve a built dist-demo through Cloudflare Pages' own
// asset handler, with its _headers and _redirects parsed by Pages' own parsers, and
// assert the demo's file contract. Adapted from docs/release-infra/asset-miss/emulate.mjs
// (same pinned commit), which reads no _redirects.
//
// Sources: handler.ts, the rules engine, parseRedirects, parseHeaders and
// createMetadataObject from cloudflare/workers-sdk at the commit below, fetched once into
// the lane's cache/cf/<sha>/ and bundled with the repo's rolldown. No preservation cache,
// no early hints, no encodings. Content types come from the map below (Pages types an
// asset by its extension at upload); the preview read gives the served types.
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const SHA = "5f05841d4d4a4a67fee5ddc0150309b5ed782069";
const CACHE = join("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/demo-site/cache/cf", SHA);
const [distArg, treeArg] = process.argv.slice(2);
if (!distArg || !treeArg) throw new Error("usage: emulate.mjs <dist-dir> <tree>");
const dist = resolve(distArg);
const tree = resolve(treeArg);

async function pages() {
    const bundle = join(CACHE, "pages.mjs");
    if (!existsSync(bundle)) {
        writeFileSync(join(CACHE, "packages/workers-shared/asset-worker/src/handler.ts"), "export const REDIRECTS_VERSION = 1;\n");
        writeFileSync(
            join(CACHE, "entry.ts"),
            [
                'export { generateHandler } from "./packages/pages-shared/asset-server/handler";',
                'export { parseRedirects } from "./packages/workers-shared/utils/configuration/parseRedirects";',
                'export { parseHeaders } from "./packages/workers-shared/utils/configuration/parseHeaders";',
                'export { createMetadataObject } from "./packages/pages-shared/metadata-generator/createMetadataObject";',
            ].join("\n"),
        );
        const { rolldown } = await import(createRequire("/Users/mkbabb/Programming/glass-ui/package.json").resolve("rolldown"));
        const build = await rolldown({
            input: join(CACHE, "entry.ts"),
            platform: "node",
            resolve: { alias: { "@cloudflare/workers-shared": join(CACHE, "packages/workers-shared") } },
        });
        await build.write({ file: bundle, format: "esm" });
    }
    return import(pathToFileURL(bundle).href);
}

const TYPES = {
    html: "text/html; charset=utf-8",
    js: "application/javascript",
    css: "text/css; charset=utf-8",
    woff2: "font/woff2",
    svg: "image/svg+xml",
    png: "image/png",
    webmanifest: "application/manifest+json",
};
const CONTROL = new Set(["/_headers", "/_redirects", "/_routes.json", "/_worker.js"]);
const { generateHandler, parseRedirects, parseHeaders, createMetadataObject } = await pages();
const read = (name) => (existsSync(join(dist, name)) ? readFileSync(join(dist, name), "utf8") : "");
const redirects = parseRedirects(read("_redirects"));
const headers = parseHeaders(read("_headers"));
for (const bad of [...redirects.invalid, ...headers.invalid]) console.log(`INVALID ${JSON.stringify(bad)}`);
const metadata = createMetadataObject({ redirects, headers });
const csp = read("_headers").match(/Content-Security-Policy: (.+)/)?.[1].trim();

async function serve(path) {
    const errors = [];
    const res = await generateHandler({
        request: new Request(`https://glass.babb.dev${path}`),
        metadata,
        logError: (e) => errors.push(e),
        findAssetEntryForPath: async (p) => {
            const file = join(dist, p);
            return !CONTROL.has(p) && existsSync(file) && statSync(file).isFile() ? p : null;
        },
        getAssetKey: (entry) => entry,
        negotiateContent: () => ({ encoding: null }),
        fetchAsset: async (key) => ({
            body: new Blob([readFileSync(join(dist, key))]).stream(),
            contentType: TYPES[key.split(".").pop()] ?? "application/octet-stream",
        }),
    });
    const bytes = (await res.arrayBuffer()).byteLength;
    if (errors.length) throw errors[0];
    const h = (name) => res.headers.get(name) ?? "";
    return { status: res.status, type: h("content-type"), cache: h("cache-control"), csp: h("content-security-policy"), location: h("location"), bytes };
}

const routes = ["/"];
for (const section of readdirSync(join(tree, "demo/stories"))) {
    const file = join(tree, "demo/stories", section, "routes.ts");
    if (!existsSync(file)) continue;
    const text = readFileSync(file, "utf8");
    const id = text.match(/\bid: "([^"]+)"/)[1];
    routes.push(`/${id}`, ...[...text.matchAll(/\{ id: "([^"]+)"/g)].map((m) => `/${id}/${m[1]}`));
}
routes.push("/no/such/route", "/nosuchroute");

const assets = readdirSync(join(dist, "assets"));
const pick = (ext) => assets.find((f) => f.endsWith(`.${ext}`) && f !== "404.html");
// The icon set as the cure builds it: the file each path must answer, from the cure's own
// demo/public/icons (a dist without the folder answers none of them).
const ICONS = ["favicon.svg", "apple-touch-icon.png", "manifest.webmanifest"];
const iconSrc = (name) => join("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/demo-site/trees/cure/demo/public/icons", name);
const cases = [
    ...routes.map((path) => ({ path, kind: "route" })),
    ...["js", "css", "woff2"].map((ext) => ({ path: `/assets/${pick(ext)}`, kind: "hit" })),
    ...["/assets/served-check-miss.js", "/assets/nope-Zz9.css", "/assets/"].map((path) => ({ path, kind: "miss" })),
    ...ICONS.flatMap((name) => [`/icons/${name}`, `/${name}`].map((path) => ({ path, kind: "icon", name }))),
    ...["/favicon.ico", "/apple-touch-icon-precomposed.png", "/site.webmanifest", "/robots.txt", "/served-check-miss.png", "/icons/nope.png"].map((path) => ({ path, kind: "miss" })),
    { path: "/index.html", kind: "index" },
    ...["/assets/404.html", "/icons/404.html"].map((path) => ({ path, kind: "info" })),
];

const expect = {
    route: (r) => r.status === 200 && r.type.startsWith("text/html") && !r.cache.includes("immutable") && r.csp === csp,
    hit: (r) => r.status === 200 && !r.type.startsWith("text/html") && r.cache.includes("immutable") && r.csp === csp,
    miss: (r) => r.status === 404 && r.cache === "no-store",
    icon: (r, c) => r.status === 200 && r.type === TYPES[c.name.split(".").pop()] && r.bytes === statSync(iconSrc(c.name)).size && !r.cache.includes("immutable"),
    index: (r) => r.status === 308 && r.location === "/",
    info: () => true,
};
let failed = 0;
const seen = new Map();
for (const c of cases) {
    const r = await serve(c.path);
    const ok = expect[c.kind](r, c);
    if (!ok) failed++;
    const row = `${c.kind.padEnd(5)} ${String(r.status).padEnd(3)} ${r.type.padEnd(26)} ${String(r.bytes).padStart(6)} B  cache-control: ${r.cache || "-"}${r.location ? ` -> ${r.location}` : ""}${r.csp === csp ? " +csp" : ""}`;
    if (c.kind === "route" && ok) seen.set(row.replace(/\s+\d+ B/, ""), (seen.get(row.replace(/\s+\d+ B/, "")) ?? 0) + 1);
    else console.log(`${ok ? "ok  " : "FAIL"} ${row}  ${c.path}`);
}
for (const [row, n] of seen) console.log(`ok   ${row}  (${n} client routes)`);
console.log(failed ? `demo file contract FAILS: ${failed} of ${cases.length}` : `demo file contract holds: ${cases.length} requests (${routes.length} client routes)`);
process.exit(failed ? 1 : 0);
