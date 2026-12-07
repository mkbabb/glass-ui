#!/usr/bin/env bash
# import.sh (critic round 4): in trees/c1, three commits built from the main repository's
# refs without docs/ (git archive of every top-level path but docs, added to a scratch
# index), each tagged: c4-v1120 (v11.2.0, 8c931641b), c4-fold (5481c4655, v11.2.0 with the
# dwell fold as landed), c4-h1121 (release/11.2.1's head, 6eff5bca9). No work tree moves.
set -euo pipefail
G=/Users/mkbabb/Programming/glass-ui
C=$G/docs/tranches/BL/design/dock-1112/trees/c1
[ -d "$C" ] && [ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ]
gt() { git -C "$C" -c user.name=critic -c user.email=critic@local "$@"; }
W=$(mktemp -d "/private/tmp/claude-504/s/988127592248/scratchpad/c4imp.XXXXXX"); trap 'rm -rf "$W"' EXIT
imp() { local ref=$1 parent=$2 msg=$3 tree
  rm -rf "$W/t" "$W/idx"; mkdir -p "$W/t"
  # shellcheck disable=SC2046
  git -C "$G" archive "$ref" -- $(git -C "$G" ls-tree --name-only "$ref" | grep -v -x docs) | tar -x -C "$W/t"
  GIT_INDEX_FILE="$W/idx" git -C "$C" --work-tree="$W/t" add -A -f .
  tree=$(GIT_INDEX_FILE="$W/idx" git -C "$C" write-tree)
  gt commit-tree "$tree" -p "$parent" -m "$msg"
}
B=$(gt rev-parse base)
V=$(imp 8c931641b "$B" "critic r4: v11.2.0 (8c931641b) without docs/"); gt tag -f c4-v1120 "$V" >/dev/null
F=$(imp 5481c4655 "$V" "critic r4: 5481c4655 (v11.2.0 + the dwell fold) without docs/"); gt tag -f c4-fold "$F" >/dev/null
H=$(imp 6eff5bca9 "$F" "critic r4: release/11.2.1 head 6eff5bca9 without docs/"); gt tag -f c4-h1121 "$H" >/dev/null
for r in 8c931641b 5481c4655 6eff5bca9; do
  n=$(git -C "$G" ls-tree -r "$r" | awk -F"\t" '$2 !~ /^docs\//' | wc -l | tr -d ' '); echo "$r: $n files outside docs/"; done
for t in c4-v1120 c4-fold c4-h1121; do echo "$t $(gt rev-parse $t^{tree}) $(gt ls-tree -r $t | wc -l | tr -d ' ') files"; done
