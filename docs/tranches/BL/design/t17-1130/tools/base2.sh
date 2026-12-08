#!/usr/bin/env bash
# base2.sh: round 2's base and stack in trees/r1, each a commit made from a git archive (docs/ left out):
#   base2 = v11.2.0 (the tag; release/11.2.0's head)
#   stack = release/11.2.1 as it stands (11.3.0 builds on 11.2.1)
# Round 1's row branches are kept as r1/<row>. Files the archive does not hold are removed.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui
T=$R/docs/tranches/BL/design/t17-1130/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
G="git -C $T -c user.name=lane -c user.email=lane@local"
git -C "$T" diff --quiet && git -C "$T" diff --cached --quiet || { echo "tree dirty"; exit 1; }
list=/private/tmp/claude-504/s/988127592248/scratchpad/t17-archive-list.txt
snap() { # ref, message
  local ref=$1 msg=$2
  git -C "$R" archive --format=tar "$ref^{commit}" -- . ':(exclude)docs' | tar -x -C "$T"
  git -C "$R" archive --format=tar "$ref^{commit}" -- . ':(exclude)docs' | tar -t | grep -v '/$' | sort > "$list"
  git -C "$T" ls-files | sort | comm -23 - "$list" | while read -r f; do git -C "$T" rm -q -- "$f"; done
  git -C "$T" add -A
  $G commit -qm "$msg"
  echo "ok $msg $(git -C "$T" rev-parse --short HEAD)"
}
for b in row-B16-textmark row-B19-depth row-B19-demo row-O388e row-O375-L1 row-GC15 cure; do
  git -C "$T" rev-parse -q --verify "r1/$b" >/dev/null || git -C "$T" branch -m "$b" "r1/$b"
done
git -C "$T" checkout -q -B base2 master
snap v11.2.0 "base: v11.2.0 $(git -C "$R" rev-parse --short "v11.2.0^{commit}") (docs/ left out)"
git -C "$T" tag -f base2 HEAD >/dev/null
snap release/11.2.1 "stack: release/11.2.1 $(git -C "$R" rev-parse --short "release/11.2.1^{commit}") (docs/ left out)"
git -C "$T" tag -f stack HEAD >/dev/null
echo "base2 $(git -C "$T" rev-parse --short base2)  stack $(git -C "$T" rev-parse --short stack)"
