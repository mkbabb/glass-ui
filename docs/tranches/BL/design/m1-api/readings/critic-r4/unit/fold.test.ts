// The round-4 critic's reads of case folding past a longer lower case. Each prints what it finds; none asserts,
// so the same file reads v11.2.1 and the cure.
import { appendFileSync } from "node:fs";
import { describe, it } from "vitest";
import { buildIndex, fuzzyMatch, searchIndex } from "@glass/composables/search/match";

const item = (id: string, label: string) => ({ id, label, text: label, type: "place" });
const OUT = process.env.FOLD_OUT ?? "/dev/null";
const show = (what: string, value: unknown) => appendFileSync(OUT, `READ ${what}: ${JSON.stringify(value)}\n`);

describe("fold", () => {
    it("reads", () => {
        // Final sigma beside a dotted capital I: the text takes the slow path on the cure.
        show('fuzzyMatch("οδος", "İ ΟΔΟΣ")', fuzzyMatch("οδος", "İ ΟΔΟΣ")?.matches ?? null);
        show('fuzzyMatch("οδος", "ΟΔΟΣ")', fuzzyMatch("οδος", "ΟΔΟΣ")?.matches ?? null);
        show('fuzzyMatch("bul", "İstanbul")', fuzzyMatch("bul", "İstanbul")?.matches ?? null);
        show('fuzzyMatch("i̇st", "İstanbul")', fuzzyMatch("i̇st", "İstanbul")?.matches ?? null);
        const index = buildIndex([item("a", "İstanbul İzmir"), item("b", "Izmir")]);
        show('searchIndex "izmir"', searchIndex(index, "izmir").map((r) => [r.item.id, r.matchIndices]));
        show('searchIndex "istanbul"', searchIndex(index, "istanbul").map((r) => [r.item.id, r.matchIndices]));
    });
});
