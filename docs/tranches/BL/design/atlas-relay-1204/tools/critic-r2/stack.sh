#!/usr/bin/env bash
# stack.sh: apply orders of the frozen inputs with git apply --cached into a scratch index read
# from critic-r2-base's commit; print the tree each order gives. No work tree is written.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-relay-1204
T=$L/trees/critic-r2-base; I=$L/readings/critic-r2/inputs
[ -d "$T/.git" ] || { echo "no base"; exit 9; }
run() {
  local label="$1"; shift
  export GIT_INDEX_FILE=$L/trees/.critic-r2-index
  rm -f "$GIT_INDEX_FILE"
  git -C "$T" read-tree HEAD
  for p in "$@"; do
    if ! out=$(git -C "$T" apply --cached "$I/$p.patch" 2>&1); then echo "$label: FAILS at $p: $(echo "$out" | head -2 | tr '\n' ' ')"; rm -f "$GIT_INDEX_FILE"; unset GIT_INDEX_FILE; return; fi
  done
  echo "$label: $(git -C "$T" write-tree | cut -c1-8)  ($*)"
  rm -f "$GIT_INDEX_FILE"; unset GIT_INDEX_FILE
}
date '+%F %T'
run "G-1 alone" G-1
run "M-26 alone" M-26
run "GM-12, M-26" GM-12 M-26
run "GM-12, M-26, G-1" GM-12 M-26 G-1
run "G-1, GM-12, M-26" G-1 GM-12 M-26
run "GM-12, G-1, M-26" GM-12 G-1 M-26
run "queue, G-1 last" MB-08 GM-12 atlas-minor dwell press M-26 G-1
run "G-1 first, queue" G-1 MB-08 GM-12 atlas-minor dwell press M-26
run "queue without M-26, G-1" MB-08 GM-12 atlas-minor dwell press G-1
run "queue without G-1" MB-08 GM-12 atlas-minor dwell press M-26
