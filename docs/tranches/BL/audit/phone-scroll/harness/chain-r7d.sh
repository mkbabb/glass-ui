#!/usr/bin/env bash
# chain-r7d.sh: after chain-r7c.sh, keyframes.js's site again in Chromium with the slot and
# scroller census (kf-site.mjs's second form), so this seat holds one run at a time.
cd "$(dirname "$0")"
L=logs/r7/chain-d.log
until grep -q 'chain-c done' logs/r7/chain-c.log 2>/dev/null; do sleep 10; done
echo "start c-kf2 $(date +%T)" >> $L
~/.claude/guard/guarded --timeout 10 -- node kf-site.mjs chromium data/r7/kf-site-chromium.json >> $L 2>&1
echo "end c-kf2 rc=$? $(date +%T)" >> $L
