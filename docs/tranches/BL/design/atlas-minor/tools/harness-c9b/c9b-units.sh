#!/usr/bin/env bash
# c9b-units.sh (critic, round 9, second round): the types and the suites, sequential, for one
# guarded heavy run. The round-9 critic's two tests (harness-k9/tests) run on c9b-cure from an
# untracked tests/k9/, this seat's (harness-c9b/tests) from tests/c9b/; on c9b-r9a the cure's
# dialog-spring and useSpringMount test files run from tests/c9red/ over the first cut's source.
set -uo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
H="$I/tools/harness-c9b"
SUITES="tests/components/dialog tests/components/sheet tests/composables/useSpring.test.ts tests/composables/useSpringMount.test.ts tests/components/expandable-container tests/components/_shared/held-leave.test.ts tests/components/custom/timeline"
$H/one.sh c9b-cure types-cure types
$H/one.sh c9b-stack types-stack types
$H/one.sh c9b-cure suites-cure $SUITES tests/k9 tests/c9b
$H/one.sh c9b-stack suites-stack $SUITES tests/c9b
$H/one.sh c9b-r9a red-r9a tests/c9red tests/c9b
