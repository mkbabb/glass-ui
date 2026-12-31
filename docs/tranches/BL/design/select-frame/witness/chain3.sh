#!/bin/bash
cd "$(dirname "$0")"; R=../readings
node page.mjs base-1150 cure-1150 > $R/page-1150.log 2>&1
node page.mjs base-1200 cure-1200 > $R/page-1200.log 2>&1
node frame.mjs cure-1150 --only=edge --shots > $R/edge-cure-1150.log 2>&1
date > $R/chain3.done
