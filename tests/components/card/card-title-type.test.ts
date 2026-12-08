// `--type-card-title`: the size a Card's title reads, published at its shipped value.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import postcss from "postcss";
import { describe, expect, it } from "vitest";
import { semanticTokens } from "../../../src/styles/tokens/manifest";

const decl = (file: string, selector: string, prop: string): string | undefined => {
    let value: string | undefined;
    postcss.parse(readFileSync(resolve(__dirname, "../../../src", file), "utf8")).walkRules((rule) => {
        if (rule.selector !== selector) return;
        rule.walkDecls(prop, (d) => {
            value = d.value;
        });
    });
    return value;
};

describe("--type-card-title", () => {
    it("is published at the title's size, √φ above the body", () => {
        expect(decl("styles/typography/scale.css", ":root", "--type-card-title")).toBe(
            "calc(var(--type-body) * 1.272)",
        );
        expect(semanticTokens.type).toContain("--type-card-title");
    });

    it("is the size CardTitle reads", () => {
        expect(decl("components/card/styles.css", ".card-title", "font-size")).toBe(
            "var(--type-card-title)",
        );
    });
});
