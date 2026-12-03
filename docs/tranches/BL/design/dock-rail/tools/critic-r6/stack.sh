#!/usr/bin/env bash
# stack.sh: the round-6 critic's stack checks over trees/cr6-base (88bb811f3), each a
# `git apply --cached` into a scratch index (GIT_INDEX_FILE), so no tree is written.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
T=$L/trees/cr6-base
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
IDX=$(mktemp -d "${TMPDIR:-/tmp}/cr6idx.XXXX")
trap 'rm -rf "$IDX"' EXIT
fresh() { rm -f "$IDX/i"; GIT_INDEX_FILE="$IDX/i" git -C "$T" read-tree HEAD; }
ap() { GIT_INDEX_FILE="$IDX/i" git -C "$T" apply --cached "$@" 2>&1 | head -2; return ${PIPESTATUS[0]}; }
chk() { local name="$1"; shift; fresh; local ok=1; for p in "$@"; do if ! out=$(ap "$p"); then ok=0; echo "$name: FAIL at $(basename $(dirname $p))/$(basename $p): $out"; break; fi; done; [ $ok = 1 ] && echo "$name: applies -> tree $(GIT_INDEX_FILE="$IDX/i" git -C "$T" write-tree | cut -c1-8)"; }
rev() { fresh; if GIT_INDEX_FILE="$IDX/i" git -C "$T" apply --cached -R --check "$2" 2>/dev/null; then echo "$1: reverse-applies (in the base)"; elif GIT_INDEX_FILE="$IDX/i" git -C "$T" apply --cached --check "$2" 2>/dev/null; then echo "$1: applies forward (not in the base)"; else echo "$1: applies neither way"; fi; }
echo "base: $(git -C "$T" log -1 --format='%h %s')"
for p in $L/rows/GM-5.patch $L/rows/GM-12.patch $L/rows/GM-4b.patch $L/rows/GM-8.patch $L/cure.patch; do echo "$(basename $p) $(shasum -a 256 $p | cut -c1-8)"; done
PR=$D/phone-register/cure.patch
for p in $L/rows/GM-5.patch $L/rows/GM-12.patch $L/rows/GM-4b.patch $L/rows/GM-8.patch $L/cure.patch; do
  n=$(basename $p); chk "$n alone" $p; chk "$n over phone-register" $PR $p; chk "phone-register over $n" $p $PR
done
chk "rows in turn" $L/rows/GM-5.patch $L/rows/GM-12.patch $L/rows/GM-4b.patch $L/rows/GM-8.patch
chk "rows in reverse order" $L/rows/GM-8.patch $L/rows/GM-4b.patch $L/rows/GM-12.patch $L/rows/GM-5.patch
chk "cure.patch" $L/cure.patch
chk "phone-register, then the rows" $PR $L/rows/GM-5.patch $L/rows/GM-12.patch $L/rows/GM-4b.patch $L/rows/GM-8.patch
for x in "repin-leave landing.patch:$D/repin-leave/landing.patch" "repin-leave cure.patch:$D/repin-leave/cure.patch" "dock-frames cure-11.1.2.patch:$D/dock-frames/cure-11.1.2.patch" "dock-frames cure-release-11.1.2.patch:$D/dock-frames/cure-release-11.1.2.patch" "phone-register cure.patch:$PR" "dock-hover cure.patch:$D/dock-hover/cure.patch" "dock-hover press-idle.patch:$D/dock-hover/press-idle.patch"; do rev "${x%%:*}" "${x#*:}"; done
for x in $D/surfaces-1112/r85.patch $D/surfaces-1112/r203.patch $D/surfaces-1112/r68.patch; do chk "cure.patch then $(basename $x)" $L/cure.patch $x; chk "$(basename $x) then cure.patch" $x $L/cure.patch; done
