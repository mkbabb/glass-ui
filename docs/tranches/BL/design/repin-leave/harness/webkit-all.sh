#!/usr/bin/env bash
# webkit-all.sh — the WebKit witnesses, one short guarded run per tree and suite group, each
# holding the machine's one WebKit slot only for its own length. A refused or stopped run is
# logged and the queue goes on to the next.
cd "$(dirname "$0")"
G=~/.claude/guard/guarded
for tree in cure base; do
  for group in "tap" "press move halo" "lf"; do
    $G --exclusive webkit --timeout 30 -- ./multi.sh ../trees/$tree 5585 webkit $tree $group
    echo "$tree [$group] rc=$?"
  done
done
