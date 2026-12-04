#!/usr/bin/env bash
# setup.sh: trees/sr9, a git archive of release/11.2.0 as it stands (the top-level docs/ left
# out by a pathspec, so tests/docs/ stays), its own git root, node_modules a link to the main
# checkout's. Branches: rel (the head), mb (round 6's cure.patch, the cut the round-7 critic
# read). Round 6's cut is kept as r6/rows/b172fbfed/mb-08.patch before this round writes its own.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r9/lib.sh"
[ ! -e "$T" ] || { echo "refused: $T exists" >&2; exit 9; }
date '+%F %T %Z'
REV=$(git -C "$REL" rev-parse release/11.2.0)
echo "release/11.2.0 = $REV (origin ref $(git -C "$REL" rev-parse origin/release/11.2.0); ls-remote $(git -C "$REL" ls-remote origin refs/heads/release/11.2.0 | cut -c1-40))"
git -C "$REL" log --oneline -6 release/11.2.0
OLD="$SR/r6/rows/b172fbfed"; mkdir -p "$OLD"
[ -f "$OLD/mb-08.patch" ] || cp "$SR/cure.patch" "$OLD/mb-08.patch"
for f in "$SR/cure.patch" "$SR/rows/mb-08.patch" "$OLD/mb-08.patch"; do echo "$(shasum -a 256 "$f" | cut -c1-64) ${f#$SR/}"; done
mkdir -p "$T"
git -C "$REL" archive "$REV" -- . ':(exclude)docs' | tar -x -C "$T"
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
git -C "$T" init -q
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: not own root" >&2; exit 9; }
printf 'node_modules\ndist\ndist-demo\n.vite*\n.rel-vite.config.ts\ntests-visual/.rel-exits.config.ts\ntest-results\nplaywright-report\n' > "$T/.git/info/exclude"
t "$T" add -A; t "$T" commit -q -m "archive $REV"; t "$T" branch -f rel
echo "rel tree $(t "$T" rev-parse 'rel^{tree}')"
t "$T" checkout -q -b mb rel
t "$T" apply "$OLD/mb-08.patch" && echo "mb: r6/rows/b172fbfed/mb-08.patch applies"
t "$T" add -A; t "$T" commit -q -m "mb: round 6's cut"
echo "mb tree $(t "$T" rev-parse 'mb^{tree}')"
t "$T" branch -v | cat
