#!/usr/bin/env bash
# build.sh <tree-label>...: for each tree under trees/ (base, cure), copies the page into
# demo/__pr/, wraps the demo entry so ?pr=1 boots the page, builds the demo under the base
# /<label>/ into trees/dist/<label>, and puts the tree's demo back as committed.
#   guarded --timeout 30 -- ./build.sh base cure
source "$(dirname "$0")/lib.sh"
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="$TREES/dist"; mkdir -p "$OUT"
for label in "$@"; do
    P="$TREES/$label"
    [ -d "$P/demo" ] || { echo "no tree $P" >&2; exit 9; }
    restore() { rm -rf "$P/demo/__pr" "$P/demo/main.demo.ts"; t "$P" checkout -q -- demo/main.ts; }
    trap restore EXIT
    rm -rf "$P/demo/__pr"; mkdir -p "$P/demo/__pr"
    cp "$HERE/app/entry.ts" "$HERE/app/Page.vue" "$P/demo/__pr/"
    mv "$P/demo/main.ts" "$P/demo/main.demo.ts"
    cat > "$P/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("pr")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__pr/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
    start=$(date +%s)
    ( cd "$P" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --base "/$label/" --outDir "$OUT/$label" --emptyOutDir --logLevel warn )
    echo "$label @ $(t "$P" rev-parse --short HEAD)" > "$OUT/$label/REF.txt"
    rm -f "$P/demo/main.ts"; mv "$P/demo/main.demo.ts" "$P/demo/main.ts"; rm -rf "$P/demo/__pr"
    trap - EXIT
    echo "built $label in $(( $(date +%s) - start )) s"
done
