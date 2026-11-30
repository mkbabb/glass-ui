#!/usr/bin/env bash
# build.sh <rev:label>...: in trees/r2, for each pair checks <rev> out, copies the
# round-2 page into demo/__pt/, wraps the demo entry so ?pt=1 boots the page, builds the
# demo under the base /<label>/ into trees/r2-dist/<label>, and puts the tree back on
# `chain`. Run under the guard: guarded --timeout 30 -- ./build.sh base:base chain:chain
source "$(dirname "$0")/lib.sh"
HERE="$(cd "$(dirname "$0")" && pwd)"
P="$TREES/r2"; OUT="$TREES/r2-dist"
mkdir -p "$OUT"
restore() { rm -rf "$P/demo/__pt" "$P/demo/main.demo.ts"; t "$P" checkout -q -f chain; }
trap restore EXIT
for pair in "$@"; do
    rev="${pair%%:*}"; label="${pair##*:}"
    t "$P" checkout -q -f "$rev"
    rm -rf "$P/demo/__pt"; mkdir -p "$P/demo/__pt"
    cp "$HERE/../app/entry.ts" "$P/demo/__pt/entry.ts"
    cp "$HERE/app/Page.vue" "$P/demo/__pt/Page.vue"
    mv "$P/demo/main.ts" "$P/demo/main.demo.ts"
    cat > "$P/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("pt")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__pt/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
    start=$(date +%s)
    ( cd "$P" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --base "/$label/" --outDir "$OUT/$label" --emptyOutDir --logLevel warn )
    echo "$rev @ $(t "$P" rev-parse --short HEAD)" > "$OUT/$label/REF.txt"
    rm -f "$P/demo/main.ts"; mv "$P/demo/main.demo.ts" "$P/demo/main.ts"; rm -rf "$P/demo/__pt"
    echo "built $label ($rev) in $(( $(date +%s) - start )) s"
done
