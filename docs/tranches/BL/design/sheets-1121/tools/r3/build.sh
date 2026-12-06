#!/usr/bin/env bash
# build.sh <labels,comma>: builds tools/r3/app from trees/k2 at each branch into
# trees/k2-dist/<label> under /<label>/. The demo entry is wrapped for the build and put back;
# the tree ends on rel.
#   guarded --timeout 20 -- bash tools/r3/build.sh rel,handover,h3,cure3
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/r3/lib.sh
mkdir -p "$DIST"
finish() { rm -rf "$T/demo/__c"; [ -f "$T/demo/main.demo.ts" ] && mv -f "$T/demo/main.demo.ts" "$T/demo/main.ts"; s "$T" checkout -q -f rel; s "$T" status --short | head -3; }
trap finish EXIT
for label in ${1//,/ }; do
    [ -z "$(s "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
    s "$T" checkout -q "$label"
    mkdir -p "$T/demo/__c"
    cp "$R3/app/entry.ts" "$R3/app/Page.vue" "$T/demo/__c/"
    mv "$T/demo/main.ts" "$T/demo/main.demo.ts"
    cat > "$T/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("c")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__c/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
    start=$(date +%s)
    ( cd "$T" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --base "/$label/" --outDir "$DIST/$label" --emptyOutDir --logLevel warn ) 2>&1 | { grep -v "IMPORT_IS_UNDEFINED\|didn't resolve at build time\|^\s*$" || true; } | tail -5
    rm -f "$T/demo/main.ts"; mv "$T/demo/main.demo.ts" "$T/demo/main.ts"; rm -rf "$T/demo/__c"
    # The build carries its branch's code: the hand-over's engine reads the cap from layout.
    marks="$( { grep -l 'getBoundingClientRect()\[' "$DIST/$label"/assets/*.js 2>/dev/null || true; } | wc -l | tr -d ' ')"
    echo "built $label (tree $(s "$T" rev-parse --short=12 "$label^{tree}")) in $(( $(date +%s) - start )) s; files with the layout read: $marks"
done
