// Design pass 6, the chrome register: the dock rim, the menu rows, the chrome filters
// and the floating shadows. Each case fails on the pass-5 tree.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const read = (rel: string): string =>
    readFileSync(join(process.cwd(), rel), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const decl = (css: string, prop: string): string | undefined =>
    css.match(new RegExp(`${prop.replace(/[-]/g, "\\-")}\\s*:\\s*([^;]+);`))?.[1].trim();

const tokens = read("src/styles/tokens/glass.css");

describe("design pass 6 chrome register", () => {
    it("P6-dock-4: the dock wears one crisp 18% rim in both postures", () => {
        expect(decl(tokens, "--glass-border-dock")).toBe(
            "color-mix(in srgb, var(--foreground) 18%, transparent)",
        );
        const shell = read("src/components/dock/styles/shell.css");
        expect(decl(shell, "--dock-plate-collapsed-border")).toBe("var(--glass-border-dock)");
        expect(decl(shell, "--dock-plate-expanded-border")).toBe("var(--glass-border-dock)");
    });

    it("P6-dock-5: a highlighted menu row is a foreground lift over the paper", () => {
        const menu = read("src/components/_shared/menu/menu.css");
        expect(decl(menu, "--menu-row-bg")).toBe(
            "color-mix(in oklab, var(--foreground) 12%, var(--card))",
        );
    });

    it("P6-dock-9: the checked row takes no fill, only its dot and weight", () => {
        const menu = read("src/components/_shared/menu/menu.css");
        expect(menu).toMatch(
            /\.glass-menu-row\[data-state="checked"\]:is\(:focus, :hover, \[data-highlighted\][^)]*\)\s*\{\s*background:\s*transparent;/,
        );
        expect(menu).toMatch(/\.glass-menu-row\[data-state="checked"\]\s*\{\s*font-weight:\s*500;/);
    });

    it("P6-dock-6: the chrome band composes to no filter, and the veil reads it", () => {
        expect(decl(tokens, "--glass-blur-floating")).toBe("none");
        expect(decl(tokens, "--glass-blur-overlay")).toBe("none");
        expect(read("src/styles/glass/focus-veil.css")).toMatch(
            /backdrop-filter:\s*var\(--glass-blur-floating\);/,
        );
    });

    it("P6-dock-7: floating and overlay are seats, and the ladder reads the rung", () => {
        const fx = read("src/styles/tokens/glass-fx.css");
        expect(decl(fx, "--glass-shadow-floating")).toBe(
            "0 2px 6px color-mix(in srgb, var(--shadow-color) 10%, transparent)",
        );
        expect(decl(fx, "--glass-shadow-overlay")).toBe(
            "0 4px 12px color-mix(in srgb, var(--shadow-color) 12%, transparent)",
        );
        const ladder = read("src/styles/glass/ladder.css");
        expect(ladder).not.toMatch(/box-shadow:\s*var\(--shadow-(?:xl|2xl)\)/);
        expect(ladder).toMatch(/\.glass-floating\s*\{[^}]*box-shadow:\s*var\(--glass-shadow-floating\)/);
        expect(ladder).toMatch(/\.glass-overlay\s*\{[^}]*box-shadow:\s*var\(--glass-shadow-overlay\)/);
    });
});
