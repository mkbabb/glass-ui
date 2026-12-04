#!/usr/bin/env bash
# r9b-units.sh (round 9, build round 2): the types at each landing stage and the stack's suites,
# sequential, for one guarded heavy run. The critic's two round-9 tests (harness-k9/tests) run on
# r9b-cure from an untracked tests/k9/.
set -uo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
H="$I/tools/harness-r9b"; T="$I/trees"
SUITES="tests/components/dialog tests/components/sheet tests/composables/useSpring.test.ts tests/composables/useSpringMount.test.ts tests/components/expandable-container tests/components/_shared/held-leave.test.ts tests/components/custom/timeline"
[ -d "$T/r9b-cure/.git" ] && mkdir -p "$T/r9b-cure/tests/k9" && cp "$I/tools/harness-k9/tests/"*.test.ts "$T/r9b-cure/tests/k9/"
$H/one.sh r9b-m4 types-m4 types
$H/one.sh r9b-work types-work types
$H/one.sh r9b-stack types-stack types
$H/one.sh r9b-work types-test-work types-test
$H/one.sh r9b-cure suites-cure $SUITES tests/k9
$H/one.sh r9b-m4 suites-m4 $SUITES
$H/one.sh r9b-stack suites-stack $SUITES
