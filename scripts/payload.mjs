// What a site loads, by the entry it imports, and the one gate on it.
//
//   npm run payload                      every entry against its bound; exits 1 past one
//   node scripts/payload.mjs --print     the same table, exits 0
//   node scripts/payload.mjs --bounds    scripts/data/payload.json as this build would set it
//
// It builds nothing: it reads `dist/`. A script entry's reading is its file, every chunk
// it imports statically and every sheet those import; a stylesheet's is the sheet with
// each `@import` resolved, each file once. Both are gzip bytes. A chunk behind `import()`
// loads later or never, so it is printed beside the entry and not gated.
//
// `scripts/data/payload.json` holds one bound for each entry of the package's `exports`:
// the reading when it was set, a tenth more, up to the next 256 B. An entry under its
// bound needs no edit, so a release moves none. A reading past its bound, or so far under
// it that the bound says nothing, fails until the file is edited by hand, in a commit
// that gives both figures and what the bytes are.
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

export const HEADROOM = 1.1;
/** A bound says nothing when the reading is under three quarters of it and 1 KiB below. */
export const LOOSE = 0.75;
const STEP = 256;

const STATIC_IMPORT = /(?:^|[;}\s])(?:import|export)\s*(?:[^"'`;()]*?\s*from\s*)?["']([^"']+)["']/g;
const DYNAMIC_IMPORT = /\bimport\(\s*["'`]([^"'`]+)["'`]\s*\)/g;
const CSS_IMPORT = /@import\s+(?:url\(\s*)?["']([^"']+)["']\s*\)?[^;]*;/g;
/** The three value.js entries the build keeps external; any other would be inlined. */
const VALUE_ENTRIES = ["color", "css", "easing"].map((name) => `@mkbabb/value.js/${name}`);

const gzip = (text) => (text ? gzipSync(text, { level: 9 }).length : 0);
const packageOf = (id) => id.split("/").slice(0, id.startsWith("@") ? 2 : 1).join("/");

/** One sheet with every `@import` resolved in place, each file once. */
function sheetText(file, seen, problems) {
    if (seen.has(file)) return "";
    seen.add(file);
    return readFileSync(file, "utf8").replace(CSS_IMPORT, (whole, ref) => {
        if (/^(?:https?:)?\/\//.test(ref)) return whole;
        const target = resolve(dirname(file), ref);
        if (existsSync(target)) return sheetText(target, seen, problems);
        problems.push(`${file}: @import "${ref}" does not resolve`);
        return whole;
    });
}

/** The static closure of one script entry: its text, its sheets, its packages, its lazy chunks. */
function scriptClosure(entry, problems) {
    const seen = new Set();
    const sheets = new Set();
    const packages = new Set();
    const lazy = new Set();
    let text = "";
    const visit = (file) => {
        if (seen.has(file)) return;
        seen.add(file);
        const source = readFileSync(file, "utf8");
        text += source;
        for (const [, id] of source.matchAll(DYNAMIC_IMPORT)) {
            if (id.startsWith(".")) lazy.add(resolve(dirname(file), id));
        }
        for (const [, id] of source.matchAll(STATIC_IMPORT)) {
            if (!id.startsWith(".")) {
                packages.add(id);
                continue;
            }
            const target = resolve(dirname(file), id);
            if (!existsSync(target)) problems.push(`${file}: import "${id}" does not resolve`);
            else if (target.endsWith(".css")) sheets.add(target);
            else visit(target);
        }
    };
    visit(entry);
    for (const file of seen) lazy.delete(file);
    return { text, sheets, packages, lazy, files: seen.size };
}

/** Every entry a site can import, read off one built package folder. */
export function readPayload(root) {
    const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));
    const problems = [];
    const entries = {};
    const declared = new Set([
        ...Object.keys(pkg.dependencies ?? {}),
        ...Object.keys(pkg.peerDependencies ?? {}),
    ]);
    for (const [subpath, value] of Object.entries(pkg.exports ?? {})) {
        if (subpath.includes("*")) continue;
        const name = `${pkg.name}${subpath.slice(1)}`;
        const target = typeof value === "string" ? value : (value.import ?? value.default ?? value.style);
        const file = resolve(root, target);
        if (!existsSync(file)) {
            problems.push(`${name}: ${target} is not built`);
            continue;
        }
        if (file.endsWith(".css")) {
            const seen = new Set();
            const css = gzip(sheetText(file, seen, problems));
            entries[name] = { gzip: css, script: 0, sheet: css, files: seen.size, lazy: 0 };
            continue;
        }
        const closure = scriptClosure(file, problems);
        const seen = new Set();
        const sheet = gzip([...closure.sheets].map((path) => sheetText(path, seen, problems)).join("\n"));
        const script = gzip(closure.text);
        const lazy = [...closure.lazy].filter(existsSync);
        entries[name] = {
            gzip: script + sheet,
            script,
            sheet,
            files: closure.files + seen.size,
            lazy: gzip(lazy.map((path) => readFileSync(path, "utf8")).join("\n")),
        };
        for (const id of closure.packages) {
            const owner = packageOf(id);
            if (!declared.has(owner)) problems.push(`${name} reaches ${id}, which package.json does not declare`);
            if (owner === "@mkbabb/value.js" && !VALUE_ENTRIES.includes(id)) {
                problems.push(`${name} reaches ${id}; glass reads value.js by ${VALUE_ENTRIES.join(", ")}`);
            }
        }
        if (/\bcreateLucideIcon\s*=/.test(closure.text)) {
            problems.push(`${name} carries @lucide/vue's own code; the peer must stay external`);
        }
    }
    return { entries, problems: [...new Set(problems)] };
}

export const boundFor = (reading) => Math.ceil((reading * HEADROOM) / STEP) * STEP;

/** One line for each entry past its bound, far under it, or on one side only. */
export function judge(entries, bounds) {
    const failures = [];
    for (const [name, { gzip: reading }] of Object.entries(entries)) {
        const bound = bounds[name];
        if (bound === undefined) failures.push(`${name} has no bound; this build would set ${boundFor(reading)}`);
        else if (reading > bound) failures.push(`${name} is ${reading} B, ${reading - bound} B past its bound of ${bound}`);
        else if (reading < bound * LOOSE && bound - reading > 1024) {
            failures.push(`${name} is ${reading} B, under three quarters of its bound of ${bound}; set it to ${boundFor(reading)}`);
        }
    }
    for (const name of Object.keys(bounds)) {
        if (!(name in entries)) failures.push(`${name} has a bound and no entry`);
    }
    return failures;
}

function main(argv) {
    const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
    const { entries, problems } = readPayload(root);
    if (argv.includes("--bounds")) {
        const bounds = Object.fromEntries(Object.entries(entries).map(([name, { gzip: b }]) => [name, boundFor(b)]));
        console.log(JSON.stringify(bounds, null, 4));
        return problems.length ? 1 : 0;
    }
    const bounds = JSON.parse(readFileSync(resolve(root, "scripts/data/payload.json"), "utf8"));
    const wide = Math.max(...Object.keys(entries).map((name) => name.length));
    console.log(`${"entry".padEnd(wide)}  ${["gzip", "bound", "script", "sheet", "files", "lazy"].map((h) => h.padStart(7)).join(" ")}`);
    for (const [name, e] of Object.entries(entries).sort((a, b) => b[1].gzip - a[1].gzip)) {
        console.log(`${name.padEnd(wide)}  ${[e.gzip, bounds[name] ?? "none", e.script, e.sheet, e.files, e.lazy].map((v) => String(v).padStart(7)).join(" ")}`);
    }
    const failures = [...problems.map((line) => line.replaceAll(`${root}/`, "")), ...judge(entries, bounds)];
    for (const line of failures) console.error(`payload: ${line}`);
    if (!failures.length) console.log(`payload: ${Object.keys(entries).length} entries inside their bounds`);
    return failures.length && !argv.includes("--print") ? 1 : 0;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === realpathSync(process.argv[1])) {
    process.exitCode = main(process.argv.slice(2));
}
