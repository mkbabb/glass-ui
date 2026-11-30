#!/usr/bin/env bash
# r2-stack-check.sh: git apply --cached checks of the two rows against the base tree's index,
# alone and in each order with the lanes they stack with. Touches no work tree.
set -euo pipefail
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
M=$BL/design/m1-asks
B=$M/trees/r2-base
test -d "$B/.git"
export GIT_INDEX_FILE=$M/trees/.idx-check
trap 'rm -f "$GIT_INDEX_FILE"' EXIT
chk() { local q; git -C "$B" read-tree HEAD; for q in "$@"; do if git -C "$B" apply --cached "$q" 2>/dev/null; then echo "  ok   ${q#$BL/} ($(shasum -a 256 "$q" | cut -c1-8))"; else echo "  MISS ${q#$BL/}: $(git -C "$B" apply --cached --check "$q" 2>&1 | grep -o 'patch failed: [^ ]*' | tr '\n' ' ')"; fi; done; }
DF=$BL/design/dock-frames/cure-11.1.2.patch; PH=$BL/audit/phone-scroll/cure.patch; RL=$BL/design/repin-leave/cure-release-11.1.2.patch; AM=$BL/design/atlas-minor/cure.patch; M13=$M/M-13.patch; M14=$M/M-14.patch
echo "git apply --cached on 980ecba68, $(date '+%F %T')"
echo "rows alone, together, either order"; chk "$M13"; chk "$M14"; chk "$M13" "$M14"; chk "$M14" "$M13"
echo "dock-frames then rows"; chk "$DF" "$M13" "$M14"
echo "rows then dock-frames"; chk "$M13" "$M14" "$DF"
for p in "$PH" "$RL" "$AM"; do echo "${p#$BL/} then rows"; chk "$p" "$M13" "$M14"; echo "rows then ${p#$BL/}"; chk "$M13" "$M14" "$p"; done
echo "landing order: dock-frames, phone, repin-leave, atlas-minor, rows"; chk "$DF" "$PH" "$RL" "$AM" "$M13" "$M14"
