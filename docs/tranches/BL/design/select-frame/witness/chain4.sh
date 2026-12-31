#!/bin/bash
cd "$(dirname "$0")"; R=../readings
node frame.mjs cure-1150 --shots > $R/frame-cure-1150.log 2>&1
node frame.mjs cure-1200 > $R/frame-cure-1200.log 2>&1
node frame.mjs base-1150 > $R/frame-base-1150.log 2>&1
node page.mjs base-1150 cure-1150 > $R/page-1150.log 2>&1
date > $R/chain4.done
