#!/bin/bash
cd "$(dirname "$0")"
node drive2.mjs short-1150 webkit --only=grid,own,resize,wrap,shift,turn,grow,fast,outside,article,sandbox --shots > r2-drive-webkit.log 2>&1
node page2.mjs base-1150 cure-1150 webkit > r2-page-webkit.log 2>&1
