import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { boundFor, judge, readPayload } from "../../scripts/payload.mjs";

const roots: string[] = [];
function built(files: Record<string, string>, exports: Record<string, unknown>) {
    const root = mkdtempSync(join(tmpdir(), "glass-payload-"));
    roots.push(root);
    const all: Record<string, string> = {
        ...files,
        "package.json": JSON.stringify({ name: "g", exports, peerDependencies: { vue: "3", "@mkbabb/value.js": "4" } }),
    };
    for (const [name, text] of Object.entries(all)) {
        mkdirSync(dirname(join(root, name)), { recursive: true });
        writeFileSync(join(root, name), text);
    }
    return readPayload(root);
}
const noise = (bytes: number) => {
    let seed = 7;
    let text = "";
    while (text.length < bytes) text += (seed = (seed * 48271) % 2147483647).toString(36);
    return text;
};

afterEach(() => {
    for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

describe("payload: what an entry loads", () => {
    it("reads the static closure, its sheets with every @import, and leaves a lazy chunk out", () => {
        const { entries, problems } = built(
            {
                "dist/a.js": `import{x}from"./shared.js";import"./a.css";import{ref}from"vue";const l=()=>import("./later.js");export{x,l};`,
                "dist/shared.js": `export const x="${noise(4000)}";`,
                "dist/later.js": `export const y="${noise(9000)}";`,
                "dist/a.css": `@import "./deep/b.css";.a{color:red}`,
                "dist/deep/b.css": `@import "../c.css";.b{color:red}`,
                "dist/c.css": `.c::before{content:"${noise(3000)}"}`,
                "dist/s.css": `@import "./c.css";@import "./c.css";`,
            },
            { "./a": { import: "./dist/a.js" }, "./s": "./dist/s.css", "./fonts/*": "./dist/fonts/*" },
        );
        expect(problems).toEqual([]);
        expect(Object.keys(entries)).toEqual(["g/a", "g/s"]);
        expect(entries["g/a"]!.files).toBe(5);
        expect(entries["g/a"]!.script).toBeGreaterThan(2000);
        expect(entries["g/a"]!.script).toBeLessThan(4000);
        expect(entries["g/a"]!.sheet).toBeGreaterThan(1500);
        expect(entries["g/a"]!.lazy).toBeGreaterThan(5000);
        expect(entries["g/s"]!.files).toBe(2);
    });

    it("names an import that does not resolve, an entry that is not built and a package it should not reach", () => {
        const { problems } = built(
            {
                "dist/a.js": `import"./gone.js";import{q}from"left-pad";import{v}from"@mkbabb/value.js";import{c}from"@mkbabb/value.js/color";`,
                "dist/s.css": `@import "./gone.css";`,
            },
            { "./a": { import: "./dist/a.js" }, "./b": { import: "./dist/b.js" }, "./s": "./dist/s.css" },
        );
        expect(problems).toHaveLength(5);
        expect(problems.join("\n")).toMatch(/gone\.js[^]*left-pad[^]*reaches @mkbabb\/value\.js;[^]*b\.js is not built[^]*gone\.css/);
    });

    it("carries a peer's own code only as a fault", () => {
        const { problems } = built({ "dist/a.js": "const createLucideIcon=(n)=>n;" }, { "./a": { import: "./dist/a.js" } });
        expect(problems.join()).toMatch(/@lucide\/vue's own code/);
    });
});

describe("payload: the bound", () => {
    const at = (gzip: number) => ({ gzip, script: gzip, sheet: 0, files: 1, lazy: 0 });

    it("is a tenth over the reading, up to the next 256 B", () => {
        expect(boundFor(10_000)).toBe(11_008);
        expect(boundFor(0)).toBe(0);
    });

    it("holds at the bound and fails one byte past it", () => {
        expect(judge({ a: at(11_008) }, { a: 11_008 })).toEqual([]);
        expect(judge({ a: at(11_009) }, { a: 11_008 })).toEqual(["a is 11009 B, 1 B past its bound of 11008"]);
    });

    it("fails a bound that has come loose, and leaves a small entry alone", () => {
        expect(judge({ a: at(8_000) }, { a: 11_008 })[0]).toMatch(/under three quarters/);
        expect(judge({ a: at(100) }, { a: 256 })).toEqual([]);
    });

    it("fails an entry with no bound and a bound with no entry", () => {
        expect(judge({ a: at(10) }, { b: 256 })).toEqual([
            "a has no bound; this build would set 256",
            "b has a bound and no entry",
        ]);
    });
});
