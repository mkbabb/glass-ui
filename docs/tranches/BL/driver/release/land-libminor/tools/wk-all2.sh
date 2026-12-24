#!/bin/bash
# wk-all2.sh <label> <chunk[,chunk]>...: each chunk under its own hold of the WebKit lock, so another session can take a turn between two.
L=$(cd "$(dirname "$0")/.." && pwd); n=$1; shift; mkdir -p "$L/readings/webkit"
for c in "$@"; do while [ -e "$HOME/.claude/guard/DISK-LOW" ]; do sleep 10; done; while [ -e "$L/trees/.building" ]; do sleep 3; done; ~/.claude/guard/guarded --exclusive webkit --timeout 12 -- bash "$L/tools/wk2.sh" "$c" "$n" 2>&1 | grep -v WARNING; done >> "$L/readings/webkit/$n.txt"
