#!/bin/bash
# Two browsers one after the other under one guard call.
cd "$(dirname "$0")"
node swipe.mjs critic-1150 > swipe.log 2>&1
node drive.mjs base-1150 chromium --only=resize > base-resize.log 2>&1
node drive.mjs crit-1200 chromium --only=resize > 1200-resize.log 2>&1
node drive.mjs crit-1200 chromium --only=grid > 1200-grid.log 2>&1
