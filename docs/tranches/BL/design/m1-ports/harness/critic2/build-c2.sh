#!/usr/bin/env bash
# build-c2.sh <ref> <label>: critic round 2 (resumed 2026-12-02). Checks <ref> out in
# trees/c2, copies the builder's two pages (../app as ?m1=1, ../r2/app as ?r2=1), critic
# round 1's page (../critic/app as ?crit=1) and this round's (app/ as ?c2=1) into demo/,
# wraps the demo entry so those params boot them and every other URL boots the demo as it
# is, builds into trees/c2/dist-<label>, then puts the tree back on its base branch.
# Run under the guard:  ~/.claude/guard/guarded --timeout 20 -- ./build-c2.sh <ref> <label>
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$HERE/../../trees/c2" && pwd)"
REF="$1"; LABEL="$2"
[ -d "$TREE/.git" ] || { echo "no tree at $TREE" >&2; exit 2; }
git -C "$TREE" checkout -q -f "$REF"
for d in __m1 __r2 __crit __c2; do rm -rf "$TREE/demo/$d"; mkdir -p "$TREE/demo/$d"; done
cp -R "$HERE/../app/." "$TREE/demo/__m1/"
cp -R "$HERE/../r2/app/." "$TREE/demo/__r2/"
cp -R "$HERE/../critic/app/." "$TREE/demo/__crit/"
cp -R "$HERE/app/." "$TREE/demo/__c2/"
mv "$TREE/demo/main.ts" "$TREE/demo/main.demo.ts"
cat > "$TREE/demo/main.ts" <<'EOT'
// Critic round 2 wrapper (design/m1-ports/harness/critic2/build-c2.sh). ?m1=1, ?r2=1,
// ?crit=1 and ?c2=1 boot the probe pages; every other URL boots main.demo.ts unchanged.
// One arrow per page, so each dynamic import keeps its own preload list and loads its own
// page's stylesheet (a chained if/else was folded into one import with m1's list only).
const params = new URLSearchParams(window.location.search);
const pages: Record<string, () => Promise<{ boot: () => Promise<void> }>> = {
    c2: () => import("./__c2/entry"),
    crit: () => import("./__crit/entry"),
    r2: () => import("./__r2/entry"),
    m1: () => import("./__m1/entry"),
};
const which = Object.keys(pages).find((k) => params.get(k));
if (which) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void pages[which]!().then((m) => m.boot());
} else void import("./main.demo");
EOT
trap 'rm -f "$TREE/demo/main.demo.ts"; git -C "$TREE" checkout -q -f base; rm -rf "$TREE/demo/__m1" "$TREE/demo/__r2" "$TREE/demo/__crit" "$TREE/demo/__c2"' EXIT
echo "ref $REF @ $(git -C "$TREE" rev-parse --short HEAD)"
cd "$TREE" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --outDir "$TREE/dist-$LABEL" --emptyOutDir --logLevel warn
git -C "$TREE" rev-parse --short HEAD > "$TREE/dist-$LABEL/REF.txt"
echo "built: $TREE/dist-$LABEL"
