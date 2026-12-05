#!/usr/bin/env bash
# build.sh <label>...: builds tools/critic-r2/app into trees/critic-r2-dist/<label> (base /<label>/)
# from trees/critic-r2-<label>, the tree's demo entry wrapped so ?c= loads the page. Each tree is
# put back with git -C <tree> and checked clean after. (After the build seat's tools/r2/build.sh.)
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-relay-1204
OUT="$LANE/trees/critic-r2-dist"; mkdir -p "$OUT"
for label in "$@"; do
    T="$LANE/trees/critic-r2-$label"
    [ -d "$T/.git" ] || { echo "no tree: $T" >&2; exit 9; }
    [ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
    mkdir -p "$T/demo/__c"
    cp "$LANE/tools/critic-r2/app/entry.ts" "$LANE/tools/critic-r2/app/Page.vue" "$T/demo/__c/"
    cat > "$T/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("c")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__c/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
    git -C "$T" show HEAD:demo/main.ts > "$T/demo/main.demo.ts"
    start=$(date +%s)
    ( cd "$T" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --base "/$label/" --outDir "$OUT/$label" --emptyOutDir --logLevel warn ) 2>&1 | { grep -v "IMPORT_IS_UNDEFINED\|didn't resolve at build time\|^\s*$" || true; } | tail -5
    git -C "$T" checkout -q -- demo/main.ts
    git -C "$T" clean -fdq -- demo/__c demo/main.demo.ts
    echo "built $label at $(git -C "$T" log --oneline -1 | cut -c1-60) in $(( $(date +%s) - start )) s; clean: $([ -z "$(git -C "$T" status --porcelain)" ] && echo yes || echo NO)"
done
