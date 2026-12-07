#!/usr/bin/env bash
# build-page.sh: builds the witness page twice in trees/d1, over the cure's src into
# page-dist and over the stack's src (tag `stack`: base + the three sibling cures) into
# page-dist-stack, putting the cure's files back after.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root: $T"; exit 1; }
cd "$T" && PAGE_OUT=page-dist ~/.claude/guard/guarded --timeout 10 -- node node_modules/vite/bin/vite.js build --config page/vite.page.config.ts --logLevel warn
KEEP=$(mktemp -d "${TMPDIR:-/tmp}/page.XXXXXX")
CH=(); while IFS= read -r f; do CH+=("$f"); done < <(git -C "$T" diff --name-only stack -- src)
for f in "${CH[@]}"; do mkdir -p "$KEEP/$(dirname "$f")"; cp "$T/$f" "$KEEP/$f"; git -C "$T" show "stack:$f" > "$T/$f"; done
restore() { for f in "${CH[@]}"; do cp "$KEEP/$f" "$T/$f"; done; rm -rf "$KEEP"; }
trap restore EXIT
cd "$T" && PAGE_OUT=page-dist-stack ~/.claude/guard/guarded --timeout 10 -- node node_modules/vite/bin/vite.js build --config page/vite.page.config.ts --logLevel warn
echo "built; stack files: ${CH[*]}"
