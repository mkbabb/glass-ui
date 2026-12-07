#!/usr/bin/env bash
# pages.sh <name>=<ref>...: round 3's witness page over each ref's src, in the scratch tree
# (land-1121/trees/stack). The ref is exported (git archive of src, demo and the build's
# config files) into trees/stack/ref-<name>, and the page is the critic's round-2 page
# (critic/r2/page: the landing's capsule page with its `trig` switch), copied in as
# `lpage` so every probe of rounds 1 and 2 finds it at ref-<name>/lpage-dist. With
# trig unset the page is the landing's own. Nothing in the scratch tree's index or branch
# changes; each export is replaced whole on a rebuild.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack
CP=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/critic/r2/page
[ -d "$S/.git" ] && [ "$(git -C "$S" rev-parse --show-toplevel)" = "$S" ]
grep -qx 'ref-\*' "$S/.git/info/exclude"
for pair in "$@"; do
  name=${pair%%=*}; ref=${pair#*=}
  out="$S/ref-$name"
  case "$out" in "$S"/ref-*) ;; *) echo "bad out $out"; exit 1;; esac
  rm -rf -- "$out"; mkdir -p "$out/lpage/mounts"
  git -C "$S" archive "$ref" src demo vite.targets.ts tsconfig.json tsconfig.src.json tsconfig.build.json package.json | tar -x -C "$out"
  ln -s ../node_modules "$out/node_modules"
  cp "$CP/index.html" "$CP/main.ts" "$out/lpage/"
  sed 's#cpage-dist#lpage-dist#' "$CP/vite.page.config.ts" > "$out/lpage/vite.page.config.ts"
  cp "$CP/mounts/cells.vue" "$out/lpage/mounts/"
  ( cd "$out" && node node_modules/vite/bin/vite.js build --config lpage/vite.page.config.ts --logLevel error ) 2>&1 \
    | grep -v -e WARNING -e 'a:b referenced' -e '^$' || true
  [ -f "$out/lpage-dist/index.html" ] || { echo "no build: $name"; exit 1; }
  echo "built ref-$name ($(git -C "$S" rev-parse --short "$ref")): $(du -sh "$out" | cut -f1)"
done
