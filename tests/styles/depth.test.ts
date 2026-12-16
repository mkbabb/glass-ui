import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

// The depth sheet's static half: what it may not add, its one token and its two travels,
// its one animated property and its gates. What it paints is read in a browser.
const ROOT = process.cwd();
const SHEET = readFileSync(resolve(ROOT, "src/styles/depth.css"), "utf8");
// Comments carry prose ("no script", "the travel"), so the bans read the rules only.
const RULES = SHEET.replace(/\/\*[\s\S]*?\*\//g, "");
const REGISTERS = readFileSync(resolve(ROOT, "src/styles/tokens/motion-registers.css"), "utf8");

describe("depth.css", () => {
    it("is imported once, after the scroll registers", () => {
        const index = readFileSync(resolve(ROOT, "src/styles/index.css"), "utf8");
        const at = (s: string) => index.indexOf(`@import "./${s}"`);
        expect(index.match(/@import "\.\/depth\.css"/g)).toHaveLength(1);
        expect(at("depth.css")).toBeGreaterThan(at("scroll-choreography.css"));
        expect(at("scroll-choreography.css")).toBeGreaterThan(at("scroll-driven.css"));
    });

    it("adds no shading, mask, blend, pin, snap or layer hint", () => {
        for (const banned of [
            "mix-blend-mode",
            "mask",
            "clip-path",
            "filter",
            "box-shadow",
            "text-shadow",
            "gradient",
            "will-change",
            "sticky",
            "scroll-snap",
        ]) {
            expect(RULES, banned).not.toContain(banned);
        }
    });

    it("reads no clock: no spring and no duration token", () => {
        expect(RULES).not.toMatch(/--spring-|--duration-|transition/);
    });

    it("holds the lag at an eighth and the travel to the two bounds", () => {
        expect(RULES).toMatch(/:root\s*\{\s*--depth-lag:\s*var\(--route-parallax\);\s*\}/);
        expect(REGISTERS).toMatch(/--route-parallax:\s*0\.125;/);
        // On the scene, so a scene's lower --depth-lag reaches it (a :root declaration
        // resolves its var() at the root and never sees the scene's value).
        expect(RULES).toMatch(
            /\.depth\s*\{\s*--depth-travel:\s*calc\(var\(--depth-lag\) \* min\(50lvb, 50cqi\)\);/,
        );
    });

    it("sets a title's lines an em apart, so a descender above never meets an ascender below", () => {
        const title = RULES.match(
            /:where\(\.depth\[data-depth-scene="title"\]\) > :where\(h1, h2, h3\) \{([^}]*)\}/,
        );
        expect(title).not.toBeNull();
        const lh = title![1].match(/line-height:\s*([\d.]+)\s*;/);
        expect(Number(lh?.[1])).toBeGreaterThanOrEqual(1);
    });

    it("animates one property, translate, across the whole pass", () => {
        const frames = RULES.match(/@keyframes depth-lag\s*\{([\s\S]*?)\n {4}\}/);
        expect(frames).not.toBeNull();
        const props = [...frames![1].matchAll(/([a-z-]+)\s*:/g)].map((m) => m[1]);
        expect(new Set(props)).toEqual(new Set(["translate"]));
        expect(RULES).toMatch(/animation-range:\s*cover;/);
        expect(RULES).toMatch(/animation:\s*depth-lag linear both;/);
    });

    it("binds the animation only under no-preference and a supporting engine", () => {
        const gate = RULES.indexOf("@media (prefers-reduced-motion: no-preference)");
        const supports = RULES.indexOf(
            "@supports ((animation-timeline: view()) and (animation-range: cover))",
        );
        const bind = RULES.indexOf("animation: depth-lag");
        expect(gate).toBeGreaterThan(-1);
        expect(supports).toBeGreaterThan(gate);
        expect(bind).toBeGreaterThan(supports);
        expect(RULES.match(/animation:/g)).toHaveLength(1);
    });

    it("stacks the three rungs in order inside an isolated scene", () => {
        expect(RULES).toMatch(/\.depth\s*\{[^}]*isolation:\s*isolate;/);
        expect(RULES).toMatch(/\[data-depth="behind"\]\s*\{\s*z-index:\s*var\(--z-background\);/);
        expect(RULES).toMatch(/\[data-depth="figure"\]\s*\{\s*z-index:\s*var\(--z-content\);/);
        expect(RULES).toMatch(
            /\[data-depth="front"\]\s*\{\s*z-index:\s*calc\(var\(--z-content\) \+ 1\);/,
        );
    });

    it("styles a data-depth element only inside a scene, at no added specificity", () => {
        // Every selector that reads the attribute starts at a scene: `.depth…` or
        // `:where(.depth…`. A page's own `data-depth` outside one keeps its box.
        const selectors = [...RULES.matchAll(/([^{};]+)\{/g)]
            .map((m) => m[1].trim())
            .filter((sel) => !sel.startsWith("@"))
            .flatMap((sel) => sel.split(/,(?![^(]*\))/).map((s) => s.trim()))
            .filter((sel) => sel.includes("[data-depth"));
        expect(selectors.length).toBeGreaterThan(10);
        for (const sel of selectors) expect(sel, sel).toMatch(/^(\.depth|:where\(\.depth)/);
        // The position rule stays at zero specificity, so a figure that positions itself
        // keeps its own.
        expect(RULES).toMatch(/:where\(\.depth \[data-depth\]\)\s*\{\s*position:\s*relative;/);
    });

    it("rules three placements, sized in the scene's own width", () => {
        for (const scene of ["title", "caption", "stage"]) {
            expect(RULES, scene).toContain(`.depth[data-depth-scene="${scene}"]`);
        }
        // No placement sizes anything against the viewport's width or in fixed pixels.
        const placements = RULES.slice(RULES.indexOf('.depth[data-depth-scene="title"]'), RULES.indexOf("@media"));
        expect(placements).not.toMatch(/\d(vw|vi|px)\b/);
    });

    it("halves the travel where the figure crosses letters", () => {
        expect(RULES).toMatch(
            /\.depth\[data-depth-scene="title"\]\s*\{\s*--depth-travel:\s*calc\(var\(--depth-lag\) \* min\(50lvb, 25cqi\)\);/,
        );
    });

    it("keeps the travel's room inside a scene whose figure trails whole", () => {
        expect(RULES).toMatch(
            /\.depth:has\(> \[data-depth-lag\]:not\(\[data-depth-lag="within"\]\)\)\s*\{\s*padding-block:\s*calc\(var\(--depth-lag\) \* 50lvb\);/,
        );
    });
});
