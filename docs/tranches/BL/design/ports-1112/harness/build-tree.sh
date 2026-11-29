#!/usr/bin/env bash
# build-tree.sh <ref> <label>: checks <ref> out in trees/head, copies the ports page (app/)
# into demo/__pt/, wraps the demo entry so /?pt=1 boots the page and every other URL boots
# the demo unchanged, builds the demo into trees/head/dist-<label>, then puts the tree back
# on master. The demo builds from src/ through the @glass alias.
# Run under the guard:  ~/.claude/guard/guarded --timeout 20 -- ./build-tree.sh <ref> <label>
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "${TREE:-$HERE/../trees/head}"; pwd)"
REF="$1"; LABEL="$2"
cd "$TREE"
git checkout -q -f "$REF"
rm -rf demo/__pt
mkdir -p demo/__pt
cp -R "$HERE/app/." demo/__pt/
mv demo/main.ts demo/main.demo.ts
cat > demo/main.ts <<'EOT'
// ports wrapper (docs/tranches/BL/design/ports-1112/harness/build-tree.sh). The demo's own
// entry is main.demo.ts, unchanged; ?pt=1 boots the ports page instead, with demo.css's
// own layer order stated first.
const params = new URLSearchParams(window.location.search);
if (params.get("pt")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__pt/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
trap 'cd "$TREE"; rm -f demo/main.demo.ts; git checkout -q -f master; rm -rf demo/__pt' EXIT
echo "ref $REF @ $(git rev-parse --short HEAD)" 
node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --outDir "$TREE/dist-$LABEL" --emptyOutDir --logLevel warn
git rev-parse --short HEAD > "$TREE/dist-$LABEL/REF.txt"
echo "built: $TREE/dist-$LABEL"
