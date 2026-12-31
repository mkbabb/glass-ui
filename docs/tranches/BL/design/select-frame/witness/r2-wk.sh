#!/bin/bash
# Round 2: one WebKit hold. The frame's cells, then the short list's if its page is built.
cd "$(dirname "$0")"; R=../readings
node frame.mjs cure-1150 webkit > $R/r2-wk-frame-cure-1150.log 2>&1
[ -f ../trees/out/short-1150/w.js ] && node short.mjs short-1150 webkit > $R/r2-wk-short-1150.log 2>&1
date > $R/r2-wk.done
