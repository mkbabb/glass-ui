#!/bin/bash
cd "$(dirname "$0")"
node r2-short.mjs base-1150 r2both-1150 > r2-short-chromium.log 2>&1
node swipe.mjs r2both-1150 > r2-swipe.log 2>&1
node drive2.mjs base-1150 chromium --only=fast > r2-fast-base.log 2>&1
node drive2.mjs r2both-1200 chromium --only=grid,resize,wrap,own > r2-drive-1200.log 2>&1
