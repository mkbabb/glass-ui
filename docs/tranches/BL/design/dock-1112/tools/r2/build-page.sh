#!/usr/bin/env bash
# build-page.sh: copies tools/r2/page into trees/d1/page2 and builds it twice: over the
# cure's src (r2, GREEN) into page2-dist, and over the stack's src (stack2: the base with
# the fold, reduced-1121 and controls-1121's 528fbe8a; RED) into page2-dist-stack. The
# cure's files are put back after.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/tools/r2/page
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain --untracked-files=no -- src)" ] || { echo "src not clean"; exit 1; }
rm -rf "$T/page2"; cp -R "$P" "$T/page2"
cd "$T" && PAGE_OUT=page2-dist ~/.claude/guard/guarded --timeout 10 -- node node_modules/vite/bin/vite.js build --config page2/vite.page.config.ts --logLevel warn
CH=(); while IFS= read -r f; do CH+=("$f"); done < <(git -C "$T" diff --name-only stack2 HEAD -- src)
NEW=(); while IFS= read -r f; do NEW+=("$f"); done < <(git -C "$T" diff --name-only --diff-filter=A stack2 HEAD -- src)
KEEP=$(mktemp -d "${TMPDIR:-/tmp}/page.XXXXXX")
restore() { git -C "$T" checkout -q HEAD -- src; rm -rf "$KEEP"; }
trap restore EXIT
for f in "${CH[@]}"; do
  if git -C "$T" cat-file -e "stack2:$f" 2>/dev/null; then git -C "$T" show "stack2:$f" > "$T/$f"; else rm -f "$T/$f"; fi
done
cd "$T" && PAGE_OUT=page2-dist-stack ~/.claude/guard/guarded --timeout 10 -- node node_modules/vite/bin/vite.js build --config page2/vite.page.config.ts --logLevel warn
echo "built; stack files: ${CH[*]}"
