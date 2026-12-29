import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import pkg from "../package.json";
import record from "../scripts/data/surface.json";

/* Each entry a site imports exports exactly the names on record, so a helper that slips
   into a barrel fails here and not in a site. The record is edited by hand;
   `node scripts/surface.mjs` prints what the build exports. */
describe("the names each entry exports", () => {
    const names = record as Record<string, string[]>;
    const entries = Object.entries(pkg.exports as Record<string, unknown>)
        .filter(([, value]) => typeof value === "object" && value !== null && "import" in value)
        .map(([subpath]) => `${pkg.name}${subpath.slice(1)}`);

    it("has a record for every script entry and no other", () => {
        expect(Object.keys(names).sort()).toEqual([...entries].sort());
    });

    it("matches the build", () => {
        expect(readFileSync("dist/glass-ui.js").length, "run `npm run build` first").toBeGreaterThan(0);
        const built = JSON.parse(
            execFileSync(process.execPath, ["scripts/surface.mjs"], { encoding: "utf8" }),
        ) as Record<string, string[]>;
        for (const entry of entries) expect({ [entry]: built[entry] }).toEqual({ [entry]: names[entry] });
    }, 30_000);
});
