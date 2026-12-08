#!/usr/bin/env bash
# base2.sh: round 2's base and stack in trees/r1, each a commit made from a git archive (docs/ left out):
#   base2  = v11.2.0 (the tag; master's src equals it)
#   stack  = release/11.2.1 as it stands (the 11.2.1 lanes' landed rows), retagged from round 1's stack-r1
# Files the archive does not hold are removed with git rm, so each commit is the archive exactly.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui
T=$R/docs/tranches/BL/design/m1-api/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
G="git -C $T -c user.name=lane -c user.email=lane@local"
git -C "$T" diff --quiet && git -C "$T" diff --cached --quiet || { echo "tree dirty"; exit 1; }
snap() { # ref, message
  local ref=$1 msg=$2 list
  list=/private/tmp/claude-504/s/988127592248/scratchpad/archive-list.txt
  git -C "$R" archive --format=tar "$ref^{commit}" -- . ':(exclude)docs' | tar -x -C "$T"
  git -C "$R" archive --format=tar "$ref^{commit}" -- . ':(exclude)docs' | tar -t | grep -v '/$' | sort > "$list"
  git -C "$T" ls-files | sort | comm -23 - "$list" | while read -r f; do git -C "$T" rm -q -- "$f"; done
  git -C "$T" add -A
  # an untracked file the archive does not hold (a build, the witness pages) stays; list it
  comm -23 <(git -C "$T" ls-files --others --exclude-standard | sort) "$list" | sed 's/^/  untracked, not in the archive: /'
  $G commit -qm "$msg"
  echo "ok $msg $(git -C "$T" rev-parse --short HEAD)"
}
git -C "$T" tag -f stack-r1 stack >/dev/null
git -C "$T" checkout -q -B base2 master
snap v11.2.0 "base: v11.2.0 $(git -C "$R" rev-parse --short "v11.2.0^{commit}") (docs/ left out)"
git -C "$T" tag -f base2 HEAD >/dev/null
snap release/11.2.1 "stack: release/11.2.1 $(git -C "$R" rev-parse --short "release/11.2.1^{commit}") (the 11.2.1 lanes' landed rows; docs/ left out)"
git -C "$T" tag -f stack HEAD >/dev/null
git -C "$T" branch -f stack2 HEAD
echo "base2 $(git -C "$T" rev-parse --short base2)  stack $(git -C "$T" rev-parse --short stack)"
