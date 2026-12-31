#!/bin/bash
# Round 2: the pages, then every Chromium reading, one after the other.
cd "$(dirname "$0")"; R=$PWD/../readings; G=~/.claude/guard/guarded; rm -f $R/r2-run.done
$G --timeout 25 -- node build.mjs cure-1150 short-1150 cure-1200 short-1200 > $R/r2-build.log 2>&1; echo "exit $?" >> $R/r2-build.log
until grep -q "of 74 pass" $R/r2-old-frame-1150.log; do sleep 30; done
$G --timeout 20 -- node frame.mjs cure-1150 --shots > $R/r2-frame-cure-1150.log 2>&1
$G --timeout 20 -- node short.mjs short-1150 --shots > $R/r2-short-short-1150.log 2>&1
$G --timeout 20 -- node short.mjs base-1150 --shots > $R/r2-short-base-1150.log 2>&1
$G --timeout 20 -- node frame.mjs cure-1200 > $R/r2-frame-cure-1200.log 2>&1
$G --timeout 20 -- node short.mjs short-1200 > $R/r2-short-short-1200.log 2>&1
$G --timeout 20 -- node page.mjs base-1150 cure-1150 > $R/r2-page-cure-1150.log 2>&1
$G --timeout 20 -- node page.mjs base-1200 cure-1200 > $R/r2-page-cure-1200.log 2>&1
$G --timeout 20 -- node page.mjs base-1150 short-1150 > $R/r2-page-short-1150.log 2>&1
date > $R/r2-run.done
