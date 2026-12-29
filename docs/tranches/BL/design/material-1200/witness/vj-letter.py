"""vj-letter.py <value.js tree at val-431>: makes the ink changes value.js's letter asks for, as the letter prints them."""
import sys
T = sys.argv[1] + "/"
def sub(f, a, b, n=1):
    t = open(T + f).read(); assert t.count(a) == n, (f, t.count(a), a); open(T + f, "w").write(t.replace(a, b))
I = "demo/color-session/ink.ts"
sub(I, 'ink: { light: "oklch(0.28 0.035 70)", dark: "oklch(0.17 0.03 70)" },', 'ink: { light: "hsl(30 85% 97%)", dark: "hsl(26 22% 17%)" },')
sub(I, "base: { light: 0.14, dark: 0.18 },", "base: { light: 0.892, dark: 0.892 },")
sub(I, "    quiet: -1,\n    resting: 0,\n    floating: 1,\n", "    quiet: 1,\n    resting: 2,\n    floating: 0,\n")
sub(I, "export const PRODUCER_BACKDROP_SATURATE = 1.5;", "export const PRODUCER_BACKDROP_SATURATE = 1;")
C = "test/ink-real-composite.test.ts"
sub(C, 'ink: token(light, "--glass-veil-ink"),', 'ink: token(glassTokens("color-radius.css"), "--card"),')
sub(C, 'ink: token(dark, "--glass-veil-ink"),', 'ink: token(dark, "--card"),')
sub(C, 'base: Number(token(light, "--glass-veil-base")),', 'base: Number(token(light, "--glass-bound")),')
sub(C, 'base: Number(token(dark, "--glass-veil-base")),', 'base: Number(token(light, "--glass-bound")),')
sub(C, "const rungs = { quiet: -1, resting: 0, floating: 1 } as const;", "const rungs = { quiet: 1, resting: 2, floating: 0 } as const;")
sub(C, '"calc(var(--glass-veil-base) - 1 * var(--glass-veil-step))"', '"var(--glass-bound)"')
K = "test/ink.test.ts"
sub(K, 'requiredOklch(dark ? "oklch(0.17 0.03 70)" : "oklch(0.28 0.035 70)")', 'requiredOklch(dark ? "hsl(26 22% 17%)" : "hsl(30 85% 97%)")')
t = open(T + K).read(); a, b = t.split("afterAll(() => {", 1)
open(T + K, "w").write(a + "afterAll(() => {" + b.replace("itProducerHeld(", "it("))
import json
H = T + "test/producer-held.json"; j = json.load(open(H)); assert len(j["rows"]) == 5; j["rows"] = []; open(H, "w").write(json.dumps(j, indent=4, ensure_ascii=False) + "\n")
sub(K, "        // Both light arms are exercised by the ambient band.\n        expect(departed).toBeGreaterThan(0);\n        expect(departed).toBeLessThan(AMBIENTS.length);", "        // The plate keeps its own scheme's ink over every ambient.\n        expect(departed).toBe(0);")
sub(K, "expect(LOf(ink)).toBeLessThan(0.1);", "expect(LOf(ink)).toBeLessThan(0.3);")
sub(K, "expect(worst(ink, Ls)).toBeGreaterThan(worst(flipped, Ls));", "expect(worst(ink, Ls)).toBeGreaterThanOrEqual(worst(flipped, Ls));")
sub(K, "expect(worst(inkOver(Ls), Ls)).toBeGreaterThan(worst(meanInk, Ls));", "expect(worst(inkOver(Ls), Ls)).toBeGreaterThanOrEqual(worst(meanInk, Ls));")
sub(K, 'it("a dark field takes the light pole, pair-wide"', 'it("a dark field keeps the dark pole, pair-wide"')
sub(K, "expect(plateInkDeparts(resolvePlateInk(resting, false), false)).toBe(true);", "expect(plateInkDeparts(resolvePlateInk(resting, false), false)).toBe(false);")
sub(K, "expect(plateInkDeparts(resolvePlateInk(floating, false), false)).toBe(true);", "expect(plateInkDeparts(resolvePlateInk(floating, false), false)).toBe(false);")
sub(K, "expect(darkPlate).toBeGreaterThan(darkAmbient);", "expect(darkPlate).toBeGreaterThanOrEqual(darkAmbient);")
# the eight composites, and the plate under the default seed's dark ink, as Chromium paints them on the cure (vj-pixels.mjs)
for old, new in {"117 115 113": "251 244 238", "167 165 163": "252 245 239", "149 148 146": "248 242 236", "190 187 184": "250 244 239", "86 84 82": "55 44 36", "135 134 132": "56 45 37", "55 53 52": "53 43 36", "150 148 146": "67 57 50"}.items():
    sub(C, f'"rgb({old})"', f'"rgb({new})"')
t = open(T + C).read()
a = t.index('    it("the headroom band is live'); b = t.index("    for (const dark of [false, true]) {", a)
t = t[:a] + '''    it("floor + headroom is reachable on every plate of both schemes", () => {
        for (const dark of [false, true])
            for (const surface of ["resting", "floating", "veil"] as const)
                for (const a of SWEEP)
                    expect(maxReachable(resolveSurfaceLightness(surface, a, dark)), `${surface}@${a}`)
                        .toBeGreaterThanOrEqual(TEXT_CONTRAST_FLOOR + CERTIFY_HEADROOM);
    });

    it("the case that threw at boot stays read: some bare ambient puts floor + headroom out of reach", () => {
        const unreachable = SWEEP.filter((a) => {
            const r = safeAccentColor(requiredOklch(PICKS[0]), grey(a), {
                minimumRatio: TEXT_CONTRAST_FLOOR + CERTIFY_HEADROOM,
                gamut: "srgb",
            });
            return !r.ok && r.error.code === "contrast_unreachable";
        });
        expect(unreachable.length).toBeGreaterThan(0);
    });

''' + t[b:]
open(T + C, "w").write(t)
sub(C, 'const surfaceL = resolveSurfaceLightness("veil", a, dark);', 'const surfaceL = resolveSurfaceLightness("page", a, dark);')
sub(C, "`${pick} on veil@${a}`", "`${pick} on page@${a}`")
sub(K, "expect(Math.abs(r! - 43)).toBeLessThanOrEqual(2);\n        expect(g).toBe(0);\n        expect(Math.abs(b! - 16)).toBeLessThanOrEqual(2);", "expect(Math.abs(r! - 180)).toBeLessThanOrEqual(2);\n        expect(Math.abs(g! - 34)).toBeLessThanOrEqual(2);\n        expect(Math.abs(b! - 95)).toBeLessThanOrEqual(2);")
sub(K, "expect(parseOklch(certifyAccentInk(SEED, restingOver(plate))).C).toBeLessThan(IDENTITY_CHROMA_HOLD * SEED_C);", "expect(parseOklch(certifyAccentInk(SEED, restingOver(plate))).C).toBeGreaterThanOrEqual(IDENTITY_CHROMA_HOLD * SEED_C);")
sub(K, "// The bound binds: the plate referent's own walk drains the hue (the pole).", "// The plate referent's own walk holds the hue now.")
sub(K, "        // Deeper than the mean's walk (rgb 92,0,43, 4.08:1 on the GPU ground),\n        // at the held bound (~rgb 43,0,16).\n", "")
P = "demo/test/about/ss8-b09-ink.test.ts"
sub(P, "measured plate rgb(126 25 44)", "measured plate rgb(56 42 34)")
sub(P, 'toOklch("rgb(126 25 44)")', 'toOklch("rgb(56 42 34)")')
t = open(T + P).read(); a = t.index('    it("RED at 0.68'); b = t.index("    }, 120_000);\n", a) + len("    }, 120_000);\n")
open(T + P, "w").write(t[:a] + '''    it("GREEN at 0.98, the light ceiling, so the dark field's own ceiling can go", () => {
        expect(failing(0.98).length).toBe(0);
    }, 120_000);
''' + t[b:])
