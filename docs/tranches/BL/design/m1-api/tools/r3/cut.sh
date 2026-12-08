#!/usr/bin/env bash
# cut.sh: round 3's cut. One patch per row (v1121..rows3 in trees/r1) into rows/, the combined cure.patch
# (git diff v1121 rows3), their sha256 in rows/SHA256SUMS, and apply checks against temporary indexes (the
# tree's working files are never touched) into readings/r3/cut.txt. v1121 is a git archive of v11.2.1, docs/
# left out; master's tree equals v11.2.1 outside docs/ (checked here).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/r1
R=/Users/mkbabb/Programming/glass-ui
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
rm -f "$D"/rows/*.patch
n=0
for c in $(git -C "$T" rev-list --reverse v1121..rows3); do
  n=$((n+1))
  key=$(git -C "$T" log -1 --format=%s "$c" | sed -E 's/^([A-Za-z0-9-]+( [0-9]+)?).*/\1/; s/ /-/; s/:$//')
  git -C "$T" format-patch -q --stdout -1 "$c" > "$D/rows/$(printf %02d $n)-$key.patch"
done
git -C "$T" diff --binary v1121 rows3 > "$D/cure.patch"
( cd "$D" && shasum -a 256 rows/*.patch cure.patch ) > "$D/rows/SHA256SUMS"
idx=/private/tmp/claude-504/s/988127592248/scratchpad/cut3-idx
check() { # label, base, patches...
  local label=$1 base=$2; shift 2
  GIT_INDEX_FILE=$idx git -C "$T" read-tree "$base"
  for p in "$@"; do
    GIT_INDEX_FILE=$idx git -C "$T" apply --cached "$p" 2>/dev/null || { echo "  $label: FAILS at $(basename "$p")"; return; }
  done
  echo "  $label: applies"
}
{
  echo "cut $(date '+%F %T'), rows3 $(git -C "$T" rev-parse --short rows3), v1121 $(git -C "$T" rev-parse --short v1121)"
  echo "v11.2.1 is $(git -C "$R" rev-parse --short 'v11.2.1^{commit}'); master $(git -C "$R" rev-parse --short master)"
  if git -C "$R" diff --quiet v11.2.1 master -- . ':(exclude)docs'; then echo "master equals v11.2.1 outside docs/"; else echo "master DIFFERS from v11.2.1 outside docs/"; fi
  if [ -z "$(git -C "$T" diff v1121 "$(git -C "$R" rev-parse 'v11.2.1^{tree}')" --stat 2>/dev/null)" ]; then :; fi
  echo "v1121 against v11.2.1's tree outside docs/: $(git -C "$R" archive v11.2.1 -- . ':(exclude)docs' | tar -t | grep -v '/$' | wc -l | tr -d ' ') archived files, $(git -C "$T" ls-tree -r --name-only v1121 | wc -l | tr -d ' ') in v1121"
  echo "the rows in order, over v11.2.1:"; check "rows over v11.2.1" v1121 "$D"/rows/*.patch
  echo "cure.patch over v11.2.1:"; check "cure over v11.2.1" v1121 "$D/cure.patch"
  echo "each row alone over v11.2.1:"
  for p in "$D"/rows/*.patch; do check "$(basename "$p" .patch)" v1121 "$p"; done
  echo "cure.patch: $(grep -c '^diff --git' "$D/cure.patch") files, $(git -C "$T" diff --shortstat v1121 rows3)"
} | tee "$D/readings/r3/cut.txt"
