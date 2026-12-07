#!/usr/bin/env bash
# merge3.sh <out-dir> <label> <other.patch>...: for each file this cure and the other
# patches both change, a three-way merge (git merge-file) of the base's version, this
# cure's and the others' (applied in order from the base), written to <out-dir>/<label>/;
# prints each file's conflict count (0: the two merge without a hand).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission; T=$L/trees/c1
OUT="$1/$2"; shift 2
IDX=/private/tmp/claude-504/s/988127592248/scratchpad/merge3-idx
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
GIT_INDEX_FILE=$IDX git -C "$T" read-tree base
for p in "$@"; do GIT_INDEX_FILE=$IDX git -C "$T" apply --cached "$p"; done
mkdir -p "$OUT"
for f in $(git -C "$T" diff --name-only base r1); do
  theirs=$(GIT_INDEX_FILE=$IDX git -C "$T" ls-files -s -- "$f" | awk '{print $2}')
  base=$(git -C "$T" rev-parse "base:$f" 2>/dev/null || true)
  [ -n "$theirs" ] && [ -n "$base" ] && [ "$theirs" != "$base" ] || continue
  d="$OUT/$(dirname "$f")"; mkdir -p "$d"
  git -C "$T" cat-file -p "r1:$f" > "$OUT/$f"
  git -C "$T" cat-file -p "$base" > "$OUT/$f.base"
  git -C "$T" cat-file -p "$theirs" > "$OUT/$f.theirs"
  n=0; git merge-file -L cure -L base -L others "$OUT/$f" "$OUT/$f.base" "$OUT/$f.theirs" || n=$?
  rm -f "$OUT/$f.base" "$OUT/$f.theirs"
  echo "$n conflicts  $f"
done
rm -f "$IDX"
