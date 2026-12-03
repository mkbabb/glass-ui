#!/usr/bin/env bash
# apply4.sh <tree>: critic round 2 (resumed 2026-12-02, after the reboot). The chains
# apply3.sh lacks: rc.3's whole stack with the slider tint (G-RC1-7), and the hover
# lane's two patches after it. Each chain applies into a scratch index over the tree's
# `base` branch (release/11.2.0 at 2ffa97b9e); the worktree and HEAD are never touched.
set -euo pipefail
T="$1"
[ -d "$T/.git" ] || { echo "no tree $T" >&2; exit 2; }
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
M=$BL/design/m1-ports
A=$BL/design/m1-asks
H=$BL/design/dock-hover
ST=$BL/design/slider-tint/G-RC1-7.patch
DR=$BL/design/dock-rail/cure.patch
AM=$BL/design/atlas-minor/rows
IDX=$(mktemp "$M/harness/critic2/.idx.XXXXXX")
trap 'rm -f "$IDX"' EXIT
BASE=$(git -C "$T" rev-parse base)
echo "base $(git -C "$T" log -1 --format='%h %s' base)"
for f in "$ST" "$H/cure.patch" "$H/press-idle.patch" "$A/M-13.over-M-10.patch" "$DR"; do
  printf '  %s %s %s\n' "$(shasum -a 256 "$f" | cut -c1-8)" "$(stat -f '%Sm' -t '%m-%d %H:%M' "$f")" "${f#$BL/}"
done
chain() {
  local label="$1"; shift
  GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$BASE"
  local line="[$label]"
  for s in "$@"; do
    local f="$s"; [ -f "$f" ] || f="$M/$s.patch"
    if out=$(GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$f" 2>&1); then line+=" $(basename "$f" .patch)=ok"
    else line+=" $(basename "$f" .patch)=NO($(echo "$out" | grep -m1 'error:' | sed 's/error: //'))"; echo "$line"; return 0; fi
  done
  echo "$line"
}
SIX=(M-8 M-9.over-dock-frames M-10.over-dock-frames M-11 M-12 M-25)
chain "slider tint alone" "$ST"
chain "slider tint, then the six" "$ST" "${SIX[@]}"
chain "the six, then slider tint" "${SIX[@]}" "$ST"
chain "rc.3: six, M-13 over M-10, slider tint" "${SIX[@]}" "$A/M-13.over-M-10.patch" "$ST"
chain "rc.3, then press-idle" "${SIX[@]}" "$A/M-13.over-M-10.patch" "$ST" "$H/press-idle.patch"
chain "rc.3, then hover cure" "${SIX[@]}" "$A/M-13.over-M-10.patch" "$ST" "$H/cure.patch"
chain "rc.3 without M-13, then hover cure" "${SIX[@]}" "$ST" "$H/cure.patch"
chain "hover cure, press-idle, then the six" "$H/cure.patch" "$H/press-idle.patch" "${SIX[@]}"
chain "hover cure, press-idle, the six but M-10, slider tint" "$H/cure.patch" "$H/press-idle.patch" M-8 M-9.over-dock-frames M-11 M-12 M-25 "$ST"
chain "rc.3, dock-rail" "${SIX[@]}" "$A/M-13.over-M-10.patch" "$ST" "$DR"
chain "rc.3, M-5, M-4 over phone, M-11-dialog" "${SIX[@]}" "$A/M-13.over-M-10.patch" "$ST" "$AM/4-M-5.patch" "$AM/5-M-4.over-phone.patch" M-11-dialog
