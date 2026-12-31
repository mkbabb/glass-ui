#!/bin/bash
# The state of round 2's runs: passes, and the cells that failed.
cd "$(dirname "$0")/../readings"
for f in r2-frame-cure-1150 r2-short-short-1150 r2-short-base-1150 r2-frame-cure-1200 r2-short-short-1200 r2-wk-frame-cure-1150 r2-wk-short-1150; do [ -f $f.log ] || continue; echo "== $f $(grep -c ^PASS $f.log) pass"; grep -v ^PASS $f.log | cut -c1-${1:-600}; done
