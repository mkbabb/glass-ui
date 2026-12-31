#!/bin/bash
# The Chromium runs, one after another in one guarded run.
cd "$(dirname "$0")"; R=../readings
node frame.mjs cure-1150 --shots > $R/frame-cure-1150.log 2>&1
node frame.mjs base-1150 --shots > $R/frame-base-1150.log 2>&1
node page.mjs base-1150 cure-1150 > $R/page-1150.log 2>&1
node parts.mjs base-1200-parts > $R/parts-1200.log 2>&1
node frame.mjs cure-1200 > $R/frame-cure-1200.log 2>&1
node frame.mjs base-1200 > $R/frame-base-1200.log 2>&1
node page.mjs base-1200 cure-1200 > $R/page-1200.log 2>&1
date > $R/chain.done
