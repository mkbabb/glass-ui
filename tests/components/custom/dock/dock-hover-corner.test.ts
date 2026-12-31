// U/B8r I-2 and I-3, the two dock rows atlas found on its figure dock (REPORT-B8 §6.1).
//
// I-2: a dock control scaled to 1.1 on hover (`--scale-hover-dock`), so atlas's
// "Table view" toggle deformed under the pointer in Chromium, Firefox and WebKit. A
// hover answers with fill and gleam, never with size (atlas MO-09; the owner's order of
// 2026-10-19).
//
// I-3: a collapsed horizontal dock was always drawn as `--radius-circle` (50%). A dock
// whose `#persistent` control sits beside the summary is two cells wide, so 50% drew an
// oval lozenge over 40 px (atlas F-20). Every dock of one line is a capsule now.
//
// jsdom has no cascade, so these are source detectors on comment-stripped CSS. The
// engine half is atlas's `PlateDock.browser.spec.ts` (computed `scale` under hover and
// the collapsed dock's used radius, in three engines). I-2 fails on c3b73337a.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const read = (rel: string): string => readFileSync(join(process.cwd(), rel), "utf8");
const decomment = (css: string): string => css.replace(/\/\*[\s\S]*?\*\//g, "");

function cssFiles(dir: string): string[] {
    return readdirSync(join(process.cwd(), dir), { withFileTypes: true, recursive: true })
        .filter((e) => e.isFile() && e.name.endsWith(".css"))
        .map((e) => join(e.parentPath ?? (e as unknown as { path: string }).path, e.name).slice(process.cwd().length + 1));
}

/** Every `…:hover… { … }` block that scales a control's own box. The hover's plate is the
 *  seat's `::before`, which grows from 0.8 to the seat's own box under a still icon. */
function hoverScales(css: string): string[] {
    const out: string[] = [];
    for (const m of decomment(css).matchAll(/([^{};]*:hover[^{]*)\{([^{}]*)\}/g))
        if (/(^|[\s;])(scale|transform)\s*:/.test(m[2]) && !/::before\s*$/.test(m[1])) out.push(m[1].trim());
    return out;
}

describe("U/B8r I-2: no dock control scales on hover", () => {
    it("no dock style rule scales under :hover", () => {
        const hits = cssFiles("src/components/dock/styles").flatMap((f) =>
            hoverScales(read(f)).map((sel) => `${f}: ${sel}`),
        );
        expect(hits).toEqual([]);
    });

    it("the dock hover-scale token is deleted, with no reader left", () => {
        expect(decomment(read("src/styles/tokens/scale-paper.css"))).not.toMatch(/--scale-hover-dock\s*:/);
        for (const f of cssFiles("src"))
            expect(decomment(read(f)), f).not.toMatch(/var\(--scale-hover-dock\)/);
    });
});

describe("U/B8r I-3: the two-cell collapsed dock is not drawn as a circle", () => {
    it("every dock of one line is a capsule: no posture and no shape sets a corner of its own", () => {
        // 9999 px is half the cross extent at any height: a circle on one cell, a capsule on two.
        // The outline draws the same (outline.ts); a dock open to more than one line keeps one
        // row's end, which useDockGlass writes as `--_dock-corner`.
        const css = cssFiles("src/components/dock/styles").map((f) => decomment(read(f))).join("\n");
        expect(css).toMatch(/\.glass-dock\s*\{[^{}]*border-radius:\s*var\(--_dock-corner, 9999px\);/);
        expect(css).not.toMatch(/\.shape-(pill|rounded|card)/);
        expect(css).not.toMatch(/--radius-(dock|circle)\b/);
        for (const [rule] of css.matchAll(/\.glass-dock[^{},]*\.(?:collapsed|expanded)[^{},]*\{[^{}]*\}/g)) expect(rule).not.toMatch(/border-radius/);
    });
});
