#!/bin/bash
# wk2.sh: this round's WebKit cells on the build that lands, in two short holds of the lock.
cd "$(dirname "$0")" || exit 1; G="$HOME/.claude/guard/guarded --exclusive webkit --timeout 30 --"
for set in "on-lanes:near on-lanes:rim on-lanes:hit on-lanes:fields on-lanes:rtl" "on-lanes:look on-lanes:base on-lanes:shadow"; do $G ./all.sh webkit $set; echo "exit $? $(date +%H:%M:%S)"; done
