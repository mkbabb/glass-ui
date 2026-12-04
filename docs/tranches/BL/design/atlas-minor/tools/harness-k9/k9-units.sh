#!/usr/bin/env bash
# k9-units.sh (critic, round 9): types and the stack's suites, sequential, for one guarded heavy run.
set -uo pipefail
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor/tools/harness-k9
SUITES="tests/components/dialog tests/components/sheet tests/composables/useSpring.test.ts tests/composables/useSpringMount.test.ts tests/components/expandable-container tests/components/_shared/held-leave.test.ts tests/components/custom/timeline tests/public-surface.spec.ts"
$H/one.sh k9-cure types-cure types
$H/one.sh k9-base types-base types
$H/one.sh k9-cure suites-cure $SUITES tests/k9
$H/one.sh k9-base suites-base $SUITES
$H/one.sh k9-m5red red-m5 tests/composables/useSpring.test.ts tests/composables/useSpringMount.test.ts tests/components/sheet/sheet-detent-clock.test.ts
$H/one.sh k9-r8 red-m4 tests/composables/useSpringMount.test.ts tests/components/dialog/dialog-spring.test.ts
$H/one.sh k9-q9red red-q9 tests/components/dialog/dialog-spring.test.ts
