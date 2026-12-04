#!/usr/bin/env bash
# applycheck.sh: git apply --check of each row patch, alone and in LANDING's order,
# against a scratch index (no working tree touched), on trees/c4-base (release/11.2.0 at
# 49cc730ea), and on trees/c4-1112's two commits (release/11.1.2 at 7d760cd54, and that
# head over the ports lane's 11.1.x order).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
T=$D/trees
SCR=/private/tmp/claude-504/s/988127592248/scratchpad
check() { local X=$1 c=$2 label=$3; shift 3
  [ "$(git -C "$X" rev-parse --show-toplevel)" = "$X" ] || exit 9
  export GIT_INDEX_FILE=$SCR/idx-c4-$label; local alone="" inorder=""
  for r in "$@"; do git -C "$X" read-tree "$c"; if git -C "$X" apply --cached --check "$D/row-$r.patch" 2>/dev/null; then alone="$alone $r:ok"; else alone="$alone $r:NO"; fi; done
  git -C "$X" read-tree "$c"
  for r in "$@"; do if git -C "$X" apply --cached "$D/row-$r.patch" 2>/dev/null; then inorder="$inorder $r:ok"; else inorder="$inorder $r:NO"; fi; done
  unset GIT_INDEX_FILE; rm -f "$SCR/idx-c4-$label"
  echo "== $label ($(git -C "$X" log -1 --format='%h %s' "$c"))"; echo "alone:$alone"; echo "in order:$inorder"; }
check "$T/c4-base" "$(git -C "$T/c4-base" rev-parse HEAD)" r1120 209 124 127c 127a 127d-test 122
ALL="121 209 124 127c 127b 127a 127d 127d-test 126 126b 122"
X=$T/c4-1112
check "$X" "$(git -C "$X" log --format=%h --grep='^base 7d760cd54' -1)" r1112 $ALL
check "$X" "$(git -C "$X" log --format=%h --grep='^ports 64a' -1)" r1112-ports $ALL
