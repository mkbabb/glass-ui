// The marks the growing writes on a page's own elements are its own. A bare `[data-…]` rule in
// grow.css reaches the whole page, so a mark that another part writes too hides that part: a held
// Slider (`data-held`) and a panning tab strip (`data-lent`) went out of sight that way.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const src = at("../../src/");
const sheet = readFileSync(`${src}styles/glass/grow.css`, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
/** The attribute that leads a selector no class of the growing's own holds. */
const bare = [...sheet.matchAll(/(?:^|[{},;])\s*\[(data-[a-z-]+)/g)]
    .map((m) => m[1]!)
    .filter((name) => name !== "data-reka-popper-content-wrapper");

describe("the marks of the growing", () => {
    it("a rule that reaches the whole page leads with a name of its own", () => {
        expect(bare.length).toBeGreaterThan(2);
        expect(bare.filter((name) => !name.startsWith("data-grow"))).toEqual([]);
    });

    it("no other part of glass writes or reads them", () => {
        const files = execFileSync("grep", ["-rlE", "data-grow-(lent|copied)", src], { encoding: "utf8" }).trim().split("\n");
        expect(files.filter((f) => !/grow[^/]*\.(ts|vue|css)$/i.test(f))).toEqual([]);
    });
});
