#!/usr/bin/env bash
# rebase-r2.sh: round 2's base in trees/c1. `base2` is v11.2.0 (8c931641b, release/11.2.0's
# head when round 2 began) without docs/: rc.5's `base` plus the diff 24cb192d1..8c931641b
# outside docs/, written through a scratch index (no checkout). Rows 01 to 04 of round 1
# are then picked onto it on branch `r2` (tag `r1on2`: round 1's cure over v11.2.0).
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/trees/c1
G=/Users/mkbabb/Programming/glass-ui
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
IDX=$(mktemp /private/tmp/claude-504/s/988127592248/scratchpad/idx.XXXXXX); rm -f "$IDX"
export GIT_AUTHOR_NAME=lane GIT_AUTHOR_EMAIL=lane@local GIT_COMMITTER_NAME=lane GIT_COMMITTER_EMAIL=lane@local
GIT_INDEX_FILE="$IDX" git -C "$T" read-tree base
git -C "$G" diff --binary 24cb192d1 8c931641b -- . ':(exclude)docs' | GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached
TREE=$(GIT_INDEX_FILE="$IDX" git -C "$T" write-tree); rm -f "$IDX"
B2=$(git -C "$T" commit-tree "$TREE" -p base -m "base: release/11.2.0 at 8c931641b (v11.2.0), without docs/")
git -C "$T" tag -f base2 "$B2"
git -C "$T" checkout -q -B r2 base2
git -C "$T" cherry-pick 3a74ec8 ec0c018 fc5dab3 786912f >/dev/null
git -C "$T" tag -f r1on2
git -C "$T" log --oneline -6
