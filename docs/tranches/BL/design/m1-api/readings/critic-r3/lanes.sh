#!/usr/bin/env bash
# lanes.sh: each lane's cure patch checked on a scratch index in trees/c3: forward over v1121, reverse over v1121
# (already landed), forward over the cure (c3-rows); and the files it shares with the cure.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
T=$D/m1-api/trees/c3
IDX=/private/tmp/claude-504/s/988127592248/scratchpad/c3-lanes.idx
CURE_FILES=$(git -C "$T" diff --name-only v1121 c3-rows)
chk() { GIT_INDEX_FILE=$IDX git -C "$T" read-tree "$1" && GIT_INDEX_FILE=$IDX git -C "$T" apply --cached --check $2 "$3" >/dev/null 2>&1 && echo yes || echo no; }
for p in "$@"; do
  name=$(basename "$(dirname "$p")")/$(basename "$p")
  files=$(grep -E '^\+\+\+ b/' "$p" | sed 's#^+++ b/##' | sort -u)
  shared=$(comm -12 <(echo "$files") <(echo "$CURE_FILES" | sort -u) | tr '\n' ' ')
  echo "$name: fwd-v1121 $(chk v1121 '' "$p"); landed-in-v1121 $(chk v1121 -R "$p"); fwd-cure $(chk c3-rows '' "$p"); shared: ${shared:-none}"
done
rm -f "$IDX"
