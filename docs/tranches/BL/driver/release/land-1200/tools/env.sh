# env.sh: paths and a checked git for the landing's scripts. Source it from bash.
set -euo pipefail
G=/Users/mkbabb/Programming/glass-ui; D=$G/docs/tranches/BL/design; L=$G/docs/tranches/BL/driver/release/land-1200
T=$L/trees/t; W=/Users/mkbabb/Programming/.glass-release-1200; GD=~/.claude/guard/guarded
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
g() { git -C "$T" "$@"; }
