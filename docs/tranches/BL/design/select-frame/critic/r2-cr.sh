#!/bin/bash
cd "$(dirname "$0")"
node drive2.mjs short-1150 chromium --only=grid,own,resize,wrap,shift,turn,grow,fast,outside,article,sandbox,shortframe,short7 --shots > r2-drive-chromium.log 2>&1
node page2.mjs base-1150 r2frame-1150 chromium > r2-page-chromium.log 2>&1
