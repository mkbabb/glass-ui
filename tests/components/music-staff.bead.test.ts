// The bead breathes for as long as a staff shows its progress. A transform animated inside an
// SVG lays it out on every frame, so the breath is opacity alone.
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

const css = readFileSync("src/components/music-staff/styles.css", "utf8");

it("the bead's breath animates opacity and nothing that needs layout", () => {
    const frames = css.match(/@keyframes music-staff-bead \{([\s\S]*?)\n\}/)?.[1] ?? "";
    const properties = [...frames.matchAll(/([\w-]+):/g)].map((m) => m[1]);
    expect(properties).toEqual(["opacity", "opacity"]);
});
