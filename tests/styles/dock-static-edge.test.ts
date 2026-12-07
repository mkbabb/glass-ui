// A static dock keeps the dock's own hairline, never the fainter floating ring.
//
// The static plate is opaque: nothing behind it blurs to separate it from the page, so
// its edge is the only thing that does. It read `--glass-border-floating` (5% ink) at
// both ends, fainter than a live dock's `--glass-border-dock` (8%). happy-dom resolves
// no custom-property cascade, so this reads the shipped rule.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import postcss from "postcss";
import { describe, expect, it } from "vitest";

const sheet = postcss.parse(
    readFileSync(
        join(process.cwd(), "src/components/dock/styles/adaptive-legibility.css"),
        "utf8",
    ),
);

const declsOf = (selector: string): Map<string, string> => {
    const out = new Map<string, string>();
    sheet.walkRules((rule) => {
        if (rule.selector.replace(/\s+/g, " ").trim() !== selector) return;
        rule.walkDecls((d) => {
            out.set(d.prop, d.value);
        });
    });
    return out;
};

describe("static dock edge", () => {
    it("paints both ends of the edge in --glass-border-dock, unmixed", () => {
        const plate = declsOf('.glass-dock[data-backdrop-mode="static"] .dock-plate');
        expect(plate.get("--_dock-edge-expanded-ink")).toBe("var(--glass-border-dock)");
        expect(plate.get("--_dock-edge-lerp")).toBe("var(--glass-border-dock)");
        for (const value of plate.values()) expect(value).not.toContain("--glass-border-floating");
    });
});
