#!/usr/bin/env bash
# pack-at.sh <ref> <label>: the library built from trees/t at <ref> (the 11.4.0 packages'
# types in the overlay), then `npm pack --dry-run --json` into readings/r3/pack-<label>.json,
# for a bundle ratchet measured after the committed tree's build. The tree goes back to the
# branch it was on; its dist/ is then that ref's, so rebuild the head after. Run under the guard
# (the build is guarded inside).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2
T=$L/trees/t; G=/Users/mkbabb/.claude/guard/guarded; REF="$1"; LABEL="$2"
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
was=$(git -C "$T" branch --show-current)
trap '"$L/tools/overlay.sh" off >/dev/null 2>&1 || true; git -C "$T" checkout -q "$was"' EXIT
git -C "$T" checkout -q "$REF"
"$L/tools/overlay.sh" on
( cd "$T" && $G --timeout 30 -- node node_modules/vite/bin/vite.js build > "$L/readings/r3/build-$LABEL.txt" 2>&1 )
"$L/tools/overlay.sh" off
( cd "$T" && npm pack --dry-run --json --ignore-scripts > "$L/readings/r3/pack-$LABEL.json" 2> "$L/readings/r3/pack-$LABEL.err" )
node -e 'const j=JSON.parse(require("fs").readFileSync(process.argv[1]))[0];console.log(process.argv[2],j.unpackedSize,j.entryCount)' "$L/readings/r3/pack-$LABEL.json" "$LABEL@$(git -C "$T" rev-parse --short HEAD)"
