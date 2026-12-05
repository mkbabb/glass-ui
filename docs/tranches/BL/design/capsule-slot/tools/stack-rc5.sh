#!/usr/bin/env bash
# stack-rc5.sh <tree> <head-commit> <M-26.patch>: M-26 against the rc.5 queue as it stands, in
# scratch indexes over the tree's head archive commit (its index and work tree never written).
# Each line: the order applied, then what failed (or "applies"), then the tree id.
set -uo pipefail
TREE="$(cd "$1" && pwd)"; HEAD_C="$2"; M="$(cd "$(dirname "$3")" && pwd)/$(basename "$3")"
test -d "$TREE/.git" || exit 1
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
SCRATCH="${SCRATCH:-/private/tmp/claude-504/s/988127592248/scratchpad}"
IDX="$SCRATCH/rc5.$$.index"
trap 'rm -f "$IDX"' EXIT
path() {
  case "$1" in
    MB-08) echo "$D/sheet-rows/cure.patch" ;;
    GM-12) echo "$D/dock-rail/rows/GM-12.patch" ;;
    atlas-minor) echo "$D/atlas-minor/cure.patch" ;;
    linger) echo "$D/dock-linger/cure.patch" ;;
    press) echo "$D/dock-press-1204/rows/press-1120.patch" ;;
    G-1) echo "$D/atlas-relay-1204/rows/G-1.patch" ;;
    M-26) echo "$M" ;;
  esac
}
order() {
  rm -f "$IDX"; GIT_INDEX_FILE="$IDX" git -C "$TREE" read-tree "$HEAD_C"
  local failed=""
  for n in "$@"; do
    GIT_INDEX_FILE="$IDX" git -C "$TREE" apply --cached "$(path "$n")" 2>/dev/null || failed="$failed $n"
  done
  echo "$* :: ${failed:- applies} :: $(GIT_INDEX_FILE="$IDX" git -C "$TREE" write-tree | cut -c1-8)"
}
for n in MB-08 GM-12 atlas-minor linger press G-1 M-26; do f="$(path "$n")"; echo "$n $(shasum -a 256 "$f" | cut -c1-8) ${f#"$D"/}"; done
order GM-12 M-26
order GM-12 G-1 M-26
order GM-12 M-26 G-1
order GM-12 linger M-26
order GM-12 M-26 linger
order MB-08 GM-12 atlas-minor linger press G-1 M-26
order MB-08 GM-12 M-26 atlas-minor linger press G-1
order MB-08 GM-12 atlas-minor linger press M-26 G-1
