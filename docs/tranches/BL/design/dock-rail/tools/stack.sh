#!/usr/bin/env bash
# stack.sh: proves this lane's patches over each stack: the release archive (trees/base) with
# dock-frames' patch, then with repin-leave's and the phone lane's on top, and names the files
# and hunks this lane shares with each. Scratch trees under trees/stack-*, removed at the end.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
LANE="$(cd "$HERE/.." && pwd)"
BL="$(cd "$LANE/../.." && pwd)"
BASE="$LANE/trees/base"
DF="$BL/design/dock-frames/cure-release-11.1.2.patch"
DF_PLAIN="$BL/design/dock-frames/cure-11.1.2.patch"
RL="$BL/design/repin-leave/cure-release-11.1.2.patch"
PH="$BL/audit/phone-scroll/cure.patch"
MINE=("$LANE/cure.patch" "$LANE"/rows/*.patch)
shasum -a 256 "$DF" "$DF_PLAIN" "$RL" "$PH" "${MINE[@]}"
fresh() { # fresh <name> <patch...>: the base archive with the patches applied, in order
  local d="$LANE/trees/stack-$1"; shift
  # Its own git root: run inside the main checkout, git apply skips every path outside the
  # current directory as if it were not there, and every check passes with nothing applied.
  rm -rf "$d" && mkdir -p "$d" && git -C "$BASE" archive HEAD | tar -x -C "$d" && git -C "$d" init -q || return 1
  for p in "$@"; do
    if ! (cd "$d" && git apply "$p" 2>/dev/null); then echo "  $(basename "$p"): does not apply here"; return 1; fi
    echo "  under: ${p#"$BL"/}"
  done
}
check() { # check <name>
  local d="$LANE/trees/stack-$1"
  for p in "${MINE[@]}"; do
    if (cd "$d" && git apply --check "$p" 2>/tmp/.x-$$); then echo "  $(basename "$p"): applies"; else echo "  $(basename "$p"): FAILS: $(head -3 /tmp/.x-$$ | tr '\n' ' ')"; fi
  done
  rm -f /tmp/.x-$$
}
echo "== base + dock-frames' release patch"; fresh df "$DF" && check df
echo "== base + dock-frames' plain patch"; fresh dfp "$DF_PLAIN" && check dfp
echo "== base + dock-frames + repin-leave"; fresh dfrl "$DF" "$RL" && check dfrl
echo "== base + repin-leave"; fresh rl "$RL" && check rl
echo "== base + dock-frames + phone"; fresh dfph "$DF" "$PH" && check dfph
echo "== base + phone"; fresh ph "$PH" && check ph
python3 "$HERE/shared.py" "$LANE/cure.patch" "$DF" "$RL" "$PH"
rm -rf "$LANE"/trees/stack-*
