// U design pass 1 — the filter-drawer touch floors and the Select chevron.
//
// happy-dom runs no media queries and no Tailwind, so these read the shipped source:
// the rule that carries each fix must exist where the engine will apply it.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import postcss from "postcss";
import { describe, expect, it } from "vitest";

const read = (rel: string): string => readFileSync(join(process.cwd(), rel), "utf8");

// Every selector declared inside an `@media (pointer: coarse)` block of the file.
const coarseRules = (rel: string): Map<string, string> => {
    const out = new Map<string, string>();
    postcss.parse(read(rel)).walkAtRules("media", (media) => {
        if (!/pointer:\s*coarse/.test(media.params)) return;
        media.walkRules((rule) => {
            out.set(rule.selector.replace(/\s+/g, " "), rule.toString());
        });
    });
    return out;
};

describe("coarse-pointer touch floors", () => {
    it("gives every toggle-group item a 44px hit-slop on a coarse pointer (P1-filters-6)", () => {
        const rules = coarseRules("src/components/toggle-group/styles.css");
        const slop = rules.get(".toggle-group__item::after");
        expect(slop, "no coarse ::after slop on .toggle-group__item").toBeTruthy();
        expect(slop).toMatch(/inline-size:\s*max\(100%,\s*var\(--touch-target/);
        expect(slop).toMatch(/block-size:\s*max\(100%,\s*var\(--touch-target/);
        expect(rules.get(".toggle-group__item")).toMatch(/position:\s*relative/);
    });

    it("extends the dock hit-slop to the compact icon button (P1-filters-7)", () => {
        const rules = coarseRules("src/components/dock/styles/controls/touch-floor.css");
        const slop = [...rules.entries()].find(([sel]) => sel.endsWith("::after"));
        expect(slop, "no coarse ::after slop in touch-floor.css").toBeTruthy();
        expect(slop![0]).toContain(".dock-icon-button--compact");
    });
});

describe("Select chevron keys on the trigger's own state (P1-filters-4)", () => {
    const sfc = read("src/components/select/SelectTrigger.vue");
    const template = sfc.slice(sfc.indexOf("<template>"));

    it("never rotates on an ancestor's open state", () => {
        expect(template).not.toMatch(/in-data-\[state=open\]/);
    });

    it("rotates on the named trigger group", () => {
        expect(template).toMatch(/'group\/trigger /);
        expect(template).toMatch(/group-data-\[state=open\]\/trigger:rotate-180/);
    });
});
