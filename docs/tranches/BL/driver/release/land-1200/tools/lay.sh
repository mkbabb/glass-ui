#!/bin/bash
# lay.sh <base> <lane tip>: the lane's own change laid three ways on the tree's head, conflicts left in the files with their base between.
source "$(dirname "$0")/env.sh"
[ -z "$(g status --porcelain)" ] || { echo "the tree has changes"; exit 1; }
mkdir -p "$L/trees/x"; g merge-tree --write-tree --merge-base="$1" HEAD "$2" > "$L/trees/x/mt" || true
g read-tree -u --reset "$(head -1 "$L/trees/x/mt")"; g reset -q; grep CONFLICT "$L/trees/x/mt" || echo "no conflict"
