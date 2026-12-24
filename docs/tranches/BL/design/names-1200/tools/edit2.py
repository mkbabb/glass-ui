from ed import *
M="src/styles/tokens/scheme-motion.css"
sub(M,"§2.W/§2.X motion-weight + cartoon-punch ·","§2.W motion-weight ·")
cut(M,"    /* ═══════════════════════════════════════════════\n       §2.X — the loud register","    /* §2.Y")
sub(M,"""The fade survives. `--ease-cartoon-punch` re-aliases to the non-overshooting
   standard ease (belt-and-suspenders — the weight=0 already kills the punch
   amplitude on a weight-scaled surface; the alias also removes the curve shape for
   any consumer driving a non-amplitude leg). */""","The fade survives. */")
sub(M,"        --ease-cartoon-punch: var(--ease-standard);\n","")
D="DESIGN.md"
rx(D,r"\*\*The Cartoon punch — `--ease-cartoon-punch` \(§Easing\)\.\*\* [^\n]*","**The Cartoon punch.** The springs are the calm Liquid-Glass vocabulary, and nothing in glass overshoots past the panel spring (about 4%). The Cartoon register (§L4; §Shadows, the moving cast) has no curve of its own: its exaggeration lives in a surface's keyframe stops (the cel slam's anticipation and punch) and in `--motion-weight`, not in a curve past the spring fence. A spatial morph that should overshoot plays `--spring-panel` on `--spring-panel-duration`, and an arrival plays `--spring-present`.")
sub(D,"capped at the panel spring, which `--ease-cartoon-punch` names","capped at the panel spring")
cut(D,"### Cartoon punch (the panel spring)","### ") if False else None
s=(R/D).read_text(); i=s.index("### Cartoon punch (the panel spring)"); j=s.index("- **`--ease-cartoon-punch`**: `var(--spring-panel)`\n")+len("- **`--ease-cartoon-punch`**: `var(--spring-panel)`\n")
while s[j]=="\n": j+=1
(R/D).write_text(s[:i]+s[j:])
sub(D,"(its motion half is `--ease-cartoon-punch`, §L2)","(its motion half is the cel slam's keyframes, §L2)")
O="tests/styles/no-overshoot-past-panel.test.ts"
sub(O,"""// The loud register is the panel spring itself, not a raw curve with a dip below zero and
// a 1.22 peak, and glass reads it nowhere: the cartoon cast follows its press on the
// present spring.""","""// There is no loud curve beside the springs: the cartoon cast follows its press on the
// present spring.""")
cut(O,'    it("--ease-cartoon-punch aliases','    it("the cartoon cast follows','''    it("glass declares and plays no curve outside the springs' names", () => {
        expect(motion).not.toMatch(/--ease-cartoon-punch/);
        const loud = motionItems().filter(({ item }) => item.includes("--ease-cartoon-punch"));
        expect(loud.map(({ file, item }) => `${file}: ${item}`)).toEqual([]);
    });

''')
sub("tests/components/liquid-fill.tint-tween.browser.test.ts","    --ease-cartoon-punch: linear; --motion-tempo: 1;","    --motion-tempo: 1;")
sub("tests-visual/disclosure-rotate.spec.ts","PRM — `--ease-cartoon-punch` self-re-aliases to the no-overshoot `--ease-standard` under\n//       reduce (scheme-motion.css), so the caret still flips","PRM — the present spring's clock is 0s under reduce, so the caret still flips")
