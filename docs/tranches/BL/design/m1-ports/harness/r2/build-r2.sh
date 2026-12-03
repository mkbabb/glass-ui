#!/usr/bin/env bash
# build-r2.sh <ref> <label>: round 2. Checks <ref> out in trees/r2, copies round 1's page
# (../app) into demo/__m1/ and round 2's (app/) into demo/__r2/, wraps the demo entry so
# ?m1=1 and ?r2=1 boot them and every other URL boots the demo unchanged, builds into
# trees/r2/dist-<label>, then puts the tree back on its base branch.
# Run under the guard:  ~/.claude/guard/guarded --timeout 20 -- ./build-r2.sh <ref> <label>
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$HERE/../../trees/r2" && pwd)"
REF="$1"; LABEL="$2"
[ -d "$TREE/.git" ] || { echo "no tree at $TREE" >&2; exit 2; }
git -C "$TREE" checkout -q -f "$REF"
rm -rf "$TREE/demo/__m1" "$TREE/demo/__r2"
mkdir -p "$TREE/demo/__m1" "$TREE/demo/__r2"
cp -R "$HERE/../app/." "$TREE/demo/__m1/"
cp -R "$HERE/app/." "$TREE/demo/__r2/"
mv "$TREE/demo/main.ts" "$TREE/demo/main.demo.ts"
cat > "$TREE/demo/main.ts" <<'EOT'
// Round 2 wrapper (design/m1-ports/harness/r2/build-r2.sh). ?m1=1 and ?r2=1 boot the two
// probe pages; every other URL boots the demo's own entry, main.demo.ts, unchanged.
const params = new URLSearchParams(window.location.search);
if (params.get("m1") || params.get("r2")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    if (params.get("r2")) void import("./__r2/entry").then((m) => m.boot());
    else void import("./__m1/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
trap 'rm -f "$TREE/demo/main.demo.ts"; git -C "$TREE" checkout -q -f base; rm -rf "$TREE/demo/__m1" "$TREE/demo/__r2"' EXIT
echo "ref $REF @ $(git -C "$TREE" rev-parse --short HEAD)"
cd "$TREE" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --outDir "$TREE/dist-$LABEL" --emptyOutDir --logLevel warn
git -C "$TREE" rev-parse --short HEAD > "$TREE/dist-$LABEL/REF.txt"
echo "built: $TREE/dist-$LABEL"
