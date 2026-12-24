#!/usr/bin/env bash
# rows.sh: rebuild the four rows as commits on `rows` from the tree's `cure`, export rows/*.patch and cure.patch, and
# check that the patches applied to the base rebuild the cure.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/scroll-1200; T=$S/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
g() { git -C "$T" -c user.name=seat -c user.email=seat@local "$@"; }
g checkout -q -B rows base
hunk() { # hunk <file> <n>: apply the nth hunk of the file's change to the index and the tree
    g diff base cure -- "$1" | python3 -c '
import re,sys
t=sys.stdin.read(); i=t.index("@@ "); h=[x for x in re.split(r"(?m)^(?=@@ )", t[i:]) if x]
sys.stdout.write(t[:i]+h[int(sys.argv[1])-1])' "$2" | g apply --index --recount -
}
whole() { for f in "$@"; do if g cat-file -e "cure:$f" 2>/dev/null; then g checkout -q cure -- "$f"; else g rm -q -- "$f"; fi; done; }
I=src/composables/motion/core/index.ts; X=src/styles/index.css
whole $(g diff --name-only base cure -- src/components/fading-scroll src/components/card src/components/command src/components/configurator src/components/select src/styles/glass/overlay-plate.css src/styles/tokens/offsets.css src/styles/utilities src/composables/motion/scroll/scrollReader.ts src/composables/motion/scroll/useScrollTrigger.ts demo/shell/BottomDock.vue tests/components/fading-scroll.contract.test.ts tests-visual/fading-scroll.spec.ts)
g commit -qm "feat(fading-scroll)!: the feathers stand still, with no script"
whole src/composables/motion/scroll/useScrollChrome.ts src/styles/scroll-chrome.css src/styles/tokens/property-regs-specular.css tests/composables/motion/useScrollChrome.test.ts
hunk $I 1
g commit -qm "feat(scroll-chrome)!: a bar's collapse is a state, set once a turn"
whole $(g diff --name-only base cure -- src/components/tabs src/styles/tokens/scheme-motion.css tests-visual/drag-morph.spec.ts tests-visual/tabs-keys.spec.ts tests-visual/motion-axis.spec.ts)
hunk $I 2; hunk $X 2
g commit -qm "feat(tabs)!: a strip takes no drag; its indicator's writer stays inside"
whole $(g diff --name-only rows cure)
g commit -qm "feat(scroll)!: the scroll reveal and the cascade go; the latch is the way across"
g diff --quiet rows cure || { echo "rows do not rebuild the cure"; exit 1; }
mkdir -p "$S/rows"; n=0
for r in fading-scroll scroll-chrome strip-drag scroll-reveal; do
    n=$((n + 1)); g diff --binary "rows~$((5 - n))" "rows~$((4 - n))" > "$S/rows/$n-$r.patch"
done
g diff --binary base rows > "$S/cure.patch"
g checkout -q -B check base; for p in "$S"/rows/*.patch; do g apply --index "$p"; done
g diff --cached --quiet rows && echo "the rows rebuild the cure"
g reset -q --hard base; g apply --index "$S/cure.patch"; g diff --cached --quiet rows && echo "cure.patch rebuilds the cure"
g reset -q --hard base; g checkout -q cure; g branch -q -D check
wc -c "$S"/rows/*.patch "$S/cure.patch"
