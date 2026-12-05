#!/usr/bin/env bash
# styled.sh <engine>: round 1's styled cases (glass's stylesheet in the page and in each
# shadow root, dark, Reduce Motion, the spring on) on the base (r2b) and the cure (r2c).
# Run under guarded; WebKit with --exclusive webkit. Critic round 2.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204/critic-r2/tools/run.sh
K=tests/components/_shared/critic/critic.browser.test.ts
for t in r2b r2c; do CRITIC_CSS=1 CRITIC_DARK=1 CRITIC_RM=1 "$R" "$t" "$1" "styled-dark-rm-$t-$1" "$K"; done
