#!/usr/bin/env bash
# waits for the disk flag to clear, then runs the critic's probe once an engine
cd "$(dirname "$0")/../.." || exit 1
for _ in $(seq 1 200); do [ -e ~/.claude/guard/DISK-LOW ] || break; sleep 15; done
[ -e ~/.claude/guard/DISK-LOW ] && { echo "disk never cleared"; exit 1; }
~/.claude/guard/guarded --timeout 5 -- node tools/critic-r3/endpad.mjs chromium trees/dist-cure
~/.claude/guard/guarded --exclusive webkit --timeout 6 -- node tools/critic-r3/endpad.mjs webkit trees/dist-cure
