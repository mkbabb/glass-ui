import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// What the dark dock lets through (components/dock/styles/dock.css), over white, its worst
// ground: the card at `--dock-strength`, black over a share of the rest, the page through
// what is left. The words that are not chosen stand at `--_quiet` (controls/mark.css).
const css = (f: string): string => readFileSync(`src/${f}`, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const dock = css("components/dock/styles/dock.css");
const mark = css("components/dock/styles/controls/mark.css");
const arm = css("styles/tokens/dark-arm.css");
const num = (s: string, re: RegExp): number => Number(re.exec(s)![1]);
type Rgb = number[];
const hsl = (token: string): Rgb => {
    const [h, s, l] = new RegExp(`${token}: hsl\\(([\\d.]+) ([\\d.]+)% ([\\d.]+)%\\)`).exec(arm)!.slice(1).map(Number);
    return [0, 8, 4].map((n) => {
        const k = (n + h / 30) % 12;
        return l / 100 - (s / 100) * Math.min(l / 100, 1 - l / 100) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    });
};
const over = (a: Rgb, t: number, b: Rgb): Rgb => a.map((v, i) => v * t + b[i] * (1 - t));
const lum = (c: Rgb): number =>
    c.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a: Rgb, b: Rgb): number => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);

describe("a dark dock over white", () => {
    const body = /:is\(\.dark \.glass-dock[^{]*\{([^}]*)\}/.exec(dock)![1];
    const strength = num(body, /--dock-strength: ([\d.]+)/);
    const under = num(body, /--_dock-under: rgb\(0 0 0\) calc\((\d+)%/) / 100;
    const clear = 1 - strength;
    const plate = over(hsl("--card"), strength, [clear, clear, clear].map((v) => (v * (1 - under)) / clear));
    const ink = hsl("--foreground");
    const word = contrast(over(ink, num(mark, /--_quiet: [^;]* (\d+)%/) / 100, plate), plate);
    it("holds every word at 4.5:1", () => expect(word).toBeGreaterThanOrEqual(4.5));
    it("keeps the chosen one the strongest", () => {
        const fill = num(/\.dark :is\([^{]*\{([^}]*)\}/.exec(mark)![1], /--_mark-fill: [^;]* (\d+)%/) / 100;
        expect(contrast(ink, over(ink, fill, plate))).toBeGreaterThan(word);
    });
});
