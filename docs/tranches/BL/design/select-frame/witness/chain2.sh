#!/bin/bash
cd "$(dirname "$0")"; R=../readings
node page.mjs base-1150 cure-1150 > $R/page-1150.log 2>&1
node parts.mjs base-1200-parts > $R/parts-1200.log 2>&1
node frame.mjs cure-1150 > $R/frame-cure-1150.log 2>&1
node frame.mjs cure-1200 > $R/frame-cure-1200.log 2>&1
node page.mjs base-1200 cure-1200 > $R/page-1200.log 2>&1
date > $R/chain2.done
