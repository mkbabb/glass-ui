"""3-scroll.py: scroll-1200 over names-1200. The feather is the lane's whole block, which turns with the page by its own rule."""
from settle import *
fix("src/styles/utilities/base-misc.css", theirs)
fix("src/styles/glass/liquid-enter.css", sub(ours, ("`.scroll-cascade` (scroll-choreography.css), the section cascade.", "`v-latch` (scroll-choreography.css), a unit shown as it arrives.")))
fix("src/components/tabs/SegmentedTabs.vue", lambda o, b, t: 'import { installPress } from "../../composables/motion/engage/engageMarks";\n')
docs("scroll-1200/docs.patch")
lane("MIGRATION", "scroll")
lane("CHANGELOG", "scroll")
left()
# The minor's own turn for a right-to-left port, whose name nothing reads now.
edit("src/styles/utilities/base-misc.css", ("    .fading-scroll:dir(rtl) {\n        --_fade-to: to left;\n    }\n", ""))
# scripts/data/surface.json is `node scripts/surface.mjs` after the build.
