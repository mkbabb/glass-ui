// Every ordered pair of one or two classes a family through glass's cn and through
// tailwind-merge 3.6 (its own table and test), and the pairs they answer differently.
// merge-pairs.mjs <tree> <tailwind-merge dir>
import { createRequire } from "node:module"; import { pathToFileURL } from "node:url";
// Then the same pairs with the first, the second or both important, the mark at either end.
const [tree, tm] = process.argv.slice(2);
const { build } = await import(pathToFileURL(createRequire(tree + "/package.json").resolve("rolldown")).href).catch(() => ({}));
const out = await build({ input: tree + "/src/components/_shared/class-names.ts", write: false });
const { cn } = await import("data:text/javascript," + encodeURIComponent(out.output[0].code));
const { twMerge } = await import(pathToFileURL(tm + "/dist/bundle-mjs.mjs").href);
const S = ["", "x", "y", "t", "r", "b", "l", "s", "e", "bs", "be"];
const C = [
    ...S.flatMap((s) => [`p${s}-2`, `m${s}-2`, `-m${s}-1`, `scroll-m${s}-1`, `scroll-p${s}-1`, s ? `border-${s}` : "border", s ? `border-${s}-2` : "border-2", s ? `border-${s}-red-500` : "border-red-500"]),
    "border-0", "border-[3px]", "border-spacing-1", "border-spacing-x-1", "border-spacing-y-1",
    "inset-0", "-inset-1", "inset-x-1", "inset-y-1", "top-1", "-top-1", "right-1", "bottom-1", "left-1", "start-1", "end-1", "inset-s-1", "inset-e-1", "inset-bs-1", "inset-be-1",
    "gap-1", "gap-x-1", "gap-y-1", "w-4", "h-4", "size-4", "min-w-0", "max-h-4",
    "flex-1", "flex-auto", "flex-none", "flex-[2_1_0]", "grow", "grow-0", "shrink", "shrink-0", "basis-4", "flex", "flex-row", "flex-wrap",
    "text-lg", "text-lg/7", "text-sm", "leading-6", "leading-none", "tracking-tight", "font-medium", "font-sans", "text-red-500", "text-center",
    "overflow-hidden", "overflow-x-auto", "overflow-y-auto", "overscroll-none", "overscroll-x-none", "overscroll-y-contain", "line-clamp-2", "line-clamp-none", "block", "hidden", "truncate",
    "translate-1", "-translate-1/2", "translate-x-1", "-translate-x-1/2", "translate-y-1", "translate-z-1", "translate-none", "translate-3d", "scale-50", "scale-x-50", "rotate-1",
    "touch-none", "touch-auto", "touch-manipulation", "touch-pan-x", "touch-pan-left", "touch-pan-y", "touch-pinch-zoom",
    "normal-nums", "ordinal", "slashed-zero", "lining-nums", "oldstyle-nums", "tabular-nums", "proportional-nums", "diagonal-fractions", "stacked-fractions",
    "@container", "@container/main", "@container-size", "@container-normal", "inset-shadow-sm", "inset-ring", "ring-2", "shadow-lg",
    ...["", "-t", "-r", "-b", "-l", "-s", "-e", "-tl", "-tr", "-br", "-bl", "-ss", "-se", "-ee", "-es"].flatMap((c) => [`rounded${c}-lg`, `rounded${c}`]),
    "relative", "z-10", "opacity-50", "bg-red-500", "items-center", "justify-center", "underline", "italic",
];
const keeps = new Map(), drops = new Map(); let n = 0;
for (const a of C) for (const b of C) { if (a === b) continue; n++; const g = cn(a, b), t = twMerge(a, b); if (g !== t) (g.length > t.length ? keeps : drops).set(`${a} ${b}`, `${g} | ${t}`); }
console.log(`${C.length} classes, ${n} ordered pairs, ${keeps.size + drops.size} differ`);
for (const [k, m] of [["cn keeps what tailwind-merge drops", keeps], ["cn drops what tailwind-merge keeps", drops]]) { console.log(`${k}: ${m.size}`); for (const p of m) console.log("  " + p.join("  ->  ")); }
// An important first class stays under a plain second, as tailwind-merge has it. With the second or both
// important, the answer is the plain pair's: a plain class the important one covers would lose on the page.
const wrong = []; let m = 0;
for (const mark of [(c) => "!" + c, (c) => c + "!"]) for (const a of C) for (const b of C) {
    if (a === b) continue; m += 3; const alone = cn(a, b) === b, A = mark(a), B = mark(b);
    for (const [given, want] of [[`${A} ${b}`, twMerge(A, b)], [`${a} ${B}`, alone ? B : `${a} ${B}`], [`${A} ${B}`, alone ? B : `${A} ${B}`]])
        if (cn(given) !== want) wrong.push(`${given}  ->  ${cn(given)}, not ${want}`);
}
console.log(`${m} pairs with an important class, ${wrong.length} wrong`); wrong.forEach((w) => console.log("  " + w));
process.exit(wrong.length || drops.size ? 1 : 0);
