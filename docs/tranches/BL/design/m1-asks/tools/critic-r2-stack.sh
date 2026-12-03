#!/usr/bin/env bash
# critic-r2-stack.sh: the round-2 critic's stacking reads. git apply --cached against the
# critic's base tree's index (a scratch index file), each chain applied in order, one line per
# patch. Touches no work tree and no branch.
set -euo pipefail
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
M=$BL/design/m1-asks
B=$M/trees/critic-r2-base
test -d "$B/.git"
export GIT_INDEX_FILE=$M/trees/.idx-critic-r2
trap 'rm -f "${GIT_INDEX_FILE:?}"' EXIT
chain() {
  local q
  echo "chain: $*" | sed "s#$BL/##g"
  git -C "$B" read-tree HEAD
  for q in "$@"; do
    if git -C "$B" apply --cached "$q" 2>/dev/null; then
      echo "  ok   ${q#$BL/} ($(shasum -a 256 "$q" | cut -c1-8))"
    else
      echo "  MISS ${q#$BL/} ($(shasum -a 256 "$q" | cut -c1-8)): $(git -C "$B" apply --cached --check "$q" 2>&1 | grep -o 'patch failed: [^ ]*' | tr '\n' ' ')"
    fi
  done
}
PH=$BL/audit/phone-scroll/cure.patch
RL=$BL/design/repin-leave/cure-release-11.1.2.patch
DF=$BL/design/dock-frames/cure-11.1.2.patch
DFR=$BL/design/dock-frames/cure-release-11.1.2.patch
AM=$BL/design/atlas-minor/cure.patch
P=$BL/design/m1-ports
M13=$M/M-13.patch
M14=$M/M-14.patch
echo "git apply --cached on $(git -C "$B" log -1 --format=%s), $(date '+%F %T')"
chain "$M13" "$M14"
chain "$M14" "$M13"
for p in "$PH" "$RL" "$DF" "$DFR" "$AM"; do chain "$p" "$M13" "$M14"; chain "$M13" "$M14" "$p"; done
echo "-- the binding order (section 8, L3; section 6.2): phone, repin-leave, dock-frames on 11.1.2; the atlas minor, the M1 ports, the asks on 11.2.0"
chain "$PH" "$RL" "$DF" "$AM" "$M13" "$M14"
echo "-- the same with dock-frames' variant for the head of 20:59 (its ROOT, round 7: a landing after 20:59 takes it)"
chain "$DFR" "$PH" "$RL" "$AM" "$M13" "$M14"
chain "$PH" "$DFR" "$M13" "$M14"
echo "-- the M1 ports' dock rows, which 6.2 lands before the asks"
for f in "$P/M-10.patch" "$P/M-9.patch"; do chain "$f" "$M13" "$M14"; done
chain "$M13" "$P/M-10.over-M-13.patch"
chain "$P/M-9.patch" "$P/M-10.patch" "$M13" "$M14"
chain "$DF" "$P/M-9.over-dock-frames.patch" "$P/M-10.over-dock-frames.patch" "$M13" "$M14"
chain "$DF" "$M13" "$M14" "$P/M-10.over-M-13.patch"
chain "$DFR" "$M13" "$M14" "$P/M-10.over-M-13.patch"
chain "$DFR" "$P/M-9.over-dock-frames.patch" "$P/M-10.over-dock-frames.patch" "$M13" "$M14"
chain "$DFR" "$P/M-9.over-dock-frames.patch" "$M13" "$M14" "$P/M-10.over-M-13.patch"
for f in "$P"/M-8.patch "$P"/M-11.patch "$P"/M-12.patch "$P"/M-25.patch; do chain "$f" "$M13" "$M14"; done
