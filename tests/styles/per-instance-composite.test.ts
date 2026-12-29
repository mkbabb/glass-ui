// A token whose value reads an input a component sets on itself (a tint, a tone) is declared
// on the class that reads it. Declared on the root it resolves against the root's input, and
// every instance paints one colour.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import postcss from "postcss";
import { describe, expect, it } from "vitest";

const sheets = (dir: string): string[] =>
    readdirSync(join(process.cwd(), dir), { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? sheets(`${dir}/${e.name}`) : e.name.endsWith(".css") ? [`${dir}/${e.name}`] : [],
    );

const INPUT = /var\(\s*--(?:glass-fill-tint|glass-fill-strength|tone|accent-(?:band|edge|ink)[\w-]*|chip-[\w-]+)\b/;

describe("per-instance composites", () => {
    it("declares none of them on the root", () => {
        const onRoot: string[] = [];
        for (const file of sheets("src")) {
            postcss.parse(readFileSync(join(process.cwd(), file), "utf8")).walkDecls(/^--/, (d) => {
                const rule = d.parent;
                if (rule?.type !== "rule") return;
                const root = (rule as postcss.Rule).selectors.some((s) => /^(?::root|:host|html)\b[^\s>]*$/.test(s));
                if (root && INPUT.test(d.value)) onRoot.push(`${file} ${d.prop}`);
            });
        }
        expect(onRoot).toEqual([]);
    });
});
