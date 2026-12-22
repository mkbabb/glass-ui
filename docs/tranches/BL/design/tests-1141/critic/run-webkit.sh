#!/bin/bash
# Critic, round 1: the WebKit legs, under one exclusive WebKit lock, one run at a time.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
B=$D/trees/critic-380ec2b57
C=$D/trees/critic-cure-380ec2b57
L=$D/critic/logs
G="a capture keeps a scrolled run|after a clickless, cancel-less|a focus after a clickless touch press"
for t in "$B" "$C" "$D/trees/critic-v11.2.1" "$D/trees/critic-v11.2.2"; do test -d "$t"; done
for b in 2287 2370; do
  cd "$B"
  echo "== webkit $b base: originals + critic readings $(date +%T)"
  WK_BUILD=$b GLASS_UI_DEMO_PORT=5743 PI_REPORT=$L/base.webkit-$b.json npx playwright test -c tests-visual/critic.config.ts tests-visual/release-10-1-2.spec.ts tests-visual/release-10-1-3.spec.ts tests-visual/zz-critic-1141.spec.ts -g "$G|crit1|crit2" --project=webkit --workers=1 || echo "exit $?"
  cd "$C"
  echo "== webkit $b cure: restated, light and dark-reduce $(date +%T)"
  WK_BUILD=$b GLASS_UI_DEMO_PORT=5743 PI_REPORT=$L/cure.webkit-$b.json npx playwright test -c tests-visual/critic.config.ts tests-visual/release-10-1-2.spec.ts tests-visual/release-10-1-3.spec.ts -g "$G" --project=webkit --project=webkit-dark-reduce --workers=1 || echo "exit $?"
done
for tag in v11.2.1 v11.2.2; do
  cd "$D/trees/critic-$tag"
  echo "== webkit 2287 $tag: the original capture test $(date +%T)"
  WK_BUILD=2287 GLASS_UI_DEMO_PORT=5743 PI_REPORT=$L/$tag.webkit-2287.json npx playwright test -c tests-visual/critic.config.ts tests-visual/release-10-1-2.spec.ts tests-visual/zz-critic-1141.spec.ts -g "a capture keeps a scrolled run|crit2" --project=webkit --workers=1 || echo "exit $?"
done
echo "== done $(date +%T)"
