#!/usr/bin/env bash
# r2-site-colours.sh: every declaration of the ink and the dock's four border colours in each
# site's source at the named ref, read with git grep on the ref (no checkout). Built sheets
# and vendored copies of glass are left out.
set -u
P=/Users/mkbabb/Programming
NAMES='(--foreground|--dock-plate-expanded-border|--dock-plate-collapsed-border|--glass-border-dock|--glass-border-floating)\s*:'
read_ref() {
  local name="$1" ref="$2"
  local d="$P/$name"
  if ! git -C "$d" rev-parse --verify -q "$ref" >/dev/null; then
    echo "== $name @ $ref: no such ref"
    return
  fi
  echo "== $name @ $ref $(git -C "$d" log -1 --format='%h %cs' "$ref")"
  git -C "$d" grep -n -I -E "$NAMES" "$ref" -- \
    '*.css' '*.scss' '*.vue' '*.ts' '*.tsx' '*.js' '*.html' '*.astro' '*.svelte' \
    ':!*node_modules*' ':!*dist/*' ':!*www/glass/*' ':!*.min.*' ':!*glass-ui/*' ':!*vendor*' \
    | sed -E "s#^$ref:##" | cut -c1-220
}
read_ref atlas origin/master
read_ref atlas u/o95-c-atlas
read_ref atlas u/o95-w-atlas
read_ref atlas u/o82-int5-atlas
read_ref sci-report origin/master
read_ref value.js origin/master
read_ref keyframes.js origin/master
read_ref fourier-analysis origin/master
read_ref daraksha origin/master
read_ref gaggle origin/master
read_ref hassio-config origin/master
read_ref hassio-config HEAD
read_ref slides origin/main
read_ref slides main
read_ref parkway HEAD
read_ref speedtest origin/master
read_ref wedding refine
