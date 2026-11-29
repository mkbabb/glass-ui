#!/usr/bin/env bash
# build.sh <ref:label>...: the critic's builds. For each pair, checks <ref> out in
# trees/critic-r1, copies this folder's app/ (the ports page plus the critic's three
# scenarios) into demo/__pt/, wraps the demo entry as harness/build-tree.sh does, builds
# the demo to trees/critic-r1/dist-<label>, and puts the tree back on master.
# Run under the guard:  guarded --timeout 20 -- ./build.sh master:c1tip early5:c1e5
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$HERE/../../trees/critic-r1"; pwd)"
cd "$TREE"
trap 'cd "$TREE"; rm -f demo/main.demo.ts; git checkout -q -f master; rm -rf demo/__pt' EXIT
for pair in "$@"; do
    REF="${pair%%:*}"; LABEL="${pair##*:}"
    git checkout -q -f "$REF"
    rm -rf demo/__pt; mkdir -p demo/__pt
    cp -R "$HERE/app/." demo/__pt/
    mv demo/main.ts demo/main.demo.ts
    cat > demo/main.ts <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("pt")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__pt/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
    node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --outDir "$TREE/dist-$LABEL" --emptyOutDir --logLevel warn
    git rev-parse --short HEAD > "$TREE/dist-$LABEL/REF.txt"
    echo "built $LABEL from $REF @ $(cat "$TREE/dist-$LABEL/REF.txt")"
    rm -f demo/main.ts; mv demo/main.demo.ts demo/main.ts; rm -rf demo/__pt
done
