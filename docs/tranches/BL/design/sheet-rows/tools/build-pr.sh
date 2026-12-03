#!/usr/bin/env bash
# build-pr.sh: builds the phone-register round 3 critic's page (phone-register/critic3/app)
# from trees/pr at three commits: pr-base (rc.3), pr-r3 (round 3's cure.patch) and pr-r4
# (round 4), each into trees/dist-pr/<label> under /<label>/. The tree's demo entry is
# wrapped for the build and put back, and the tree ends on master as committed.
#   guarded --timeout 30 -- tools/build-pr.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/pr"; APP="$BL/design/phone-register/critic3/app"; OUT="$TREES/dist-pr"
mkdir -p "$OUT"
at() { case "$1" in pr-base) echo ac77721 ;; pr-r3) echo 79aca46 ;; pr-r4) echo b26a7e1 ;; esac; }
finish() { rm -rf "$P/demo/__c"; [ -f "$P/demo/main.demo.ts" ] && mv -f "$P/demo/main.demo.ts" "$P/demo/main.ts"; t "$P" checkout -q master; t "$P" status --short | head -3; }
trap finish EXIT
for label in pr-base pr-r3 pr-r4; do
    [ -z "$(t "$P" status --porcelain)" ] || { echo "refused: $P is not clean" >&2; exit 9; }
    t "$P" checkout -q "$(at "$label")"
    mkdir -p "$P/demo/__c"
    cp "$APP/entry.ts" "$APP/Page.vue" "$P/demo/__c/"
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
    ( cd "$P" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --base "/$label/" --outDir "$OUT/$label" --emptyOutDir --logLevel warn ) 2>&1 | grep -v "IMPORT_IS_UNDEFINED\|^\s*$" | tail -3
    rm -f "$P/demo/main.ts"; mv "$P/demo/main.demo.ts" "$P/demo/main.ts"; rm -rf "$P/demo/__c"
    echo "built $label at $(at "$label") in $(( $(date +%s) - start )) s"
done
