#!/usr/bin/env bash
# build.sh <srcrev> <label>: the lane's witness page (tools/w) plus the critic's mounts, built over src/ at <srcrev>
# in the critic's tree into trees/c1/w-<label>; src/ is restored to c2-rows after. One guarded light run.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/c1
REV=$1; L=$2
test -d "$T/.git"
test "$(git -C "$T" branch --show-current)" = c2-rows
test -z "$(git -C "$T" status --porcelain)"
grep -qx "/w-\*" "$T/.git/info/exclude" || echo "/w-*" >> "$T/.git/info/exclude"
/bin/rm -rf "$T/w-src" "$T/w-dist" "$T/w-$L"
mkdir -p "$T/w-src" && cp -R "$D/tools/w/." "$T/w-src/" && cp "$D/readings/critic-r2/mounts/"*.vue "$T/w-src/mounts/"
if [ "$REV" != c2-rows ]; then
  git -C "$T" checkout "$REV" -- src
  git -C "$T" diff --name-only --diff-filter=A "$REV" c2-rows -- src | (cd "$T" && xargs /bin/rm -f --)
fi
rc=0
~/.claude/guard/guarded --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel error" 2>&1 | grep -v ARMED | tail -5 || rc=$?
if [ "$REV" != c2-rows ]; then git -C "$T" checkout c2-rows -- src; fi
git -C "$T" status --porcelain
mv "$T/w-dist" "$T/w-$L"
echo "built w-$L over $REV (rc $rc)"
