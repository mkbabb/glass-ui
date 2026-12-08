#!/usr/bin/env bash
# apply-row.sh <patch> <message> [more git-apply args]: one lane row onto release/11.3.0's worktree,
# three-way, with CHANGELOG.md and the boot-graph gate left out (the version commit and the
# ceiling's own commit take them), committed with <message>. Stops on a conflict.
set -euo pipefail
W=/Users/mkbabb/Programming/.glass-release-1130
test -d "$W/.git" || test -f "$W/.git"
test "$(git -C "$W" symbolic-ref --short HEAD)" = release/11.3.0
P="$1"; M="$2"; shift 2
git -C "$W" diff --quiet
git -C "$W" diff --cached --quiet
git -C "$W" apply --3way --exclude=CHANGELOG.md --exclude=tests/gates/boot-graph.test.ts "$@" "$P"
git -C "$W" diff --quiet || { echo "unstaged changes after apply"; exit 1; }
git -C "$W" commit -q -m "$M"
echo "$(git -C "$W" log --oneline -1) <- $(basename "$P")"
