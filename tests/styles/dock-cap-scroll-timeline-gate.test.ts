// The dock's scroll-driven cap and run clip exist only where a scroll timeline does.
//
// An engine without `animation-timeline` (Firefox today) drops that declaration and runs
// the arms on the document clock at zero duration, filled both ways: the leading arm
// holds its cut and the trailing one its rest whatever the scroll position. happy-dom
// evaluates no @supports, so this reads the shipped nesting.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import postcss, { type AtRule, type Node } from "postcss";
import { describe, expect, it } from "vitest";

const RUN = "src/components/dock/styles/run.css";
const root = postcss.parse(readFileSync(join(process.cwd(), RUN), "utf8"));

const ancestors = (node: Node): AtRule[] => {
    const out: AtRule[] = [];
    for (let p = node.parent; p; p = p.parent) {
        if (p.type === "atrule") out.push(p as AtRule);
    }
    return out;
};

const isTimelineGate = (at: AtRule) =>
    at.name === "supports" && /^\(animation-timeline:\s*--dock-run\)$/.test(at.params.trim());

describe("dock cap and run clip: scroll-timeline gate", () => {
    it("declares every cap and clip arm inside @supports (animation-timeline)", () => {
        const arms: string[] = [];
        root.walkDecls(/^animation(-name)?$/, (decl) => {
            if (!/gl-dock-(cap|clip)-/.test(decl.value)) return;
            arms.push(decl.value);
            const gated = ancestors(decl).some(isTimelineGate);
            expect(gated, `${(decl.parent as postcss.Rule).selector} is not gated`).toBe(true);
        });
        // The run clip (inline, block). W-I.8 R-1 (RU-13), restated at M0: the plate's cap
        // is struck, the carrier its only corner writer.
        expect(arms.length).toBeGreaterThanOrEqual(2);
    });

    it("gives the run its still rest corner where there is no scroll timeline", () => {
        const fallbacks: string[] = [];
        root.walkAtRules("supports", (at) => {
            if (!/^not\s*\(animation-timeline:\s*--dock-run\)$/.test(at.params.trim())) return;
            at.walkRules((rule) => {
                if (!rule.selector.includes(".dock-run.is-active")) return;
                rule.walkDecls(/^border-.*-radius$/, (d) => {
                    fallbacks.push(d.value);
                });
            });
        });
        expect(fallbacks.length).toBe(8);
        for (const value of fallbacks) expect(value).toContain("--dock-run-corner-rest");
    });
});
