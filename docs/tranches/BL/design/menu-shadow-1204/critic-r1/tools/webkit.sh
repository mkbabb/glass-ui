#!/usr/bin/env bash
# webkit.sh: every WebKit reading of critic round 1 in one session, run under
# guarded --exclusive webkit: the row's witness and the critic's cases on the base (c1)
# and on the cure (c1s), then the styled dark reduced-motion pass on the cure.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204/critic-r1/tools/run.sh
C=tests/components/_shared/critic/critic.browser.test.ts
"$R" c1 webkit base-webkit >/dev/null
"$R" c1s webkit cure-webkit >/dev/null
"$R" c1 webkit critic-base-webkit "$C" >/dev/null
"$R" c1s webkit critic-cure-webkit "$C" >/dev/null
CRITIC_CSS=1 CRITIC_DARK=1 CRITIC_RM=1 "$R" c1s webkit styled-dark-rm-cure-webkit "$C" >/dev/null
echo webkit-done
