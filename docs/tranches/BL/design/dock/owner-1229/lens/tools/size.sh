#!/bin/bash
# size.sh : code lines of the dock folder (the budget's rule), of the shared player and the strip, and the demo's bytes, for the frosted arm and this one.
cd "$(dirname "$0")/.."
for t in ../liquid/trees/arm trees/arm; do sed -e "s#new URL(\"./proto\", import.meta.url).pathname#\"$PWD/$t\"#" ../trees/codelines-tree.mjs > tools/.count.mjs; echo "$t"; node tools/.count.mjs TREE --files | head -${1:-12}
  sed -i '' -e 's#const D = "src/components/dock"#const D = "src/components/tabs"#' tools/.count.mjs; node tools/.count.mjs TREE; sed -i '' -e 's#const D = "src/components/tabs"#const D = "src/composables/motion/morph"#' tools/.count.mjs; node tools/.count.mjs TREE --files | grep -E "TREE|playTravel"; done; rm tools/.count.mjs
for d in ../liquid/trees/arm/demo-dist trees/arm/demo-dist; do echo "$d css $(cat $d/assets/*.css | wc -c) gz $(cat $d/assets/*.css | gzip -9 | wc -c) js $(cat $d/assets/*.js | wc -c) gz $(cat $d/assets/*.js | gzip -9 | wc -c)"; done
