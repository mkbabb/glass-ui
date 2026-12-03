#!/usr/bin/env bash
# setup.sh <name> <rev> [merge <rev>]: one scratch tree for the build seat's round 5, under trees/.
#   A `git clone --shared --no-checkout` of the main checkout at trees/<name>, `docs/` left out of its sparse checkout,
#   a branch `r5` at <rev> checked out in the clone, `node_modules` a link to the main checkout's (never installed
#   into). With `merge <rev2>`: `git merge --no-commit --no-ff <rev2>` in the clone, then merge/resolve.sh on it.
# Every git command runs as `git -C <the clone's absolute path>`, after checking that the path is the clone's own top.
# The main checkout is only read (the clone's source). Nothing is committed.
set -euo pipefail
MAIN=/Users/mkbabb/Programming/glass-ui
H=$MAIN/docs/tranches/BL/design/dock-hover
NAME="${1:?usage: setup.sh <name> <rev> [merge <rev>]}"
REV="${2:?usage: setup.sh <name> <rev> [merge <rev>]}"
D="$H/trees/$NAME"
case "$NAME" in */* | "" | .*) echo "bad name: $NAME" >&2; exit 2 ;; esac
[ ! -e "$D" ] || { echo "exists, not replaced: $D" >&2; exit 2; }
git clone -q --shared --no-checkout "$MAIN" "$D"
[ -d "$D/.git" ] || { echo "no clone at $D" >&2; exit 2; }
[ "$(git -C "$D" rev-parse --show-toplevel)" = "$D" ] || { echo "not the clone's top: $D" >&2; exit 2; }
git -C "$D" sparse-checkout set --no-cone '/*' '!/docs/'
git -C "$D" checkout -q -b r5 "$REV"
ln -s "$MAIN/node_modules" "$D/node_modules"
echo "$NAME: $(git -C "$D" log --oneline -1)"
if [ "${3:-}" = merge ]; then
    THEIRS="${4:?merge needs a rev}"
    rc=0
    git -C "$D" merge --no-commit --no-ff "$THEIRS" || rc=$?
    echo "merge exit $rc; unmerged: $(git -C "$D" diff --name-only --diff-filter=U | tr '\n' ' ')"
    "$H/merge/resolve.sh" "$D"
fi
