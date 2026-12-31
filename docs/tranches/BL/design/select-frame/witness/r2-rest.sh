#!/bin/bash
# Round 2: the Chromium readings left, one browser each, one after the other, in one hold.
cd "$(dirname "$0")"; R=../readings
node short.mjs base-1150 --shots > $R/r2-short-base-1150.log 2>&1
node page.mjs base-1150 cure-1150 > $R/r2-page-cure-1150.log 2>&1
node page.mjs base-1200 cure-1200 > $R/r2-page-cure-1200.log 2>&1
node frame.mjs cure-1200 > $R/r2-frame-cure-1200.log 2>&1
node short.mjs short-1200 > $R/r2-short-short-1200.log 2>&1
node page.mjs base-1150 short-1150 > $R/r2-page-short-1150.log 2>&1
date > $R/r2-run.done
