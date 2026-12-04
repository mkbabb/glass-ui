#!/usr/bin/env bash
# stack.sh <tree> <head> <head+GM-12> <M-26.patch>: how M-26 stacks, read with `git apply --cached`
# in scratch indexes over the tree's own commits (its index and working tree are never written).
# Then every other lane's patch under design/ that shares a file with M-26: forward on the head
# with GM-12, forward and in reverse with M-26 on it too.
set -uo pipefail
TREE="$(cd "$1" && pwd)"; HEAD_C="$2"; GM_C="$3"; M="$(cd "$(dirname "$4")" && pwd)/$(basename "$4")"
test -d "$TREE/.git" || exit 1
DESIGN=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
SCRATCH="${SCRATCH:-/private/tmp/claude-504/s/988127592248/scratchpad}"
IDX="$SCRATCH/stack.$$.index"
trap 'rm -f "$IDX"' EXIT
at() { rm -f "$IDX"; GIT_INDEX_FILE="$IDX" git -C "$TREE" read-tree "$1"; }
check() { GIT_INDEX_FILE="$IDX" git -C "$TREE" apply --cached --check "$@" >/dev/null 2>&1 && echo yes || echo no; }
put() { GIT_INDEX_FILE="$IDX" git -C "$TREE" apply --cached "$@"; }
at "$GM_C"; echo "M-26 forward on head+GM-12: $(check "$M")"
at "$HEAD_C"; echo "M-26 forward on the bare head: $(check "$M")"
at "$GM_C"; put "$M"; echo "with M-26 on: M-26 reverses: $(check -R "$M")"
files="$(grep '^diff --git' "$M" | sed 's|.* b/||' | sort -u)"
echo
echo "other lanes' patches sharing a file with M-26 (forward on H+G | forward on H+G+M | reverse on H+G+M):"
for p in $(ls "$DESIGN"/*/*.patch "$DESIGN"/*/rows/*.patch 2>/dev/null | grep -v '/capsule-slot/'); do
  pf="$(grep '^diff --git' "$p" | sed 's|.* b/||' | sort -u)"
  shared="$(comm -12 <(echo "$files") <(echo "$pf") | tr '\n' ' ')"
  [ -z "$shared" ] && continue
  at "$GM_C"; f1="$(check "$p")"
  at "$GM_C"; put "$M"; f2="$(check "$p")"; r2="$(check -R "$p")"
  echo "${p#"$DESIGN"/} $(shasum -a 256 "$p" | cut -c1-8) | $f1 | $f2 | $r2 | $shared"
done
echo
echo "patches that apply forward on H+G and share no file with M-26, against H+G+M:"
for p in $(ls "$DESIGN"/*/*.patch "$DESIGN"/*/rows/*.patch 2>/dev/null | grep -v '/capsule-slot/'); do
  pf="$(grep '^diff --git' "$p" | sed 's|.* b/||' | sort -u)"
  shared="$(comm -12 <(echo "$files") <(echo "$pf") | tr '\n' ' ')"
  [ -n "$shared" ] && continue
  at "$GM_C"; f1="$(check "$p")"
  [ "$f1" = yes ] || continue
  at "$GM_C"; put "$M"; f2="$(check "$p")"
  echo "${p#"$DESIGN"/} $(shasum -a 256 "$p" | cut -c1-8) | $f1 | $f2"
done
