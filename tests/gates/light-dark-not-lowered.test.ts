// The library build never lowers `light-dark()`: lightningcss's polyfill reads two variables
// that no glass sheet defines, so a lowered colour is invalid and falls to black. This runs a
// declaration through lightningcss with the build's own targets and options.
import { transform } from "lightningcss";
import { describe, expect, it } from "vitest";
import { glassCssTarget, glassLightningcss } from "../../vite.targets";

/** `chrome120` → lightningcss's target encoding (major << 16 | minor << 8). */
function targets(list: string[]): Record<string, number> {
    const names: Record<string, string> = { ios: "ios_saf" };
    return Object.fromEntries(
        list.map((t) => {
            const m = t.match(/^([a-z]+)(\d+)(?:\.(\d+))?$/)!;
            return [names[m[1]] ?? m[1], (Number(m[2]) << 16) | (Number(m[3] ?? 0) << 8)];
        }),
    );
}

const lower = (options: object) =>
    transform({
        filename: "x.css",
        code: Buffer.from(".x{--c:light-dark(oklch(0.86 0.16 30),oklch(0.44 0.16 30));color:light-dark(red,blue)}"),
        minify: true,
        targets: targets(glassCssTarget),
        ...options,
    }).code.toString();

describe("the library build never lowers light-dark()", () => {
    it("emits it native with the build's options", () => {
        expect(lower(glassLightningcss)).not.toMatch(/--lightningcss-(light|dark)/);
        expect(lower(glassLightningcss)).toMatch(/light-dark\(/);
    });

    it("the same targets without them would write the polyfill", () => {
        expect(lower({})).toMatch(/--lightningcss-(light|dark)/);
    });
});
