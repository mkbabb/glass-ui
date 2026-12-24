set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141/critic1/leg.sh
$L cure cure chromium chromium-headless-new - zz-c1.spec.ts
$L b1140 base chromium chromium-headless-new - zz-c1.spec.ts
