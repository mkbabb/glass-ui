#!/usr/bin/env bash
# before.sh [ref...]: the library build at points (default three) of the scratch tree's history, each under
# guarded, measured by gz.mjs: 4a9f4a5 (release/11.2.1 before this landing), fission-press
# (the capsule's rows and its press cure) and land2 (the head); e7df165 is v11.2.0. The
# scratch tree is left on its last ref, land2 by default, with that ref's build in dist/.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/tools/bytes
L=/Users/mkbabb/.dev-logs/glass-1121/land2/bytes
mkdir -p "$L"
[ "$(git -C "$S" rev-parse --show-toplevel)" = "$S" ]
[ -z "$(git -C "$S" status --porcelain --untracked-files=no)" ]
cd "$S"
REFS=("$@"); [ ${#REFS[@]} -gt 0 ] || REFS=(4a9f4a5 fission-press land2)
for ref in "${REFS[@]}"; do
  if [ "$ref" = land2 ]; then git -C "$S" checkout -q land2; else git -C "$S" checkout -q --detach "$ref"; fi
  /Users/mkbabb/.claude/guard/guarded --timeout 15 -- npm run build > "$L/build-$ref.log" 2>&1
  echo "$ref $(git -C "$S" rev-parse --short HEAD) $(node "$T/gz.mjs" "$S/dist")" | tee -a "$L/gz.txt"
done
