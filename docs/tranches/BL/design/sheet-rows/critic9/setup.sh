#!/usr/bin/env bash
# setup.sh: trees/critic9, a git archive of release/11.2.0 as it stands (the top-level docs/ left
# out by a pathspec), its own git root, node_modules a link to the main checkout's. Branches:
# rel (the head), mb6 (round 6's cut, r6/rows/b172fbfed/mb-08.patch), mb9 (cure.patch).
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic9/lib.sh"
[ ! -e "$T" ] || { echo "refused: $T exists" >&2; exit 9; }
date '+%F %T %Z'
REV=$(git -C "$REL" rev-parse release/11.2.0)
echo "release/11.2.0 = $REV (origin ref $(git -C "$REL" rev-parse origin/release/11.2.0); ls-remote $(git -C "$REL" ls-remote origin refs/heads/release/11.2.0 | cut -c1-40))"
git -C "$REL" log --oneline -4 release/11.2.0
for f in "$SR/cure.patch" "$SR/rows/mb-08.patch" "$SR/r6/rows/b172fbfed/mb-08.patch"; do echo "$(shasum -a 256 "$f" | cut -c1-64) $(wc -c < "$f" | tr -d ' ') ${f#$SR/}"; done
mkdir -p "$T"
git -C "$REL" archive "$REV" -- . ':(exclude)docs' | tar -x -C "$T"
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
git -C "$T" init -q
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: not own root" >&2; exit 9; }
printf 'node_modules\ndist\ndist-demo\n.vite*\n.rel-vite.config.ts\ntests-visual/.rel-exits.config.ts\ntest-results\nplaywright-report\n' > "$T/.git/info/exclude"
t "$T" add -A; t "$T" commit -q -m "archive $REV"; t "$T" branch -f rel
echo "rel tree $(t "$T" rev-parse 'rel^{tree}')"
mk() { local b="$1" from="$2"; shift 2
  t "$T" checkout -q -b "$b" "$from"
  for p in "$@"; do
    if t "$T" apply "$p"; then echo "  $b: ${p#$SR/} applies"; else echo "  $b: ${p#$SR/} FAILS"; t "$T" checkout -q -f rel; return 1; fi
  done
  t "$T" add -A; t "$T" commit -q -m "$b"; echo "$b tree $(t "$T" rev-parse "$b^{tree}")"; }
mk mb6 rel "$SR/r6/rows/b172fbfed/mb-08.patch"
mk mb9 rel "$SR/cure.patch"
echo "mb6..mb9:"; t "$T" diff --stat mb6 mb9 | cat
t "$T" diff mb6 mb9 | diff - "$SR/r9/round9.diff" >/dev/null && echo "mb6..mb9 = r9/round9.diff" || echo "mb6..mb9 DIFFERS from r9/round9.diff"
t "$T" branch -v | cat
