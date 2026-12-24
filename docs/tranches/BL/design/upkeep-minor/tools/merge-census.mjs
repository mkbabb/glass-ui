// Every class a site hands a glass part, through 11.4.0's cn and this one, against the classes that
// part's own source holds. merge-census.mjs <tree> <11.4.0's class-names.ts> <dir of site trees>
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module"; import { pathToFileURL } from "node:url";
const [tree, was, dir] = process.argv.slice(2);
const { build } = await import(pathToFileURL(createRequire(tree + "/package.json").resolve("rolldown")).href);
const cnOf = async (input) => (await import("data:text/javascript," + encodeURIComponent((await build({ input, write: false })).output[0].code))).cn;
const before = await cnOf(was), after = await cnOf(tree + "/src/components/_shared/class-names.ts");
const walk = (d) => fs.readdirSync(d, { recursive: true, encoding: "utf8" }).filter((f) => /\.(vue|ts)$/.test(f) && !/node_modules|dist\//.test(f)).map((f) => path.join(d, f));
const words = (s) => [...s.matchAll(/(["'`])((?:(?!\1)[^\\\n])*)\1/g)].flatMap((m) => m[2].split(/\s+/)).filter((w) => /^[-!@a-z[][\w:@/.()[\]%*&>,#!+=-]*$/.test(w));
// A part's own classes: every word in quotes in its file and the variant files beside it.
const own = new Map();
for (const f of walk(tree + "/src/components").filter((f) => f.endsWith(".vue"))) {
    const beside = fs.readdirSync(path.dirname(f)).filter((n) => /ariants?\.ts$|^(classes|index)\.ts$/.test(n)).map((n) => path.join(path.dirname(f), n));
    own.set(path.basename(f, ".vue"), new Set([f, ...beside].flatMap((x) => words(fs.readFileSync(x, "utf8").replace(/\/\*[^]*?\*\/|\/\/.*$/gm, "")))));
}
const total = { parts: 0, handed: 0 }; const line = (s, i) => s.slice(0, i).split("\n").length;
for (const site of fs.readdirSync(dir).sort()) {
    let parts = 0, handed = 0; const hits = [];
    for (const f of walk(path.join(dir, site))) {
        const s = fs.readFileSync(f, "utf8"); const names = new Map();
        for (const m of s.matchAll(/import\s+(?:type\s+)?\{([^}]*)\}\s*from\s*["']@mkbabb\/glass-ui[^"']*["']/g)) for (const x of m[1].split(",")) { const [a, b] = x.replace(/\btype /, "").trim().split(/\s+as\s+/); if (/^[A-Z]/.test(a)) names.set(b ?? a, a); }
        const judge = (part, text, at) => {
            parts++; if (!text) return; handed++; const given = text.split(/\s+/).filter(Boolean); const told = new Set();
            const a = before(text), b = after(text); if (a !== b) told.add(`its own string: ${a}  ->  ${b}`);
            for (const w of own.get(part) ?? []) for (const t of given) if (before(w, t) !== after(w, t)) told.add(`${w} + ${t}: ${before(w, t)}  ->  ${after(w, t)}`);
            if (told.size) hits.push(`  ${path.relative(path.join(dir, site), f)}:${at} <${part}> ${[...told].join("; ")}`);
        };
        for (const [local, part] of names) {
            const kebab = local.replace(/(?<!^)(?=[A-Z])/g, "-").toLowerCase();
            for (const m of s.matchAll(new RegExp(`<(?:${local}|${kebab})(?=[\\s>/])((?:"[^"]*"|'[^']*'|[^>"'])*)>`, "g"))) {
                const still = [...m[1].matchAll(/(?<![:\w-])class="([^"]*)"/g)].map((x) => x[1]), bound = [...m[1].matchAll(/(?::|v-bind:)class="([^"]*)"/g)].flatMap((x) => words(x[1]));
                judge(part, [...still, ...bound].join(" ").trim(), line(s, m.index));
            }
            for (const m of s.matchAll(new RegExp(`\\bh\\(\\s*${local}\\b[^,]*,\\s*\\{([^{}]*)`, "g"))) judge(part, [...m[1].matchAll(/\bclass:\s*(["'`])(.*?)\1/g)].map((x) => x[2]).join(" "), line(s, m.index));
        }
    }
    total.parts += parts; total.handed += handed;
    console.log(`${site}: ${parts} glass parts, ${handed} handed a class, ${hits.length} changed`); hits.forEach((h) => console.log(h));
}
console.log(`${total.parts} parts, ${total.handed} handed a class`);
