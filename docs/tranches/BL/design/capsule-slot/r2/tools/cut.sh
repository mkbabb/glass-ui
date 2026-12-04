#!/usr/bin/env bash
# cut.sh <tree-dir> <commit> <out.patch>: the tree's working tree against <commit> (src, tests and
# demo; the witness page, its build output and node_modules left out), through a scratch index
# in the session's scratchpad, so the tree's own index is never written.
set -euo pipefail
TREE="$(cd "$1" && pwd)"
test -d "$TREE/.git"
SCRATCH="${SCRATCH:-/private/tmp/claude-504/s/988127592248/scratchpad}"
IDX="$SCRATCH/cut.$$.index"
trap 'rm -f "$IDX"' EXIT
GIT_INDEX_FILE="$IDX" git -C "$TREE" read-tree "$2"
GIT_INDEX_FILE="$IDX" git -C "$TREE" add -A -- . ":(exclude)node_modules" ":(exclude)slim" ":(exclude)slim-dist"
GIT_INDEX_FILE="$IDX" git -C "$TREE" diff --cached "$2" > "$3"
shasum -a 256 "$3"
GIT_INDEX_FILE="$IDX" git -C "$TREE" diff --cached --shortstat "$2"
