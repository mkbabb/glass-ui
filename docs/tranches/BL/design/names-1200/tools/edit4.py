from ed import *
import subprocess
g=lambda *a: subprocess.check_call(["git","-C",str(R),*a])
g("rm","-rq","src/components/handmark","tests/components/custom/handmark","tests/components/handmark","tests-visual/handmark.spec.ts")
g("mv","demo/stories/motion/handmark.vue","demo/stories/motion/text-mark.vue")
g("mv","demo/stories/motion/handmark.stage.vue","demo/stories/motion/text-mark.stage.vue")
rx("package.json",r'            "handmark": \[\n[^\]]*\],\n','')
rx("package.json",r'        "\./handmark": \{\n[^}]*\},\n','')
sub("scripts/data/payload.json",'    "@mkbabb/glass-ui/handmark": 6912,\n','')
rx("scripts/data/surface.json",r'    "@mkbabb/glass-ui/handmark": \[\n[^\]]*\],\n','')
sub("scripts/lib/subpath-policy.mjs",'    blob: "PUBLISH", handmark: "PUBLISH",\n    // The typographic mark: the `mark-*` classes\' draw (HandMark\'s successor).\n','    blob: "PUBLISH",\n    // The typographic mark: the `mark-*` classes\' draw.\n')
sub("scripts/lib/canon-doc.mjs",'    "component:handmark": "src/components/handmark/README.md",\n','')
for f in ("package.json","scripts/data/payload.json","scripts/data/surface.json"): json.loads((R/f).read_text())
rx("vite.targets.ts",r"HandMark's highlight band \(`--hm-band`, the one\n// `light-dark\(\)` in an SFC sheet\) painted `fill: rgb\(0, 0, 0\)` on atlas /demand in Chromium and\n// WebKit\.","A `light-dark()` colour in an\n// SFC sheet once shipped that way and painted black in Chromium and WebKit.")
sub("vite.targets.ts","// U/B8 N-1 (atlas REPORT-B7E §6) — never lower","// Never lower")
P="tests/public-surface.spec.ts"
sub(P,'import * as HandMarkSurface from "@glass/components/handmark";\n','import * as TextMarkSurface from "@glass/components/text-mark";\n')
sub(P,'    { subpath: "handmark", surface: HandMarkSurface, name: "HandMark" },\n','    { subpath: "text-mark", surface: TextMarkSurface, name: "TextMark" },\n')
sub(P,'    { subpath: "handmark", surface: HandMarkSurface, name: "InkMark" },\n','')
sub(P,'            "metric-stack",\n            // [2026','            "metric-stack",\n            "handmark",\n            "fourier-math",\n            // [2026')
sub("demo/stories/motion/routes.ts",'{ id: "handmark", title: "Hand Mark", lede: "Marks drawn by hand on real text." }','{ id: "text-mark", title: "Text Mark", lede: "An underline and a highlight that draw themselves on real text." }')
V="demo/stories/motion/text-mark.vue"
sub(V,'import HandmarkStage from "./handmark.stage.vue";','import TextMarkStage from "./text-mark.stage.vue";')
sub(V,"<HandmarkStage />","<TextMarkStage />")
sub(V,'import { HandMark } from "@mkbabb/glass-ui/handmark";','import { TextMark } from "@mkbabb/glass-ui/text-mark";')
sub(V,'    <p>Who <HandMark>pays in</HandMark> gets connected</p>\n    <p>Up <HandMark shape="circle">threefold</HandMark> since spring</p>','    <p>Who <TextMark>pays in</TextMark> gets connected</p>\n    <p>The part that <TextMark shape="highlight">really matters</TextMark></p>')
V="demo/stories/motion/text-mark.stage.vue"
s=(R/V).read_text()
i=s.index("<template>"); j=s.index("</template>")
s='''<script setup lang="ts">
// Text Mark's stage: the underline, its clear seat and the highlight, each on a line of
// real text. The first line sits two type rungs up and the rest one, so the mark is seen
// holding its proportion.
import { TextMark } from "@glass/components/text-mark";
</script>

<template>
    <div class="text-mark-stage">
        <div class="text-mark-line text-mark-line-lg">
            Who <TextMark>pays in</TextMark> gets connected
        </div>
        <div class="text-mark-line">
            Funds by <TextMark seat="clear">by program</TextMark>
        </div>
        <div class="text-mark-line">
            The part that <TextMark shape="highlight">really matters</TextMark>
        </div>
    </div>
'''.replace("Funds by <TextMark","Schools listed <TextMark")+s[j:].replace("handmark-","text-mark-")
(R/V).write_text(s)
D="src/components/text-mark/README.md"
s=(R/D).read_text(); (R/D).write_text(s[:s.index("\n## HandMark")])
E="src/components/easing/EasingCurve.vue"
sub(E,"""                 THE DRAW-ON, and the mechanism it is NOT. `<HandMark>` draws by
                 pulling a dash shut inside a MASK over the centreline, where the dash
                 is never gated by the ink's own paint. This lane cannot use that
                 mechanism, and the reason is measured rather than assumed:
""","""                 THE DRAW-ON is a wipe and not a dash pulled shut, and the reason is
                 measured rather than assumed:
""")
sub("src/components/easing/README.md","The mechanism is the `clip-path` WIPE — `<HandMark>`'s second draw-on arm — and not\nits `stroke-dashoffset` one, because","The mechanism is a `clip-path` WIPE and not a `stroke-dashoffset` one, because")
sub("src/composables/glass/procedural/prng.ts","that goo-blob, handmark, constellation\n// and fourier-field all seed","that goo-blob, constellation and\n// fourier-field all seed")
sub("DESIGN.md","the surviving in-repo declarations of `color-interpolation-filters=\"sRGB\"` are `src/components/handmark/texture.ts:46` and `src/styles/paper.css:97`]","the surviving in-repo declaration of `color-interpolation-filters=\"sRGB\"` is in `src/styles/paper.css`]")
G="tests/gates/no-orphan-lightningcss-polyfill.test.ts"
sub(G,"""// U/B8 N-1 (atlas REPORT-B7E §6, MO-05): dist/handmark.css carried
// `--hm-band: var(--lightningcss-light, …) var(--lightningcss-dark, …)` and no dist sheet declared
// either variable, so the band was invalid at computed-value time and the highlight painted black.
""","""// A dist sheet once carried `var(--lightningcss-light, …) var(--lightningcss-dark, …)` and no
// sheet declared either variable, so the colour was invalid at computed-value time and painted black.
""")
(R/"tests/gates/light-dark-not-lowered.test.ts").write_text('''// The library build never lowers `light-dark()`: lightningcss's polyfill reads two variables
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
            const m = t.match(/^([a-z]+)(\\d+)(?:\\.(\\d+))?$/)!;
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
        expect(lower(glassLightningcss)).toMatch(/light-dark\\(/);
    });

    it("the same targets without them would write the polyfill", () => {
        expect(lower({})).toMatch(/--lightningcss-(light|dark)/);
    });
});
''')
