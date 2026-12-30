#!/usr/bin/env bash
# build16.sh <base|tip> : lays the pages beside trees/t16 and builds them over its src into <tree>/p-<name>. `base` is ff630cb33's
# src as archived; `tip` takes the dock's src from the worktree first.
set -euo pipefail
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock/wi8/pass-16; T="$P/trees/t16"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
REF=HEAD; rm -rf "$T/src/components/dock"
if [ "$1" = base ]; then git -C "$W" archive ff630cb33 -- src/components/dock | tar x -C "$T"; else cp -R "$W/src/components/dock" "$T/src/components/dock"; fi
rm -rf "$T/page16"; cp -R "$P/harness/page" "$T/page16"
cd "$T" && PAGE_OUT="p-$1" ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vite/bin/vite.js build --config page16/vite.page.config.ts --logLevel warn
echo "built p-$1 $(date '+%F %T')"
