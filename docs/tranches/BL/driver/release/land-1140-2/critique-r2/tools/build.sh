#!/usr/bin/env bash
# build.sh <label>: the critic's harness page built from the critic tree's working copy
# (trees/critic-r2, at whatever patch the critic has applied) into trees/critic-r2-dist-<label>.
# The harness entry goes over demo/main.ts in the critic's tree only, and is put back after.
# Run under the guard.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2
T=$L/trees/critic-r2; LABEL="$1"
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
cleanup() {
  git -C "$T" show HEAD:demo/main.ts > "$T/demo/main.ts"
  [ -d "$T/demo/__crit" ] && rm -r "$T/demo/__crit"
  true
}
trap cleanup EXIT
mkdir -p "$T/demo/__crit"
cp "$L/critique-r2/tools/harness/Page.vue" "$T/demo/__crit/Page.vue"
cp "$L/critique-r2/tools/harness/main.ts" "$T/demo/main.ts"
cd "$T" && node node_modules/vite/bin/vite.js build --config "$L/critique-r2/tools/vite.crit.config.mts" --logLevel warn
OUT="$L/trees/critic-r2-dist-$LABEL"; [ -d "$OUT" ] && rm -r "$OUT"
mv "$T/dist-demo" "$OUT"
echo "built $LABEL -> $OUT ($(du -sh "$OUT" | cut -f1))"
