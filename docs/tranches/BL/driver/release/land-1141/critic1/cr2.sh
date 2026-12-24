set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141/critic1/leg.sh; W="a capture keeps a scrolled run|a resize keeps a run|a run keeps its"
for b in cure b1140 plant; do $L $b $b.2 chromium chromium-headless-new,chromium-headless-new-dark-reduce "rotation|widens" zz-c1.spec.ts; done
$L plant plant.w chromium chromium-headless-new,chromium-headless-new-dark-reduce "$W" release-10-1-2.spec.ts
$L cure cure.w chromium chromium-headless-new,coarse-touch,chromium-headless-new-dark-reduce "$W|after a clickless, cancel-less|a focus after a clickless touch press|after Escape a hover" release-10-1-2.spec.ts release-10-1-3.spec.ts
