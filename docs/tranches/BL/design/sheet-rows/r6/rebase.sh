#!/usr/bin/env bash
# rebase.sh <rev>: release/11.2.0 at <rev> (read again by rev-parse) brought into trees/sr6 as
# branch rel4, a child of rel (the git archive of the head, docs/ left out), so its changes
# read as rel..rel4. Then mb8 = rel4 with the MB-08 commits picked from st..mb7s (round 5's
# cut over the surfaces nine and this round's commit), and mb5h = rel4 with round 5's cut
# alone (the mbs commit). Reports how rel4 differs from st in the files MB-08 touches.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r6/lib.sh"
REV="$1"
[ "$(git -C "$REL" rev-parse release/11.2.0)" = "$REV" ] || { echo "refused: release/11.2.0 is not $REV" >&2; exit 9; }
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
date '+%F %T'
git -C "$REL" log --oneline 908a3d985.."$REV"
t "$T" checkout -q -B rel4 rel
# Remove the tracked files of rel from the work tree, then lay the new archive in.
t "$T" ls-tree -r --name-only rel -z | (cd "$T" && xargs -0 rm -f --)
git -C "$REL" archive "$REV" -- . ':(exclude)docs' | tar -x -C "$T"
t "$T" add -A
t "$T" commit -q -m "archive $REV"
echo "rel4 tree $(t "$T" rev-parse 'rel4^{tree}') (the archive's own: $(git -C "$REL" rev-parse "$REV^{tree}") includes docs/)"
echo "rel4 against st, the files MB-08 touches (no lines means the same):"
for f in $(t "$T" diff --name-only st mb7s); do
  n=$(t "$T" diff --numstat st rel4 -- "$f" | awk '{print $1"+/"$2"-"}')
  echo "  $f ${n:-same}"
done
echo "rel4 against st, every path under src/ and tests/ that differs:"
t "$T" diff --stat st rel4 -- src tests tests-visual | tail -25
pick() { # pick <branch> <commit...>
  local b="$1"; shift
  t "$T" checkout -q -B "$b" rel4
  local c
  for c in "$@"; do
    if t "$T" cherry-pick "$c" >/dev/null 2>&1; then echo "$b: picked $(t "$T" log --format='%h %s' -1 "$c")"
    else echo "$b: CONFLICT picking $c"; t "$T" status --short | head -10; t "$T" cherry-pick --abort; return 1; fi
  done
  echo "$b tree $(t "$T" rev-parse "$b^{tree}")"
}
pick mb5h mbs
pick mb8 mbs $(t "$T" rev-list --reverse mbs..mb7s)
t "$T" checkout -q mb8
t "$T" branch -v | cat
