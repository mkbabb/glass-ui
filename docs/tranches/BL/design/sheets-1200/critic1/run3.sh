#!/bin/bash
cd "$(dirname "$0")"; G=~/.claude/guard/guarded
for b in cure base1; do $G --timeout 6 -- node atlas.mjs chromium --build=$b > atlas-$b-chromium.txt 2>&1; done
echo done > run3.done
