#!/usr/bin/env bash
# r2-ink-chase.sh: the declarations behind each site's --foreground where it reads another
# name, at the same refs as r2-site-colours.sh (git grep on the ref, no checkout).
set -u
P=/Users/mkbabb/Programming
chase() {
  local name="$1" ref="$2" pat="$3"
  echo "== $name @ $ref: $pat"
  git -C "$P/$name" grep -n -I -E -e "$pat" "$ref" -- '*.css' '*.scss' '*.vue' '*.ts' \
    ':!*node_modules*' ':!*dist/*' ':!*docs/*' ':!*bench/*' ':!*www/glass/*' \
    | sed -E "s#^$ref:##" | cut -c1-200 | head -40
}
chase value.js origin/master '(--ink-primary|--ink-floating-primary|--ink-modal-primary)\s*:'
chase value.js origin/master '^\s*--background\s*:'
chase hassio-config HEAD '--l-color-foreground\s*:'
chase slides origin/main '--cream-on-ink\s*:'
chase parkway HEAD '^\s*--ink\s*:'
chase wedding refine '(^\s*--ink\s*:|--dock-line|@property --ink)'
chase sci-report origin/master '--vft-ink\s*:'
chase fourier-analysis origin/master "(--foreground|--glass-border-(dock|floating)|--dock-plate-(expanded|collapsed)-border)\\s*:"
chase gaggle origin/master '(--foreground|GlassDock|glass-ui)'
chase keyframes.js origin/master '(GlassDock|--glass-border|--dock-plate)'
chase keyframes.js origin/master "(--foreground|dockEdge|borderColor|border-color)"
