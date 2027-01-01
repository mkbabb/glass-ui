import { readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { describe, expect, it } from "vitest";

/* No part looks different because the browser is Chrome. The source never reads the
   browser's name, and an `@supports` on a feature only Chromium has may write that feature
   alone: anything else a part needs goes on a feature every engine it runs in answers. */
const src = resolve(__dirname, "../../src");
const files = readdirSync(src, { recursive: true, encoding: "utf8" })
    .filter((name) => /\.(?:css|vue|ts)$/.test(name))
    .map((name) => join(src, name));

/** Features only Chromium has, by the property an `@supports` tests. */
const CHROMIUM_ONLY = ["overlay", "corner-shape", "interpolate-size", "reading-flow", "app-region"];
const SNIFF = /navigator\.(?:userAgent|vendor|userAgentData)|window\.(?:chrome|safari)\b|\bInstallTrigger\b/;

const code = (text: string) =>
    text.replace(/\/\*[^]*?\*\//g, (comment) => comment.replace(/[^\n]/g, " ")).replace(/^\s*\/\/.*$/gm, "");

export function chromiumArms(css: string): string[] {
    const found: string[] = [];
    for (const head of css.matchAll(/@supports([^{;]+)\{/g)) {
        const condition = head[1]!.replace(/not\s*\((?:[^()]|\([^()]*\))*\)/g, "");
        const feature = CHROMIUM_ONLY.find((name) => new RegExp(`\\(\\s*${name}\\s*:`).test(condition));
        if (!feature) continue;
        let depth = 1;
        let end = head.index + head[0].length;
        const start = end;
        for (; depth > 0 && end < css.length; end++) depth += css[end] === "{" ? 1 : css[end] === "}" ? -1 : 0;
        const names = [...css.slice(start, end - 1).matchAll(/(?:^|[;{}])\s*([-\w]+)\s*:[^;{}]*(?=[;}]|$)/g)];
        const others = names.map(([, name]) => name!).filter((name) => name !== feature);
        if (others.length) found.push(`@supports (${feature}: …) also writes ${[...new Set(others)].join(", ")}`);
    }
    return found;
}

describe("no part branches on Chrome alone", () => {
    it("reads no browser name", () => {
        const sniffs = files.filter((file) => SNIFF.test(code(readFileSync(file, "utf8"))));
        expect(sniffs.map((file) => relative(src, file))).toEqual([]);
    });

    it("puts nothing but the feature itself behind a feature only Chromium has", () => {
        const arms = files.flatMap((file) =>
            chromiumArms(code(readFileSync(file, "utf8"))).map((line) => `${relative(src, file)}: ${line}`),
        );
        expect(arms).toEqual([]);
    });

    it("catches a planted one, and lets an enhancement and a fallback through", () => {
        expect(chromiumArms("@supports (overlay: auto) { .a { opacity: 0; } }")).toHaveLength(1);
        expect(chromiumArms("@supports (corner-shape: squircle) { .a { corner-shape: squircle; } }")).toEqual([]);
        expect(chromiumArms("@supports (not (overlay: auto)) { .a { z-index: 1; } }")).toEqual([]);
    });
});
