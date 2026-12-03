#!/usr/bin/env bash
# apply-c3.sh: round 3's critic, the stacks the build round did not read. Each chain applies
# into a scratch index over trees/c3's `base` (release/11.2.0 at 2ffa97b9e); the worktree
# and HEAD are never touched.
set -euo pipefail
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
R=$BL/design/m1-ports
T=$R/trees/c3
[ -d "$T/.git" ] || { echo "no tree $T" >&2; exit 2; }
AM=$BL/design/atlas-minor/rows
P=$BL/design/ports-1112/patches
DR=$BL/design/dock-rail
H=$BL/design/dock-hover
A=$BL/design/m1-asks
ST=$BL/design/slider-tint/G-RC1-7.patch
IDX=$(mktemp "$R/harness/critic3/.idx.XXXXXX")
trap 'rm -f "$IDX"' EXIT
BASE=$(git -C "$T" rev-parse base)
chain() {
  local label="$1"; shift
  GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$BASE"
  local line="[$label]"
  for s in "$@"; do
    local f="$s"; [ -f "$f" ] || f="$R/$s.patch"
    if out=$(GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$f" 2>&1); then line+=" $(basename "$f" .patch)=ok"
    else line+=" $(basename "$f" .patch)=NO($(echo "$out" | grep -m1 'error:' | sed 's/error: //'))"; echo "$line"; return 0; fi
  done
  echo "$line"
}
SIX=(M-8 M-9.over-dock-frames M-10.over-dock-frames M-11 M-12 M-25)
RC3=("${SIX[@]}" "$A/M-13.over-M-10.patch" "$ST")
echo "-- atlas-minor's M-5 and M-4 before the six (section 2.3 lands the atlas minor first)"
chain "M-5, M-4 over phone, the six, M-11-dialog" "$AM/4-M-5.patch" "$AM/5-M-4.over-phone.patch" "${SIX[@]}" M-11-dialog
chain "M-5, M-4 over phone, M-11-dialog, then M-11" "$AM/4-M-5.patch" "$AM/5-M-4.over-phone.patch" M-11-dialog M-11
chain "M-5, M-4 over phone, then M-12" "$AM/4-M-5.patch" "$AM/5-M-4.over-phone.patch" M-12
echo "-- dock-rail before the six"
chain "dock-rail cure, then rc.3" "$DR/cure.patch" "${RC3[@]}"
for f in "$DR"/rows/*.patch; do chain "rc.3, then dock-rail $(basename "$f")" "${RC3[@]}" "$f"; done
echo "-- dock-hover's press-idle, then rc.3"
chain "press-idle, then rc.3" "$H/press-idle.patch" "${RC3[@]}"
echo "-- ports' patches over rc.3, and before it"
for f in "$P"/*.patch; do
  case "$(basename "$f")" in *over-repin-leave*) continue;; esac
  chain "rc.3, then $(basename "$f" .patch)" "${RC3[@]}" "$f"
done
for f in "$P"/*.patch; do
  case "$(basename "$f")" in *over-repin-leave*|*over-M-12*) continue;; esac
  if GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$BASE" && GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$f" 2>/dev/null; then
    chain "$(basename "$f" .patch), then the six" "$f" "${SIX[@]}"
  else echo "[$(basename "$f" .patch) alone on rc.2: does not apply]"; fi
done
