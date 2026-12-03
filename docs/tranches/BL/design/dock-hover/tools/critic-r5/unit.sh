#!/usr/bin/env bash
# unit.sh <tree> <files to copy in, comma-separated, or -> <test paths...>: Vitest (--maxWorkers=2) from the tree's top.
# The copies go into the tree's dock tests and are removed when the run ends. Run under the guard (chain-unit.sh).
set -euo pipefail
tree=$1; copies=$2; shift 2
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "not a tree's top: $tree" >&2; exit 2; }
made=()
cleanup() { for f in "${made[@]+"${made[@]}"}"; do rm -f "$f"; done; }
trap cleanup EXIT
if [ "$copies" != - ]; then
    IFS=, read -r -a files <<< "$copies"
    for f in "${files[@]}"; do
        cp "$f" "$tree/tests/components/custom/dock/"
        made+=("$tree/tests/components/custom/dock/$(basename "$f")")
    done
fi
cd "$tree" && echo "tree: $tree ($(git -C "$tree" log --oneline -1 | cut -c1-60)); index $(git -C "$tree" write-tree); changed: $(git -C "$tree" status --short --untracked-files=no | wc -l | tr -d ' ') files"
npx vitest run --maxWorkers=2 "$@"
