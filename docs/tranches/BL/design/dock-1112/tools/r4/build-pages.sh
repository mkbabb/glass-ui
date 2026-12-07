#!/usr/bin/env bash
# build-pages.sh <ref>:<out> ...: copies tools/r4/page over trees/d1/page2 (round 2's page
# directory, reused) and builds it once per pair, with trees/d1's src taken to <ref>'s for
# the build (files <ref> lacks are removed), into trees/d1/<out> (vite empties it first,
# so round 2's build directories are reused, not deleted). src is put back to HEAD's after.
# GUARD_ARGS=--light runs each build as a light guarded run (a 4 s, 0.2 GB build).
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/tools/r4/page
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain --untracked-files=no -- src)" ] || { echo "src not clean"; exit 1; }
mkdir -p "$T/page2/mounts"; cp -R "$P/." "$T/page2/"
restore() { git -C "$T" checkout -q HEAD -- src; }
trap restore EXIT
for pair in "$@"; do
  ref=${pair%%:*}; out=${pair#*:}
  git -C "$T" checkout -q HEAD -- src
  git -C "$T" checkout -q "$ref" -- src
  git -C "$T" diff --name-only --diff-filter=A "$ref" HEAD -- src | while IFS= read -r f; do rm -f "$T/$f"; done
  ( cd "$T" && PAGE_OUT="$out" ~/.claude/guard/guarded ${GUARD_ARGS:---timeout 10} -- node node_modules/vite/bin/vite.js build --config page2/vite.page.config.ts --logLevel error ) 2>&1 | grep -v -e WARNING -e 'a:b referenced' -e '^$' || true
  echo "built $out over $ref"
done
