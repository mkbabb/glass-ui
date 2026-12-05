#!/usr/bin/env bash
# build.sh <rev:label>...: exports <rev> of trees/r3 (git archive, no checkout) into
# trees/r3bld-<label>, adds the probe page under demo/__cr/, builds it alone under /<label>/
# into trees/r3dist/<label> with a Vite cache of its own, and removes the export and the
# cache. Run under the guard.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
DIR=$GU/docs/tranches/BL/design/slider-press
T=$DIR/trees
tree=$T/r3
[ -d "$tree/.git" ] && [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not its own root" >&2; exit 9; }
mkdir -p "$T/r3dist"
for pair in "$@"; do
    rev="${pair%%:*}"; label="${pair##*:}"
    B="$T/r3bld-$label" C="$T/r3vite-$label"
    rm -rf "${B:?}" "${C:?}"; mkdir -p "$B" "$C"
    git -C "$tree" archive --format=tar "$rev" | tar -x -C "$B"
    rm -f "${B:?}/node_modules"; ln -s "$GU/node_modules" "$B/node_modules"
    mkdir -p "$B/demo/__cr"
    cp "$DIR/tools/r3/app/entry.ts" "$DIR/tools/r3/app/Page.vue" "$B/demo/__cr/"
    cat > "$B/demo/main.ts" <<'EOT'
import { boot } from "./__cr/entry";
void boot();
EOT
    cat > "$B/demo/.cr-build.config.ts" <<'EOT'
import { mergeConfig } from "vite";
import base from "./vite.demo-dist.config";
export default mergeConfig(base, { cacheDir: process.env.CR_VITE_CACHE! });
EOT
    start=$(date +%s)
    ( cd "$B" && CR_VITE_CACHE="$C" node node_modules/vite/bin/vite.js build --config demo/.cr-build.config.ts --base "/$label/" --outDir "$T/r3dist/$label" --emptyOutDir --logLevel warn )
    echo "$rev @ $(git -C "$tree" rev-parse --short "$rev")" > "$T/r3dist/$label/REF.txt"
    rm -rf "${B:?}" "${C:?}"
    echo "built $label ($rev) in $(( $(date +%s) - start )) s"
done
