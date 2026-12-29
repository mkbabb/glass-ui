"""2-names.py: names-1200 over paths-1200 on the minor. A removed name leaves whichever side holds it; the minor's own rules stay."""
from settle import *
fix("src/components/chip/chipVariants.ts", sub(ours, (" glass-capsule-hover", "")))
fix("src/components/select/SelectTrigger.vue", sub(ours, (" glass-capsule-hover", "")))
# paths-1200 moved the two root tokens to tokens/sizing-config.css, so the lane adds its registration alone.
fix("src/components/configurator/styles.css", lambda o, b, t: t[:t.index("/* The ONE section-vs-chrome")])
fix("src/components/metric/styles.css", lambda o, b, t: o[:o.index("    /* ── The two layout composers")] + t)
fix("src/styles/glass/liquid-enter.css", sub(ours, ("`useLiquidReveal`, the source-rect bloom.", "`useElementMorph` from the trigger's rect.")))
fix("src/styles/tokens/scale-paper.css", lambda o, b, t: o[:o.index("    /* Reads the house `--focus-ring-color`")] + t)
payload("x/eb9f160", "x/029cb2d")
(T / "src/components/handmark/HandMark.vue").unlink()
edit("src/composables/motion/engage/engageClasses.ts", ('    handmark: "static",\n', ""))
docs("names-1200/cure-on-paths.patch")
subprocess.run(["patch", "-p1", "-s", "-d", str(T), "-i", str(D / "names-1200/migration-table.patch")], check=True)
lane("MIGRATION", "names")
lane("CHANGELOG", "names")
left()
