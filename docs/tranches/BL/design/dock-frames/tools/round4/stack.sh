#!/usr/bin/env bash
# stack.sh <cure.patch>: the stack check (the round-3 critic's tools/critique4/stack.sh) on this round's base (trees/r4-base),
# with git held to the tree: the trees sit inside glass-ui's work tree, where `git apply` reads a
# `diff --git` patch's paths from that repo's root and skips them all, so its check passes unread.
export GIT_CEILING_DIRECTORIES="$(cd "$(dirname "$0")/../.." && pwd)/trees"
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
BL="$(cd "$REC/../.." && pwd)"
CURE="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
BASE="$REC/trees/r4-base"
X="$REC/trees/r4-x"
declare -a LANES=(
  "colour-mix:$BL/design/colormix-crash/cure.patch"
  "phone-scroll:$BL/audit/phone-scroll/cure.patch"
  "scrim:$BL/audit/phone-scroll/scrim.patch"
  "overflow:$BL/design/overflow/cure.patch"
)
fresh() { rm -rf "$X"; mkdir -p "$X"; (cd "$BASE" && tar -cf - --exclude node_modules --exclude slim --exclude slim-dist src tests tests-visual scripts) | tar -xf - -C "$X"; }
step() { # <label> <patch>: git apply --check held to the tree, then patch -p1 --verbose (fuzz and offsets)
  local chk out
  chk=$(cd "$X" && git apply --check "$2" 2>&1 | head -2 | tr '\n' ';')
  out=$(cd "$X" && patch -p1 --verbose --no-backup-if-mismatch < "$2" 2>&1)
  local notes; notes=$(echo "$out" | grep -E 'fuzz|offset|FAILED|reject' | sed -E 's/^Hunk //' | head -6 | tr '\n' ';')
  local gitv="git apply --check clean"; [ -n "$chk" ] && gitv="git apply --check FAILS ($chk)"
  local pv="patch -p1 clean"; [ -n "$notes" ] && pv="patch -p1: $notes"
  echo "  $1: $gitv; $pv"
  echo "$out" | grep -q 'FAILED' && return 1 || return 0
}
echo "cure alone"; fresh; step cure "$CURE"
for lane in "${LANES[@]}"; do
  name="${lane%%:*}"; p="${lane#*:}"
  echo "cure then $name"; fresh; step cure "$CURE" && step "$name" "$p"
  echo "$name then cure"; fresh; step "$name" "$p" && step cure "$CURE"
done
echo "colour-mix, scrim, overflow, then cure"; fresh; step colour-mix "$BL/design/colormix-crash/cure.patch" && step scrim "$BL/audit/phone-scroll/scrim.patch" && step overflow "$BL/design/overflow/cure.patch" && step cure "$CURE"
echo "colour-mix, phone-scroll, scrim, then cure"; fresh; step colour-mix "$BL/design/colormix-crash/cure.patch" && step phone-scroll "$BL/audit/phone-scroll/cure.patch" && step scrim "$BL/audit/phone-scroll/scrim.patch" && step cure "$CURE"
echo "colour-mix, phone-scroll, overflow, then cure"; fresh; step colour-mix "$BL/design/colormix-crash/cure.patch" && step phone-scroll "$BL/audit/phone-scroll/cure.patch" && step overflow "$BL/design/overflow/cure.patch" && step cure "$CURE"
echo "phone-scroll then overflow (no cure)"; fresh; step phone-scroll "$BL/audit/phone-scroll/cure.patch" && step overflow "$BL/design/overflow/cure.patch"
echo "phone-scroll then scrim (no cure)"; fresh; step phone-scroll "$BL/audit/phone-scroll/cure.patch" && step scrim "$BL/audit/phone-scroll/scrim.patch"
rm -rf "$X"
