#!/usr/bin/env bash
# build-pages.sh <name>=<ref>...: the landing's witness pages over each ref's src, in the
# scratch tree (land-1121/trees/stack). A ref is exported (git archive of src, demo and the
# build's config files) into trees/stack/ref-<name>, and each page is copied in beside it
# and built from there (its node_modules resolve through the scratch tree's link):
# - lpage (this folder): the capsule cells, into ref-<name>/lpage-dist;
# - dpage (the dock lane's round-4 critic page): the corner, press and drag cells, into
#   ref-<name>/dpage-dist.
# Each export is replaced whole on a rebuild. Nothing in the scratch tree's index or
# branch changes.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/tools
DP=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/tools/critic-r4/page
[ -d "$S/.git" ] && [ "$(git -C "$S" rev-parse --show-toplevel)" = "$S" ]
grep -qx 'ref-\*' "$S/.git/info/exclude" || echo 'ref-*' >> "$S/.git/info/exclude"
for pair in "$@"; do
  name=${pair%%=*}; ref=${pair#*=}
  out="$S/ref-$name"
  case "$out" in "$S"/ref-*) ;; *) echo "bad out $out"; exit 1;; esac
  rm -rf -- "$out"; mkdir -p "$out"
  git -C "$S" archive "$ref" src demo vite.targets.ts tsconfig.json tsconfig.src.json tsconfig.build.json package.json | tar -x -C "$out"
  ln -s ../node_modules "$out/node_modules"
  mkdir -p "$out/lpage/mounts" "$out/dpage/mounts"
  cp "$T/lpage/index.html" "$T/lpage/main.ts" "$T/lpage/vite.page.config.ts" "$out/lpage/"
  cp "$T/lpage/mounts/cells.vue" "$out/lpage/mounts/"
  cp "$DP/index.html" "$DP/main.ts" "$out/dpage/"
  sed 's#cpage-dist#dpage-dist#' "$DP/vite.page.config.ts" > "$out/dpage/vite.page.config.ts"
  cp "$DP/mounts/cells.vue" "$out/dpage/mounts/"
  for pg in lpage dpage; do
    ( cd "$out" && PAGE_OUT="$pg-dist" node node_modules/vite/bin/vite.js build --config "$pg/vite.page.config.ts" --logLevel error ) 2>&1 \
      | grep -v -e WARNING -e 'a:b referenced' -e '^$' || true
    [ -f "$out/$pg-dist/index.html" ] || { echo "no build: $name $pg"; exit 1; }
  done
  echo "built ref-$name ($(git -C "$S" rev-parse --short "$ref")): $(du -sh "$out" | cut -f1)"
done
