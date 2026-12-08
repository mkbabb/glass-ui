#!/usr/bin/env bash
# base3.sh: round 3's base in trees/r1, a commit made from a git archive of v11.2.1 (docs/ left out) on top of
# round 2's stack (release/11.2.1 at 63f2dc716), tagged v1121; then round 2's rows (rows2) rebased onto it as rows3.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui
T=$R/docs/tranches/BL/design/m1-api/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
G="git -C $T -c user.name=lane -c user.email=lane@local"
git -C "$T" diff --quiet && git -C "$T" diff --cached --quiet || { echo "tree dirty"; exit 1; }
list=/private/tmp/claude-504/s/988127592248/scratchpad/archive-list3.txt
git -C "$T" checkout -q -B base3 stack
git -C "$R" archive --format=tar "v11.2.1^{commit}" -- . ':(exclude)docs' | tar -x -C "$T"
git -C "$R" archive --format=tar "v11.2.1^{commit}" -- . ':(exclude)docs' | tar -t | grep -v '/$' | sort > "$list"
git -C "$T" ls-files | sort | comm -23 - "$list" | while read -r f; do git -C "$T" rm -q -- "$f"; done
git -C "$T" add -A
$G commit -qm "base: v11.2.1 $(git -C "$R" rev-parse --short "v11.2.1^{commit}") (docs/ left out)"
git -C "$T" tag -f v1121 HEAD >/dev/null
echo "v1121 $(git -C "$T" rev-parse --short v1121); files past the old stack: $(git -C "$T" diff --name-only stack v1121 | wc -l)"
git -C "$T" checkout -q -B rows3 rows2
$G rebase -q --onto v1121 stack rows3 && echo "rows3 rebased: $(git -C "$T" rev-parse --short rows3)" || { echo "rebase stopped"; git -C "$T" status --short | head; }
