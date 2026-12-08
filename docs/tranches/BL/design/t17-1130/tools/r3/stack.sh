#!/usr/bin/env bash
# stack.sh: round 3's stack in trees/r1. Tag `stack1122` is a commit made from a git archive
# of release/11.2.2 as it stands (docs/ left out), over the v11.2.1 stack. Round 2's row
# heads are kept as r2/<row> and r2/cure. Files the archive does not hold are removed.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui
T=$R/docs/tranches/BL/design/t17-1130/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
REF=${1:-release/11.2.2}
G=(git -C "$T" -c user.name=lane -c user.email=lane@local)
git -C "$T" diff --quiet && git -C "$T" diff --cached --quiet || { echo "tree dirty"; exit 1; }
list=$R/docs/tranches/BL/design/t17-1130/tools/r3/archive-list.txt
for b in row-B16-textmark row-B19-depth row-B19-demo row-O388e row-O375-L1 row-O375-L3 row-GC15 cure; do
  git -C "$T" rev-parse -q --verify "r2/$b" >/dev/null || git -C "$T" branch -m "$b" "r2/$b"
done
git -C "$T" checkout -q -f -B s1122 stack
git -C "$R" archive --format=tar "$REF^{commit}" -- . ':(exclude)docs' | tar -x -C "$T"
git -C "$R" archive --format=tar "$REF^{commit}" -- . ':(exclude)docs' | tar -t | grep -v '/$' | sort > "$list"
git -C "$T" ls-files | sort | comm -23 - "$list" | while read -r f; do git -C "$T" rm -q -- "$f"; done
git -C "$T" add -A
"${G[@]}" commit -qm "stack: $REF $(git -C "$R" rev-parse --short "$REF^{commit}") (docs/ left out)"
git -C "$T" tag -f stack1122 HEAD >/dev/null
rm -f "$list"
# The archive's tree equals the release's outside docs/, path by path.
a=$(git -C "$R" ls-tree -r "$REF^{commit}" -- . | grep -v -E $'\t"?docs/' | sha256sum | cut -c1-16)
b=$(git -C "$T" ls-tree -r refs/tags/stack1122 | sha256sum | cut -c1-16)
echo "stack1122 $(git -C "$T" rev-parse --short stack1122) release-tree $a tree $b"
