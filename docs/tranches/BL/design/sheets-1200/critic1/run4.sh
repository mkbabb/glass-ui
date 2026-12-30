#!/bin/bash
cd "$(dirname "$0")"; G=~/.claude/guard/guarded
$G --timeout 10 -- node lib.mjs tree --app=tree-app > tree-build.txt 2>&1
$G --timeout 8 -- node tree.mjs chromium --build=tree > tree-chromium.txt 2>&1
sed 's/\[0.9, 1\], detent: 0.9/[0.5, 0.92], detent: 0.5/; s/=== 1 ? 0.9 : 1/=== 0.92 ? 0.5 : 0.92/; s/"detent", 0.9)/"detent", 0.5)/; s/d === 1/d === 0.92/g; s/at 0.9 ·/at half ·/; s/done("atlas")/done("atlas-half")/' atlas.mjs > atlas-half.mjs
for b in cure base1; do $G --timeout 6 -- node atlas-half.mjs chromium --build=$b > atlas-half-$b-chromium.txt 2>&1; done
$G --exclusive webkit --timeout 6 -- node atlas-half.mjs webkit --build=cure > atlas-half-cure-webkit.txt 2>&1
echo done > run4.done
