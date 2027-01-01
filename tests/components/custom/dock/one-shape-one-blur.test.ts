// A dock keeps its shape in every state and blurs the page once. Its ends turned squarer while its
// row had more to show, and a chosen icon's own blur drew a ring round its fill.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const sheet = (path: string) =>
    readFileSync(at("../../../../src/components/dock/styles/") + path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

describe("a dock", () => {
    it("has the same corner at a scrolling end as at rest, in each of its shapes", () => {
        const cuts = [...sheet("run.css").matchAll(/--dock-cap-cut:\s*([^;]+);/g)].map((m) => m[1]);
        expect(cuts).toEqual(["var(--dock-cap-rest)"]);
    });

    it("draws no second blur behind a chosen icon", () => {
        const chosen = sheet("controls/icon-button.css").match(/&\[data-active\]\s*\{([^}]*)\}/)?.[1];
        expect(chosen).toMatch(/backdrop-filter:\s*none/);
    });
});
