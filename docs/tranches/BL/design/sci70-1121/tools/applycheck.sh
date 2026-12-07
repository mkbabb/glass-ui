#!/usr/bin/env bash
# applycheck.sh: does each row apply alone over the base, and does this lane's cure.patch
# stack with each sibling lane's patch in both orders and with all three? Applied to a
# throwaway index read from `base` (GIT_INDEX_FILE), so no worktree or branch moves.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sci70-1121
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
T="$L/trees/t"
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
IDX="$T/.git/applycheck-index"
DOCK="$D/dock-1112/cure.patch"
RINGS="$D/rings-1121/cure.patch"
CAPS="$D/capsule-fission/cure-over-1121.patch"
OURS="$L/cure.patch"
stack() {
  local name="$1"; shift
  rm -f "$IDX"
  GIT_INDEX_FILE="$IDX" git -C "$T" read-tree base
  for p in "$@"; do
    if ! out=$(GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --3way "$p" 2>&1); then
      echo "FAIL $name at $(basename "$(dirname "$p")")/$(basename "$p"): $(echo "$out" | grep -v '^Applied\|^Falling' | head -3 | tr '\n' ' ')"
      rm -f "$IDX"; return
    fi
    if echo "$out" | grep -q 'with conflicts'; then echo "CONFLICT $name at $(basename "$p")"; rm -f "$IDX"; return; fi
  done
  echo "ok   $name"
  rm -f "$IDX"
}
echo "$(date '+%F %T') base $(git -C "$T" rev-parse --short base)"
for r in "$L"/rows/*.patch; do stack "alone $(basename "$r" | cut -c1-9)" "$r"; done
stack "ours" "$OURS"
stack "dock then ours" "$DOCK" "$OURS"
stack "ours then dock" "$OURS" "$DOCK"
stack "rings then ours" "$RINGS" "$OURS"
stack "ours then rings" "$OURS" "$RINGS"
stack "capsule then ours" "$CAPS" "$OURS"
stack "ours then capsule" "$OURS" "$CAPS"
stack "capsule, dock (the two siblings alone)" "$CAPS" "$DOCK"
stack "capsule, rings, ours" "$CAPS" "$RINGS" "$OURS"
stack "ours, capsule, rings" "$OURS" "$CAPS" "$RINGS"
stack "dock, rings, ours" "$DOCK" "$RINGS" "$OURS"
stack "ours, dock, rings" "$OURS" "$DOCK" "$RINGS"
