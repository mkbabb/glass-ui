#!/bin/bash
# after-disk.sh: waits for the low-disk flag to clear. Exit 0 when it has, 1 after nine minutes.
for i in $(seq 108); do [ -e "$HOME/.claude/guard/DISK-LOW" ] || exit 0; sleep 5; done; tail -1 "$HOME/.dev-logs/disk-watch/free-agent.log"; exit 1
