#!/usr/bin/env bash
# eager-steps.sh <tag>...: the demo built from trees/t at each tag in turn (the land demo
# config, the 11.4.0 packages' aliases) and its eager graph measured (eager.mjs), one JSON
# line a tag in readings/r2/eager-steps.jsonl; each build is removed once measured. The
# tree goes back to its branch. Run under the guard.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
T=$L/trees/t
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
was=$(git -C "$T" branch --show-current)
trap 'git -C "$T" checkout -q "$was"' EXIT
[ -e "$T/dist-demo" ] && mv "$T/dist-demo" "$L/trees/dist-demo-head"
for tag in "$@"; do
  git -C "$T" checkout -q "$tag"
  ( cd "$T" && node node_modules/vite/bin/vite.js build --config "$L/tools/vite.demo.land.config.mts" --logLevel error )
  node "$L/tools/eager.mjs" "$T/dist-demo" "$tag" >> "$L/readings/r2/eager-steps.jsonl"
  rm -r "$T/dist-demo"
done
[ -e "$L/trees/dist-demo-head" ] && mv "$L/trees/dist-demo-head" "$T/dist-demo"
echo done
