#!/usr/bin/env bash
# Shared helpers. Every git call that changes a tree goes through t(), which runs
# git -C only on a tree under trees/ that is its own git root.
set -euo pipefail
REC=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121
TREES=$REC/trees
REL=/Users/mkbabb/Programming/.glass-release-1120
MAIN=/Users/mkbabb/Programming/glass-ui
t() {
  local tree="$1"; shift
  case "$tree" in "$TREES"/*) ;; *) echo "t(): $tree is not under $TREES" >&2; return 2;; esac
  [ -d "$tree/.git" ] || { echo "t(): $tree has no .git" >&2; return 2; }
  [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "t(): $tree is not its own root" >&2; return 2; }
  git -C "$tree" "$@"
}
