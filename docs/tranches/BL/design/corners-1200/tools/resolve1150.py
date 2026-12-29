"""resolve1150.py <tree>: this lane merged over release/11.5.0, each side's change kept."""
import re, subprocess, sys
T = sys.argv[1] + "/"
C = re.compile(r"<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n", re.S)
def fix(f, *picks):
    it = iter(picks); s = open(T + f).read(); n = len(C.findall(s)); assert n == len(picks), (f, n)
    s = C.sub(lambda m: next(it)(m), s); assert "<<<<" not in s and ">>>>" not in s; open(T + f, "w").write(s)
ours = lambda m: m[1]
theirs = lambda m: m[2]
sub = lambda *p: (lambda m: __import__("functools").reduce(lambda s, q: s.replace(*q), p, m[1]))
drop = lambda rx: (lambda m: re.sub(rx, "", m[1], flags=re.M))
fix("scripts/data/surface.json", ours)
fix("src/components/badge/index.ts", sub(("rounded-badge", "rounded-mark")))
fix("src/components/button/Button.vue", drop(r"^.*useBarShape.*\n"))
fix("src/components/card/styles.css", lambda m: m[2].split("        --card-pad")[0] + "        --card-pad: var(--pad-room); /* 20 */\n",
    lambda m: m[2].split("        --card-pad")[0] + "        --card-pad: var(--pad-plate); /* 12 */\n")
fix("src/components/chip/Chip.vue", sub(("ChipMode, ", "")), lambda m: '        v-else-if="selectable"\n        data-engagement="chosen"\n',
    lambda m: '        v-else-if="action"\n        data-engagement="pressed"\n', lambda m: "")
p = T + "src/components/chip/Chip.vue"; s = open(p).read()
s = s.replace('''            v-bind="controlAttrs"
            class="glass-chip__content''', '''            v-bind="controlAttrs"
            data-engagement="chosen"
            class="glass-chip__content''').replace('''            type="button"
            class="glass-chip__remove''', '''            type="button"
            data-engagement="pressed"
            class="glass-chip__remove'''); open(p, "w").write(s)
fix("src/components/music-staff/styles.css", sub(("--radius-panel", "--radius-surface")))
fix("src/components/slider/styles.css", sub(("--shadow-sm", "--glass-shadow-wash")))
fix("src/components/toast/ToastAction.vue", sub(("rounded-button", "rounded-control")))
fix("src/components/toggle-group/ToggleGroupItem.vue", drop(r"^.*useBarShape.*\n"), sub(("barShape", "undefined")))
for f, n in (("src/composables/dom/useHydrating.ts", 2), ("src/styles/accessibility.css", 1), ("tests/composables/dom/useHydrating.test.ts", 2)): fix(f, *[ours] * n)
fix("src/styles/tokens/glass.css", lambda m: "@layer components {\n" + m[1][m[1].index("    /* A DARK SECTION"):m[1].index("    :root,\n    .glass-chip")].rstrip() + "\n}\n\n")
fix("src/styles/utilities/a11y-overrides.css", sub(('[data-mode="selectable"]', "[data-selectable]")))
fix("tests/components/card/card-pad.test.ts", sub(("data-corner", "data-pad")))
p = T + "src/components/toggle-group/ToggleGroupItem.vue"; s = open(p).read()
s = re.sub(r"^const barShape = useBarShape.*\n", "", s, flags=re.M).replace("/* A tile's corner is its form's, so nothing measures it. */\n", ""); open(p, "w").write(s)
# baseSize.ts, new in 11.5.0, was read by useBarShape alone, so it goes too: git rm src/components/_shared/shape/{useBarShape,baseSize}.ts
fix("src/components/chip/chipVariants.ts", lambda m: m[2].replace("w-12 text-base", "w-12 text-body"))
