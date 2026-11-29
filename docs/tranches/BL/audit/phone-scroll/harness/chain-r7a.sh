#!/usr/bin/env bash
# chain-r7a.sh: round 5's first Chromium reads, one guarded run after another (this seat
# never holds two heavy runs at once): the frames lane and the stall lane on the GPU lane,
# then the rtl lane.
cd "$(dirname "$0")"
echo "chain-r7a start $(date +%T)" >> logs/r7/chain.log
~/.claude/guard/guarded --timeout 30 -- ./batch-r7.sh chromium witness-r7.mjs frames gpu >> logs/r7/chain.log 2>&1
~/.claude/guard/guarded --timeout 30 -- ./batch-r7.sh chromium witness-r7.mjs stall gpu >> logs/r7/chain.log 2>&1
~/.claude/guard/guarded --timeout 20 -- ./batch-r7.sh chromium witness-r7.mjs rtl >> logs/r7/chain.log 2>&1
echo "chain-r7a end $(date +%T)" >> logs/r7/chain.log
