#!/usr/bin/env bash
# build.sh <ref> <label>: checks <ref> out in trees/base, copies the M1 page (app/) into
# demo/__m1/, wraps the demo entry so /?m1=1 boots the page and every other URL boots the
# demo unchanged, builds the demo into trees/base/dist-<label>, then puts the tree back on
# master. The demo builds from src/ through the @glass alias.
# Run under the guard:  ~/.claude/guard/guarded --timeout 20 -- ./build.sh <ref> <label>
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$HERE/../trees/base" && pwd)"
REF="$1"; LABEL="$2"
[ -d "$TREE/.git" ] || { echo "no tree at $TREE" >&2; exit 2; }
git -C "$TREE" checkout -q -f "$REF"
rm -rf "$TREE/demo/__m1"
mkdir -p "$TREE/demo/__m1"
cp -R "$HERE/app/." "$TREE/demo/__m1/"
mv "$TREE/demo/main.ts" "$TREE/demo/main.demo.ts"
cat > "$TREE/demo/main.ts" <<'EOT'
// M1 ports wrapper (design/m1-ports/harness/build.sh). The demo's own entry is
// main.demo.ts, unchanged; ?m1=1 boots the M1 page instead, with demo.css's layer order
// stated first.
const params = new URLSearchParams(window.location.search);
if (params.get("m1")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__m1/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
trap 'rm -f "$TREE/demo/main.demo.ts"; git -C "$TREE" checkout -q -f master; rm -rf "$TREE/demo/__m1"' EXIT
echo "ref $REF @ $(git -C "$TREE" rev-parse --short HEAD)"
cd "$TREE" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --outDir "$TREE/dist-$LABEL" --emptyOutDir --logLevel warn
git -C "$TREE" rev-parse --short HEAD > "$TREE/dist-$LABEL/REF.txt"
echo "built: $TREE/dist-$LABEL"
