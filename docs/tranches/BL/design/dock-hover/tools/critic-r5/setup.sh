#!/usr/bin/env bash
# setup.sh: the round-5 critic's three scratch trees under trees/, each a `git clone --shared --no-checkout` of the
# main checkout with docs/ out of its sparse checkout and node_modules a link to the main checkout's (never installed
# into). Every git command runs as `git -C <the clone's absolute path>` after checking that path is the clone's own top.
#   critic-r5       a branch at release/11.2.0's head, `git merge --no-commit --no-ff release/11.1.2`, then
#                   merge/resolve.sh (the replay; the tree resolve.sh prints is checked against MERGE.md's)
#   critic-r5-rc3   release/11.2.0's head
#   critic-r5-1114  release/11.1.2's head
# The main checkout is only read. Nothing is committed. Writes readings/critic-r5/setup.log.
set -euo pipefail
MAIN=/Users/mkbabb/Programming/glass-ui
H=$MAIN/docs/tranches/BL/design/dock-hover
LOG=$H/readings/critic-r5/setup.log
OURS=$(git -C "$MAIN" rev-parse release/11.2.0)
THEIRS=$(git -C "$MAIN" rev-parse release/11.1.2)

clone() {
    local name=$1 rev=$2 d=$H/trees/$1
    [ ! -e "$d" ] || { echo "exists, not replaced: $d"; exit 2; }
    git clone -q --shared --no-checkout "$MAIN" "$d"
    [ -d "$d/.git" ] || { echo "no clone at $d"; exit 2; }
    [ "$(git -C "$d" rev-parse --show-toplevel)" = "$d" ] || { echo "not the clone's top: $d"; exit 2; }
    git -C "$d" sparse-checkout set --no-cone '/*' '!/docs/'
    git -C "$d" checkout -q -b critic-r5 "$rev"
    ln -s "$MAIN/node_modules" "$d/node_modules"
    echo "$name: $(git -C "$d" log --oneline -1 | cut -c1-90)"
}

{
    echo "# $(date '+%Y-%m-%d %H:%M:%S') setup.sh"
    echo "release/11.2.0 $OURS"
    echo "release/11.1.2 $THEIRS"
    clone critic-r5 "$OURS"
    D=$H/trees/critic-r5
    rc=0
    git -C "$D" merge --no-commit --no-ff "$THEIRS" > /dev/null 2>&1 || rc=$?
    echo "merge $THEIRS: exit $rc; unmerged: $(git -C "$D" diff --name-only --diff-filter=U | tr '\n' ' ')"
    "$H/merge/resolve.sh" "$D"
    echo "index tree: $(git -C "$D" write-tree)"
    clone critic-r5-rc3 "$OURS"
    clone critic-r5-1114 "$THEIRS"
} > "$LOG" 2>&1
cat "$LOG"
