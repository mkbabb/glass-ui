// The sheet's ✕ takes the press over its whole face.
//
// Where the ✕ shares the header's row (a sheet with no grip, a bottom sheet whose header
// shares the grip's row) it is absolutely positioned first in tree order, so a
// positioned child of the region painted over it and part of its 44px face did not take
// the press. happy-dom computes no stacking, so this reads the shipped rule.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import postcss from "postcss";
import { describe, expect, it } from "vitest";

const sheet = postcss.parse(
    readFileSync(join(process.cwd(), "src/components/sheet/styles.css"), "utf8"),
);

describe("sheet close button", () => {
    it("sits one rung above the region on every sheet", () => {
        const hits: string[] = [];
        sheet.walkRules((rule) => {
            const sel = rule.selector.replace(/\s+/g, " ");
            if (!sel.includes('[data-slot="dialog-close"]')) return;
            if (!sel.includes('[data-slot="sheet-content"]')) return;
            rule.walkDecls("z-index", (d) => {
                hits.push(`${sel} ${d.value}`);
            });
        });
        expect(hits).toEqual([
            ':where([data-slot="sheet-content"]) > :where([data-slot="dialog-close"]) 2',
        ]);
    });
});
