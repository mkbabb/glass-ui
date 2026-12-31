// The warnings glass gives a site's development build reach it. Reads the built dist
// (`npm run build` first), which is what every site installs, and the source, where a read of
// `import.meta.env` would be replaced by the library build and leave nothing in dist to find.
//
// Each warning sits behind `process.env.NODE_ENV !== "production"`, which glass's library
// build leaves in place, so the site's own bundler decides, as it does for Vue's own
// warnings: its development build keeps the warning, its production build drops it. Behind
// `import.meta.env.DEV`, which the library build replaces with false, no warning reached a
// site at all. Each read sits in a try, so a page built with no replacement does not throw.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const DIST = resolve(__dirname, "../../dist");
function scripts(dir: string): string[] {
    return readdirSync(dir).flatMap((f) => {
        const p = join(dir, f);
        return statSync(p).isDirectory() ? scripts(p) : p.endsWith(".js") ? [p] : [];
    });
}

// A piece of each warning's text, as the source writes it, and where its gate is read: in its
// own module, or, for the title warning, where DialogContent and SheetContent call it.
const GATE = String.raw`process\.env\.NODE_ENV\s*!==\s*["'\x60]production["'\x60]`;
const WARNINGS: [text: string, gatedAt: RegExp][] = [
    ["] <Button> was given ", new RegExp(GATE)],
    ["beside a <DialogTitle>", new RegExp(`${GATE}\\s*&&\\s*[\\w$]+\\("DialogContent"`)],
    ["beside a <DialogTitle>", new RegExp(`${GATE}\\s*&&\\s*[\\w$]+\\("SheetContent"`)],
    ["[Slider] no accessible name", new RegExp(GATE)],
    ["[Timeline] non-monotone", new RegExp(GATE)],
    ["MusicStaff: `clef` does not apply in loading mode", new RegExp(GATE)],
    ["[TextMark] the host is not an inline box", new RegExp(GATE)],
    ["holds six. Group the rest behind one seat's menu.", new RegExp(GATE)],
];

const SRC = resolve(__dirname, "../../src");
function sources(dir: string): string[] {
    return readdirSync(dir).flatMap((f) => {
        const p = join(dir, f);
        return statSync(p).isDirectory() ? sources(p) : /\.(ts|vue)$/.test(p) ? [p] : [];
    });
}

describe("the dev warnings reach a site's development build", () => {
    it("reads no import.meta.env mode in the source, which the library build would replace", () => {
        const reads = sources(SRC).filter((f) => /import\.meta\.env\.(DEV|PROD|MODE)\b/.test(readFileSync(f, "utf8")));
        expect(reads).toEqual([]);
    });

    it("keeps each warning in dist, behind process.env.NODE_ENV, each read in a try", () => {
        expect(existsSync(DIST), "build dist first").toBe(true);
        const files = scripts(DIST).map((f) => readFileSync(f, "utf8"));
        expect(files.length).toBeGreaterThan(10);
        expect(files.some((s) => s.includes("import.meta.env"))).toBe(false);
        for (const [text, gatedAt] of WARNINGS) {
            expect(files.some((s) => s.includes(text)), text).toBe(true);
            const own = gatedAt.source === GATE ? files.filter((s) => s.includes(text)) : files;
            expect(own.some((s) => gatedAt.test(s)), `${text}: ${gatedAt.source}`).toBe(true);
        }
        // Every read of it sits in a try, so a page built with no replacement does not throw.
        for (const s of files)
            for (const m of s.matchAll(/process\.env\.NODE_ENV/g))
                expect(s.slice(Math.max(0, m.index - 240), m.index)).toMatch(/try\s*\{[^}]*$/);
    });
});
