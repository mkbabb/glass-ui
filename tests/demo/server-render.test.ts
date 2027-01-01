import { spawnSync } from "node:child_process";
import { describe, expect, it } from "vitest";

/* The render runs in its own Node process: this one has a DOM. */
describe("the demo on a server", () => {
    it("renders every page with no fault", () => {
        const run = spawnSync(process.execPath, ["scripts/server-render.mjs"], { encoding: "utf8" });
        const { pages, faults } = JSON.parse(run.stdout.trim().split("\n").at(-1) || '{"pages":0,"faults":["no output"]}');
        expect(faults, run.stderr).toEqual([]);
        expect(pages).toBeGreaterThan(70);
    }, 120_000);
});
