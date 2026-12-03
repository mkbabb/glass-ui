#!/usr/bin/env bash
# cuts.sh <tree> <onto-branch> <new-branch> <commit>...: in a lane tree, makes
# <new-branch> at <onto-branch> in a worktree beside the tree (trees/<new-branch>) and
# cherry-picks each commit onto it in order, stopping at the first that does not apply.
set -euo pipefail
tree=$1 onto=$2 nb=$3; shift 3
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ]
wt="$(dirname "$tree")/$nb"
[ -e "$wt" ] || git -C "$tree" worktree add -q -b "$nb" "$wt" "$onto"
for c in "$@"; do
    if git -C "$wt" cherry-pick "$c" > /dev/null 2>&1; then
        echo "applied $(git -C "$tree" log --format=%s -1 "$c" | cut -c1-60)"
    else
        echo "STOPPED at $(git -C "$tree" log --format=%s -1 "$c" | cut -c1-60)"
        git -C "$wt" status --short | grep -v "^M " | head -20
        exit 3
    fi
done
