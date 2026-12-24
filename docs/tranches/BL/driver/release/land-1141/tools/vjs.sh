#!/usr/bin/env bash
# vjs.sh setup | run <label> <glass package dir>: value.js at origin/master in this folder's own
# copy (trees/vjs), its dependencies linked one by one from the site's 4.3.1 worktree and glass a
# real folder in it, and the site's own rail-drag-frame test on that glass.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141
V=/Users/mkbabb/Programming/value.js; N=$V/.worktrees/val431/node_modules
R=/Users/mkbabb/Programming/.glass-release-1140/node_modules/@mkbabb
S=$D/trees/vjs
if [ "$1" = setup ]; then
    mkdir -p "$S/node_modules/@mkbabb"
    git -C "$V" archive origin/master -- . ':(exclude)docs' ':(exclude)bench' | tar -x -C "$S"
    git -C "$V" rev-parse origin/master > "$S/.ref"
    for e in "$N"/* "$N"/@*; do b=$(basename "$e"); [ "$b" = "@mkbabb" ] || [ -e "$S/node_modules/$b" ] || ln -s "$e" "$S/node_modules/$b"; done
    for e in "$N"/@mkbabb/*; do b=$(basename "$e"); case $b in glass-ui|keyframes.js|fourier) ;; *) ln -s "$e" "$S/node_modules/@mkbabb/$b";; esac; done
    cp -RcL "$R/keyframes.js" "$R/fourier" "$S/node_modules/@mkbabb/"
    exit
fi
label=$2; pkg=$3; G=$S/node_modules/@mkbabb/glass-ui
test -f "$pkg/package.json" && test -d "$pkg/dist"
if [ -d "$G" ]; then rm -r "$G"; fi
mkdir "$G"; cp -Rc "$pkg/dist" "$pkg/package.json" "$G/"
cd "$S"
{ echo "== $label, glass $(node -p "require('$G/package.json').version"), value.js $(cat .ref) $(date '+%F %T')"
  ~/.claude/guard/guarded --light --timeout 10 -- node "$N/vitest/vitest.mjs" run demo/test/gradient/rail-drag-frame.test.ts --maxWorkers=2 && echo rc=0 || echo "rc=$?"; } > "$D/readings/vjs-$label.txt" 2>&1
grep -E 'Tests |✓|×|SyntaxError|rc=' "$D/readings/vjs-$label.txt" | sort | uniq -c | head -20
