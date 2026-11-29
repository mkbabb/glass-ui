#!/usr/bin/env bash
# stack.sh <cure.patch>: applies the cure to a fresh copy of the v11.1.1 archive (trees/c4-base)
# alone, and before and after each lane's patch, with `git apply --check` and `patch -p1`
# (reporting fuzz or offset). The scratch tree (trees/c4-x) is removed after each pass.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
BL="$(cd "$REC/../.." && pwd)"
CURE="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
BASE="$REC/trees/c4-base"
X="$REC/trees/c4-x"
declare -a LANES=(
  "colour-mix:$BL/design/colormix-crash/cure.patch"
  "phone-scroll:$BL/audit/phone-scroll/cure.patch"
  "scrim:$BL/audit/phone-scroll/scrim.patch"
  "overflow:$BL/design/overflow/cure.patch"
)
fresh() { rm -rf "$X"; mkdir -p "$X"; (cd "$BASE" && tar -cf - --exclude node_modules --exclude slim --exclude slim-dist src tests tests-visual scripts) | tar -xf - -C "$X"; }
step() { # <label> <patch>
  local out
  if (cd "$X" && git apply --check "$2" 2>/dev/null); then
    out=$(cd "$X" && patch -p1 --no-backup-if-mismatch < "$2" 2>&1)
    if echo "$out" | grep -qiE 'fuzz|offset|fail|reject'; then echo "  $1: applies with: $(echo "$out" | grep -iE 'fuzz|offset|fail|reject' | head -3 | tr '\n' ';')"; else echo "  $1: clean"; fi
  else
    echo "  $1: git apply --check FAILS: $(cd "$X" && git apply --check "$2" 2>&1 | head -2 | tr '\n' ';')"
    return 1
  fi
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
