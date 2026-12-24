set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141/critic1/leg.sh
$L cure cure 2287,2370 webkit "rotation 844|narrowing" zz-c1.spec.ts
$L b1140 b1140 2287 webkit "rotation 844|narrowing" zz-c1.spec.ts
$L plant plant 2287 webkit "rotation 844|narrowing" zz-c1.spec.ts
$L plant plant.w 2287 webkit "a capture keeps a scrolled run|a resize keeps a run|a run keeps its" release-10-1-2.spec.ts
$L cure cure.w 2287 webkit-dark-reduce "rotation 844|held press|wheel in a glide|after Escape a hover" zz-c1.spec.ts release-10-1-2.spec.ts release-10-1-3.spec.ts
