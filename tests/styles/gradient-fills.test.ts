// The gradients glass paints, each named with why: in a stylesheet, a class string or a
// script. A mask is not a fill, and a gradient of one colour is a flat layer. A new gradient
// fill fails here until it is weighed.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import postcss from "postcss";
import { describe, expect, it } from "vitest";

const SRC = join(process.cwd(), "src");
const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap((entry) => {
        const path = join(dir, entry);
        return statSync(path).isDirectory() ? walk(path) : [path];
    });

/** Top-level comma parts of a function's arguments. */
function parts(args: string): string[] {
    const out: string[] = [];
    let depth = 0;
    let from = 0;
    for (let i = 0; i <= args.length; i += 1) {
        const c = args[i];
        if (c === "(") depth += 1;
        else if (c === ")") depth -= 1;
        else if ((c === "," && depth === 0) || c === undefined) {
            out.push(args.slice(from, i).trim());
            from = i + 1;
        }
    }
    return out;
}

/** The gradients in a value whose stops differ. */
function drawn(value: string): number {
    let count = 0;
    for (const at of value.matchAll(/(?:linear|radial|conic)-gradient\(/g)) {
        let depth = 1;
        let end = at.index + at[0].length;
        const start = end;
        while (depth > 0 && end < value.length) {
            if (value[end] === "(") depth += 1;
            else if (value[end] === ")") depth -= 1;
            end += 1;
        }
        const stops = parts(value.slice(start, end - 1)).filter(
            (part) => !/^(?:to |at |from |ellipse|circle|in |\$\{axis\}$|-?[\d.]+(?:deg|turn)|var\(--sheet-edge)/.test(part),
        );
        // A lone interpolation is a list of stops made in script.
        const made = stops.length === 1 && stops[0]!.includes("${");
        if (made || new Set(stops).size > 1) count += 1;
    }
    return count;
}

/** The gradients a template or a script writes: a CSS one in any string, and a utility one,
 *  counted by the class that starts it. */
function written(text: string): number {
    const code = text
        .replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, "")
        .replace(/(^|\s)\/\/.*$/gm, "$1");
    // An arbitrary value spells its spaces as underscores.
    const css = drawn(code.replace(/\[[^\]\s]*gradient\([^\s]*\]/g, (v) => v.replaceAll("_", " ")));
    const utilities = code.match(/(?<![\w-])bg-(?:gradient-to|linear|radial|conic)(?=[-/\s"'`]|$)/g);
    return css + (utilities?.length ?? 0);
}

function census(): Record<string, number> {
    const out: Record<string, number> = {};
    for (const file of walk(SRC)) {
        // The dock keeps its own list with its redesign.
        if (!/\.(?:css|vue|ts)$/.test(file) || file.includes("/components/dock/")) continue;
        const text = readFileSync(file, "utf8");
        if (!file.endsWith(".css")) {
            const n = written(text.replace(/<style[^>]*>[\s\S]*?<\/style>/g, ""));
            if (n) out[relative(SRC, file)] = n;
        }
        if (file.endsWith(".ts")) continue;
        const sheets = file.endsWith(".vue")
            ? [...text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]!)
            : [text];
        for (const sheet of sheets) {
            postcss.parse(sheet).walkDecls((decl) => {
                if (/mask/.test(decl.prop)) return;
                const n = drawn(decl.value.replace(/\s+/g, " "));
                if (n) out[relative(SRC, file)] = (out[relative(SRC, file)] ?? 0) + n;
            });
        }
    }
    return out;
}

const LISTED: Record<string, readonly [number, string]> = {
    // Identity: paper, metal, rainbow.
    "styles/paper.css": [7, "the paper's grain and grid"],
    "styles/tokens/scale-paper.css": [4, "the paper grid's lines"],
    "styles/utilities/metal.css": [3, "the gold, silver and bronze inks"],
    "styles/utilities/base-misc.css": [1, "the gold shimmer"],
    "styles/utilities/btn.css": [2, "the rainbow utilities"],
    // A shape drawn in one ink.
    "components/aurora/composables/auroraFallbackGround.ts": [1, "the aurora's still ground"],
    "components/aurora/composables/color.ts": [1, "the aurora's still ground"],
    "components/blob/Blob.vue": [1, "the blob's focus ring"],
    "components/music-staff/styles.css": [2, "the staff's lines"],
    "components/status-dot/StatusDot.vue": [2, "the error mark's cross"],
    "components/deck/styles/turn.css": [1, "the page turn's gutter"],
    // Kept as 11.4.0 draws them, each a question for the owner.
    "components/configurator/styles.css": [1, "a loading preset's sweep"],
    "components/scroll-progress-rim/ScrollProgressRim.vue": [1, "the rim's spectrum"],
    "components/sheet/styles.css": [1, "the sheet's edge halo"],
    "components/skeleton/Skeleton.vue": [1, "the skeleton's shimmer"],
    "styles/glass/material.css": [2, "the glass's highlight"],
    "styles/glass/overlay-plate.css": [8, "the field behind a portal, and the Select list's warm layer"],
    "styles/glass/track-flow.css": [2, "a track's running light"],
    "styles/tokens/glass-fx.css": [1, "the glass's curvature"],
    "styles/utilities/components.css": [2, "a divider's tapered ends"],
};

describe("gradient fills", () => {
    it("are the listed ones, in the listed numbers", () => {
        const listed = Object.fromEntries(Object.entries(LISTED).map(([k, [n]]) => [k, n]));
        expect(census()).toEqual(listed);
    });

    it("the reader tells a flat layer from a gradient", () => {
        expect(drawn("linear-gradient(var(--a), var(--a))")).toBe(0);
        expect(drawn("linear-gradient(to right, var(--a), var(--b))")).toBe(1);
        expect(drawn("radial-gradient(circle at 50% 50%, red, transparent 40%), linear-gradient(red, red)")).toBe(1);
    });

    it("the reader finds a gradient in a class string and in a script", () => {
        expect(written(`cva("rounded bg-linear-to-r from-red-500 to-blue-500")`)).toBe(1);
        expect(written(`class="bg-gradient-to-br from-a to-b"`)).toBe(1);
        expect(written(`class="bg-[linear-gradient(to_right,red,blue)]"`)).toBe(1);
        expect(written("const a = `linear-gradient(${axis}, ${body})`;")).toBe(1);
        expect(written("const a = `linear-gradient(${axis}, ${one}, ${one})`;")).toBe(0);
        expect(written("// a linear-gradient(red, blue) once")).toBe(0);
    });
});
