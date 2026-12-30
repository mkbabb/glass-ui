#!/bin/bash
cd "$(dirname "$0")"; G=~/.claude/guard/guarded
for b in cure base1; do $G --timeout 12 -- node attack2.mjs chromium --build=$b > attack2-$b-chromium.txt 2>&1; done
for b in cure base1; do $G --exclusive webkit --timeout 12 -- node attack2.mjs webkit --build=$b > attack2-$b-webkit.txt 2>&1; done
echo done > run2.done
