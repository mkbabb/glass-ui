#!/usr/bin/env bash
# build-crit.sh <ref> <label>: critic round 1. Checks <ref> out in trees/crit1, copies the
# critic page (critic/app/) into demo/__crit/ and the builder's page (app/) into demo/__m1/, wraps the demo entry so /?crit=1 boots it,
# builds into trees/crit1/dist-<label>, then puts the tree back on master.
# Run under the guard:  ~/.claude/guard/guarded --timeout 20 -- ./build-crit.sh <ref> <label>
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$HERE/../../trees/crit1" && pwd)"
REF="$1"; LABEL="$2"
[ -d "$TREE/.git" ] || { echo "no tree at $TREE" >&2; exit 2; }
git -C "$TREE" checkout -q -f "$REF"
rm -rf "$TREE/demo/__crit" "$TREE/demo/__m1"
mkdir -p "$TREE/demo/__crit" "$TREE/demo/__m1"
cp -R "$HERE/app/." "$TREE/demo/__crit/"
cp -R "$HERE/../app/." "$TREE/demo/__m1/"
mv "$TREE/demo/main.ts" "$TREE/demo/main.demo.ts"
cat > "$TREE/demo/main.ts" <<'EOT'
// Critic wrapper (design/m1-ports/harness/critic/build-crit.sh). ?crit=1 boots the critic
// page; every other URL boots the demo's own entry, main.demo.ts, unchanged.
const params = new URLSearchParams(window.location.search);
if (params.get("crit") || params.get("m1")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    if (params.get("crit")) void import("./__crit/entry").then((m) => m.boot());
    else void import("./__m1/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
trap 'rm -f "$TREE/demo/main.demo.ts"; git -C "$TREE" checkout -q -f master; rm -rf "$TREE/demo/__crit" "$TREE/demo/__m1"' EXIT
echo "ref $REF @ $(git -C "$TREE" rev-parse --short HEAD)"
cd "$TREE" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --outDir "$TREE/dist-$LABEL" --emptyOutDir --logLevel warn
git -C "$TREE" rev-parse --short HEAD > "$TREE/dist-$LABEL/REF.txt"
echo "built: $TREE/dist-$LABEL"
