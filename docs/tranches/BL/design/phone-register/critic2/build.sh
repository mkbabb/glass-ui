#!/usr/bin/env bash
# build.sh <tree>...: for each of the round 2 critic's trees (critic2-base, critic2-cure), copies the
# critic page into demo/__c/, wraps the demo entry so ?c=1 boots it, builds the demo under
# /<tree>/ into trees/critic2-dist/<tree>, and puts the tree's demo back as committed.
#   guarded --timeout 20 -- ./build.sh critic2-base critic2-cure
set -euo pipefail
PR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register"
HERE="$PR/critic2"
OUT="$PR/trees/critic2-dist"; mkdir -p "$OUT"
for label in "$@"; do
    case "$label" in critic2-base|critic2-cure) ;; *) echo "refused: $label" >&2; exit 9 ;; esac
    P="$PR/trees/$label"
    [ -d "$P/.git" ] && [ "$(git -C "$P" rev-parse --show-toplevel)" = "$P" ] || { echo "refused: $P is not its own root" >&2; exit 9; }
    mkdir -p "$P/demo/__c"
    cp "$HERE/app/entry.ts" "$HERE/app/Page.vue" "$P/demo/__c/"
    mv "$P/demo/main.ts" "$P/demo/main.demo.ts"
    cat > "$P/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("c")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__c/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
    start=$(date +%s)
    ( cd "$P" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --base "/$label/" --outDir "$OUT/$label" --emptyOutDir --logLevel warn ) || status=$?
    rm -f "$P/demo/main.ts"; mv "$P/demo/main.demo.ts" "$P/demo/main.ts"
    rm -f "$P/demo/__c/entry.ts" "$P/demo/__c/Page.vue"; rmdir "$P/demo/__c"
    git -C "$P" status --porcelain demo | head -3
    [ "${status:-0}" = 0 ] || exit "$status"
    echo "built $label in $(( $(date +%s) - start )) s"
done
