// A hint stands above every surface its trigger can sit in.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(resolve(__dirname, "../../src/styles/tokens/scheme-motion.css"), "utf8");
const rung = (name: string): number => {
    const match = new RegExp(`--z-${name}:\\s*(-?\\d+);`).exec(css);
    if (!match) throw new Error(`--z-${name} is not declared`);
    return Number(match[1]);
};

describe("the tooltip's z rung", () => {
    it.each(["popover", "modal", "fullscreen", "toast"])("is above --z-%s", (name) => {
        expect(rung("tooltip")).toBeGreaterThan(rung(name));
    });
});
