// A part's rules and the foundation's share one layer, and either sheet may load last. Where a
// rule of each has one weight, reaches one element and sets one property, the order would decide
// how the part looks. The part's rule names its class twice instead. This reads `dist/styles`.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import postcss from "postcss";
import { describe, expect, it } from "vitest";

import { PART_SHEETS } from "../../scripts/lib/part-sheets.mjs";

const DIST = join(process.cwd(), "dist/styles");

/** Ties that draw one look in either order, and why. */
const HARMLESS: Record<string, string> = {
    ".glass-menu-row.glass-menu-row x .interactive-item:hover": "the row under a pointer is highlighted, and that rule weighs more",
    ".glass-menu-row[aria-current=page] x .interactive-item:hover": "as above",
    ".toggle-group__item x .control-surface": "nothing in an item reads --glass-floor-fill",
    ".toggle-group__item:is([aria-checked=true],[aria-pressed=true]):hover:not(:disabled) x .toggle-group__item.control-surface[data-shape=cell]:is([aria-checked=true],[aria-pressed=true])": "a tile under a pointer takes its own hover fill, and that rule weighs more",
};

const LONGHANDS: Record<string, string[]> = {
    background: ["background-color"],
    border: ["border-color", "border-style", "border-width"],
    outline: ["outline-color", "outline-style", "outline-width"],
};

type Sheet = { selector: string; pseudo: string; weight: number; classes: string[]; sets: Record<string, string> };

/** How many classes, attributes and states a selector weighs: a list in `:is`, `:not` or `:has` weighs its heaviest. */
function weigh(selector: string): number {
    const list = /:(is|not|has|where)\(((?:[^()]|\([^()]*\))*)\)/g;
    let weight = 0;
    const bare = selector.replace(list, (_, name: string, inside: string) => {
        if (name !== "where") weight += Math.max(...inside.split(/,(?![^(]*\))/).map(weigh));
        return "";
    });
    return weight + (bare.replace(/::?(?:before|after)\b/g, "").match(/\.[\w-]+|\[[^\]]+\]|:[\w-]+/g) ?? []).length;
}

/** The rules of `components.glass` that name one element, with what each weighs and sets. */
function rules(css: string): Sheet[] {
    const found: Sheet[] = [];
    postcss.parse(css).walkRules((rule) => {
        let layer = "";
        for (let up = rule.parent as postcss.AnyNode | undefined; up && up.type !== "root"; up = up.parent as postcss.AnyNode | undefined) {
            if (up.type === "rule") return;
            if (up.type === "atrule" && up.name === "layer") layer = layer ? `${up.params}.${layer}` : up.params;
        }
        if (layer !== "components.glass") return;
        const sets: Record<string, string> = {};
        rule.each((node) => {
            if (node.type === "decl") for (const name of [node.prop, ...(LONGHANDS[node.prop] ?? [])]) sets[name] = node.value;
        });
        for (const raw of rule.selectors) {
            const selector = raw.replace(/"/g, "");
            if (/[\s>+~]/.test(selector.replace(/\((?:[^()]|\([^()]*\))*\)/g, ""))) continue;
            const pseudo = selector.match(/::?(before|after)\b/)?.[1] ?? "";
            const weight = weigh(selector);
            found.push({ selector, pseudo, weight, sets, classes: [...selector.matchAll(/\.([\w-]+)/g)].map(([, name]) => name) });
        }
    });
    return found;
}

/** Every list of classes written in one string of the source. */
function worn(): Set<string>[] {
    const files = (readdirSync("src", { recursive: true }) as string[]).filter((file) => /\.(?:vue|ts)$/.test(file));
    return files.flatMap((file) =>
        [...readFileSync(join("src", file), "utf8").matchAll(/(["'`])((?:(?!\1)[^\n]){3,400})\1/g)]
            .map(([, , text]) => new Set(text.split(/\s+/).filter((name) => /^[a-z][\w-]*$/.test(name))))
            .filter((names) => names.size > 1),
    );
}

function ties(part: string, foundation: string, wearers: Set<string>[]): string[] {
    const under = rules(foundation);
    return rules(part).flatMap((own) =>
        under
            .filter((shared) => own.pseudo === shared.pseudo && own.weight === shared.weight)
            .filter((shared) => own.classes.length && shared.classes.length && !shared.classes.every((name) => own.classes.includes(name)))
            .filter((shared) => Object.keys(own.sets).some((name) => name in shared.sets && own.sets[name] !== shared.sets[name]))
            .filter((shared) => wearers.some((names) => names.has(own.classes[0]) && shared.classes.every((name) => names.has(name) || own.classes.includes(name))))
            .map((shared) => `${own.selector} x ${shared.selector}`),
    );
}

it("weighs a list by its heaviest", () => {
    expect(weigh(".a:is([b=c], [d=e]):not(:disabled, .f:hover):where(.g)")).toBe(4);
});

it("finds a tie, and none once the part's class is written twice", () => {
    const sheet = (rule: string): string => `@layer components.glass { ${rule} }`;
    const wearers = [new Set(["mine", "shared"])];
    expect(ties(sheet(".mine { color: red }"), sheet(".shared { color: blue }"), wearers)).toEqual([".mine x .shared"]);
    expect(ties(sheet(".mine.mine { color: red }"), sheet(".shared { color: blue }"), wearers)).toEqual([]);
});

describe.skipIf(!existsSync(join(DIST, "index.css")))("the built sheets", () => {
    it("give a part one look whichever loads last", () => {
        const parts = new Set(Object.keys(PART_SHEETS).map((part) => `${part}.css`));
        const files = (readdirSync(DIST, { recursive: true }) as string[]).filter((file) => file.endsWith(".css"));
        const foundation = files.filter((file) => !parts.has(file)).map((file) => readFileSync(join(DIST, file), "utf8")).join("\n");
        const wearers = worn();
        const found = new Set([...parts].flatMap((file) => ties(readFileSync(join(DIST, file), "utf8"), foundation, wearers)));
        expect([...found].filter((tie) => !(tie in HARMLESS))).toEqual([]);
        expect(Object.keys(HARMLESS).filter((tie) => !found.has(tie)), "a harmless tie that is gone").toEqual([]);
    });
});
