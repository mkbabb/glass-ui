#!/bin/bash
# pages.sh: the menus lane's witness page (design/menus-1121/tools/crit-r3/w) built over the critic tree's
# head (w-dist-head) and over the base's src (w-dist-base, v11.2.0 outside tests/), then the tree put back.
set -euo pipefail
LR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121
T=$LR/trees/critic-r1; R=$LR/readings/critic-r1; G=$HOME/.claude/guard/guarded
W=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menus-1121/tools/crit-r3/w
test -d "$T/src" && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ]
grep -qx 'w-src' "$T/.git/info/exclude" || printf 'w-src\nw-dist*\n.vite-w\ndist\ndist-demo\n' >> "$T/.git/info/exclude"
mkdir -p "$T/w-src" && cp -R "$W/." "$T/w-src/"
cd "$T"
b() { $G --timeout 10 -- node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel warn > "$R/page-$1.log" 2>&1; echo "page $1 rc=$?"; mv "$T/w-dist" "$T/w-dist-$1"; }
b head
git -C "$T" checkout base -- . ':!tests'
set +e; b base; set -e
git -C "$T" checkout cand -- .
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] && echo restored
ls "$T/w-dist-head" "$T/w-dist-base" | head
