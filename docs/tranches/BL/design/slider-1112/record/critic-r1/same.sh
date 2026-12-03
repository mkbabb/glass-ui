#!/usr/bin/env bash
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112/trees
files="src/components/slider/Slider.vue src/components/slider/styles.css src/styles/glass/glass-chip.css src/styles/glass/liquid-fill.css src/styles/glass/grasp.css src/styles/tokens/sizing.css src/components/sheet/detents/use.ts tests/components/a11y/coarse-target.test.ts tests/components/ui/slider/touch-intent.test.ts tests/styles/glass-subtlety.test.ts"
for f in $files; do
  a=$(git -C $T/crit-20 rev-parse cure:$f); b=$(git -C $T/b20 rev-parse cure:$f)
  c=$(git -C $T/crit-12 rev-parse cure:$f); d=$(git -C $T/bare12 rev-parse bare12:$f)
  e=$(git -C $T/crit-12 rev-parse curep:$f); g=$(git -C $T/b12 rev-parse cure12p:$f)
  echo "$f 20:$([ $a = $b ] && echo same || echo DIFF) 12bare:$([ $c = $d ] && echo same || echo DIFF) 12p:$([ $e = $g ] && echo same || echo DIFF)"
done
echo "whole-tree diff, crit-20 cure vs b20 cure (names):"
diff <(git -C $T/crit-20 ls-tree -r cure | grep -v ' docs/') <(git -C $T/b20 ls-tree -r cure | grep -v ' docs/') | awk '{print $NF}' | sort -u
echo "whole-tree diff, crit-12 cure vs bare12:"
diff <(git -C $T/crit-12 ls-tree -r cure) <(git -C $T/bare12 ls-tree -r bare12) | awk '{print $NF}' | sort -u
