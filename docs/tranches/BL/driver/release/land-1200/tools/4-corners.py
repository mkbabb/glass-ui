"""4-corners.py: corners-1200 over scroll-1200, with the minor's lines kept. Its own settling over release/11.5.0 is the model."""
from settle import *
import re
drop = lambda rx: (lambda o, b, t: re.sub(rx, "", o, flags=re.M))
S = T / "src/components/_shared/shape"
for f in ("useBarShape.ts", "baseSize.ts"):         # the minor's base size had the bar's shape as its one reader
    if (S / f).exists(): (S / f).unlink()
fix("src/components/badge/index.ts", sub(ours, ("rounded-badge", "rounded-mark")))
fix("src/components/button/Button.vue", drop(r"^.*useBarShape.*\n"))
fix("src/components/card/styles.css", sub(theirs, ("var(--space-family)", "var(--pad-room)")), sub(theirs, ("var(--space-body)", "var(--pad-plate)")))
fix("src/components/chip/Chip.vue", sub(ours, ("ChipMode, ", "")), lit('        v-else-if="selectable"\n        data-engagement="chosen"\n'), lit('        v-else-if="action"\n        data-engagement="pressed"\n'), none)
edit("src/components/chip/Chip.vue", ('            v-bind="controlAttrs"\n            class="glass-chip__content', '            v-bind="controlAttrs"\n            data-engagement="chosen"\n            class="glass-chip__content'),
     ('            type="button"\n            class="glass-chip__remove', '            type="button"\n            data-engagement="pressed"\n            class="glass-chip__remove'))
fix("src/components/chip/chipVariants.ts", sub(theirs, ("text-base font-sans", "text-[length:var(--type-body)]/(--type-leading-body) font-sans font-normal")))
fix("src/components/music-staff/styles.css", sub(ours, ("--radius-panel", "--radius-surface")))
fix("src/components/slider/styles.css", sub(ours, ("--shadow-sm", "--glass-shadow-wash")))
fix("src/components/toast/ToastAction.vue", sub(ours, ("rounded-button", "rounded-control")))
fix("src/components/toggle-group/ToggleGroupItem.vue", drop(r"^.*useBarShape.*\n"), sub(ours, ("shape === 'cell' ? 'cell' : barShape", "shape === 'cell' ? 'cell' : undefined")))
p = T / "src/components/toggle-group/ToggleGroupItem.vue"; s = p.read_text()
p.write_text(re.sub(r"^const barShape = useBarShape.*\n", "", s, flags=re.M).replace("/* A tile's corner is its form's, so nothing measures it. */\n", ""))
# Both lists of what is left out. The first stands in a `:where()`, so an invalid control's red edge still wins over a chosen one's.
fix("src/styles/accessibility.css",
    lambda o, b, t: o.replace("so it is left out. */", "so it is left out. A Chip that is selected and removed\n   is marked once, on its root, and its toggle inside takes no mark. */"),
    lit('        ):where(:not(.glass-menu-row, .toggle-group__item[data-shape="cell"], .glass-chip__toggle)) {\n'),
    lit('        ):not(.control-bit, .toggle-group__item[data-shape="cell"], .glass-chip__toggle) {\n'))
fix("src/styles/tokens/glass.css", lambda o, b, t: "@layer components.glass {\n" + o[o.index("    /* A DARK SECTION"):o.index("    :root,\n    .glass-chip")].rstrip() + "\n}\n\n")
fix("src/styles/utilities/a11y-overrides.css", sub(ours, ('[data-mode="selectable"]', "[data-selectable]")))
fix("tests/components/card/card-pad.test.ts", sub(ours, ("data-corner", "data-pad")))
fix("tests/styles/utility-layer.test.ts", sub(ours, ("--radius-button", "--radius-media")))
lane("MIGRATION", "corners")
lane("CHANGELOG", "corners")
left()
