// The search engine's matching, as a site with a few hundred things to find reads it:
// a floor, a word's start before scattered letters, a query across the fields, one
// wrong letter forgiven in a long word, positions in every field, and the ghost text
// completing a word.
import { afterEach, describe, expect, it } from "vitest";
import { nextTick, ref } from "vue";
import {
    buildIndex,
    clearSearchCache,
    fuzzyMatch,
    matchText,
    searchIndex,
} from "@glass/composables/search/match";
import type { SearchableItem } from "@glass/composables/search/types";
import { useDockSearch } from "@glass/components/dock/composables/useDockSearch";
import { useDockState } from "@glass/components/dock/composables/useDockState";
import { mountComposable } from "../../utils/mountComposable";

afterEach(() => clearSearchCache());

const item = (id: string, label: string, text = "", type?: string): SearchableItem => ({
    id,
    label,
    text,
    type,
});

describe("the floor", () => {
    it("drops letters scattered from the middle of words", () => {
        expect(fuzzyMatch("1413", "Landon Estate, 12 Oak Lane, 4 bedrooms, $31,000")).toBeNull();
        expect(fuzzyMatch("ngrs", "The Ingress")).toBeNull();
    });

    it("keeps a match that starts a word, or that is one run", () => {
        expect(fuzzyMatch("wcpss", "Wake County Public School System")).not.toBeNull();
        expect(fuzzyMatch("gress", "The Ingress")).not.toBeNull();
        expect(fuzzyMatch("1,413", "Invoice $1,413 paid")).not.toBeNull();
    });

    it("checks the floor on each alignment, so one that holds matches past a better one that does not", () => {
        expect(fuzzyMatch("ab", "azb")).not.toBeNull();
        expect(fuzzyMatch("ab", "xa-b azb")?.matches).toEqual([5, 7]);
        expect(fuzzyMatch("abcd", "xa-b-c-d azzbzzczzd")?.matches).toEqual([9, 12, 15, 18]);
    });

    it("carries no miss through the prefix cache to a longer query", () => {
        const index = buildIndex([item("a", "xa-b azb"), item("b", "Other")]);
        expect(searchIndex(index, "a").map((r) => r.item.id)).toContain("a");
        expect(searchIndex(index, "ab").map((r) => r.item.id)).toEqual(["a"]);
        expect(searchIndex(index, "abz").map((r) => r.item.id)).toEqual([]);
        clearSearchCache();
        const deep = buildIndex([item("a", "xa-b-c-d azzbzzczzd")]);
        for (const q of ["a", "ab", "abc", "abcd"]) expect(searchIndex(deep, q).map((r) => r.item.id)).toEqual(["a"]);
    });

    it("reads past a letter whose lower case is longer, at the text's own places", () => {
        // "İ" lowers to two units; the match and its places stay the text's.
        expect(fuzzyMatch("bul", "İstanbul")?.matches).toEqual([5, 6, 7]);
        expect(fuzzyMatch("ist", "İstanbul")?.matches).toEqual([0, 1, 2]);
        expect(fuzzyMatch("İst", "İstanbul")?.matches).toEqual([0, 1, 2]);
        const index = buildIndex([item("a", "İstanbul"), item("b", "Other")]);
        const [hit] = searchIndex(index, "bul");
        expect(hit?.item.id).toBe("a");
        expect(hit?.matchIndices).toEqual([5, 6, 7]);
    });
});

describe("a word's start before scattered letters", () => {
    it("ranks a word typed above the same letters gathered across words", () => {
        const knot = fuzzyMatch("knot", "The Knot planner")!.score;
        const scattered = fuzzyMatch("knot", "Know the cleanup rules")!.score;
        expect(knot).toBeGreaterThan(scattered);
    });

    it("ranks the label that says the word above messages that scatter it", () => {
        const idx = buildIndex([
            item("m1", "Asali confirms the cake has no nuts", "message"),
            item("v1", "The cake, Asali Desserts", "vendor"),
            item("m2", "Kim asked about each table", "message"),
        ]);
        expect(searchIndex(idx, "cake")[0]!.item.id).toBe("v1");
    });

    it("puts the district first for its name and lists it for its initials", () => {
        const idx = buildIndex([
            item("1", "Wake Forest Charter Academy"),
            item("2", "Wakefield Elementary"),
            item("3", "Wake County Public School System"),
            item("4", "Durham Public Schools"),
        ]);
        expect(searchIndex(idx, "wcpss").map((r) => r.item.id)).toEqual(["3"]);
        const wake = searchIndex(idx, "wake").map((r) => r.item.id);
        expect(wake).not.toContain("4");
        expect(wake.slice(0, 3).sort()).toEqual(["1", "2", "3"]);
        // The two rows where "wake" is a whole word come before the one it begins.
        expect(wake.slice(0, 2).sort()).toEqual(["1", "3"]);
    });
});

describe("a query across the fields", () => {
    it("finds a place by its name and its town together", () => {
        const idx = buildIndex([
            item("ingress", "The Ingress", "A venue in Raleigh, NC", "venue"),
            item("other", "Raleigh Rose Garden", "Outdoor ceremony site", "venue"),
        ]);
        const found = searchIndex(idx, "ingres raleigh");
        expect(found.map((r) => r.item.id)).toEqual(["ingress"]);
        expect(found[0]!.matchIndices.length).toBeGreaterThan(0);
        expect(found[0]!.textIndices.length).toBeGreaterThan(0);
    });

    it("reports where a match landed in the text and the type", () => {
        const idx = buildIndex([item("1", "Asali", "Desserts and cakes", "bakery")]);
        const [hit] = searchIndex(idx, "bakery");
        expect(hit!.typeIndices).toEqual([0, 1, 2, 3, 4, 5]);
        expect(hit!.matchIndices).toEqual([]);
    });
});

describe("one wrong letter in a long word", () => {
    it("forgives a swapped pair or a wrong letter from five letters, at a cost", () => {
        expect(matchText("ingerss", "The Ingress")).not.toBeNull();
        expect(matchText("kanafa", "Kunafa bar")).not.toBeNull();
        expect(matchText("igress", "The Ingress")).not.toBeNull();
        const exact = matchText("kunafa", "Kunafa bar")!.score;
        expect(matchText("kanafa", "Kunafa bar")!.score).toBeLessThan(exact);
    });

    it("forgives nothing in a short word", () => {
        expect(matchText("caek", "cake")).toBeNull();
    });
});

describe("the ghost text", () => {
    it("completes the word the query begins", async () => {
        const items = [item("ingress", "The Ingress", "", "venue")];
        const { result, unmount } = mountComposable(() =>
            useDockSearch({ dockState: useDockState({ rootEl: ref(null) }), items, debounceMs: 0 }),
        );
        result.fuzzy.query.value = "ing";
        await nextTick();
        await nextTick();
        expect(result.autocompleteText.value).toBe("ress");
        result.fuzzy.query.value = "the in";
        await nextTick();
        await nextTick();
        expect(result.autocompleteText.value).toBe("gress");
        // A word the query already holds is not completed again.
        result.fuzzy.query.value = "the t";
        await nextTick();
        await nextTick();
        expect(result.autocompleteText.value).toBe("");
        result.fuzzy.query.value = "the i";
        await nextTick();
        await nextTick();
        expect(result.autocompleteText.value).toBe("ngress");
        unmount();
    });
});
