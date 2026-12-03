#!/usr/bin/env bash
# build.sh (round 3) <tree> <rev:label>...: in trees/<tree>, for each pair checks <rev> out, copies
# the round-3 page into demo/__pt/, wraps the demo entry so ?pt=1 boots the page, and
# builds the demo under the base /<label>/ into trees/dist-r3/<label>. The build reads a
# wrapper config (.pt-vite.config.ts, untracked) that merges the demo-dist config with a
# cacheDir inside this tree, so no other server's node_modules/.vite is read or written.
# The tree is put back on `chain`. Run under the guard:
#   guarded --timeout 30 -- ./build.sh h4 base:h4-base chain:h4-chain
source "$(dirname "$0")/lib.sh"
HERE="$(cd "$(dirname "$0")" && pwd)"
P="$TREES/$1"; shift
OUT="$TREES/dist-r3"
mkdir -p "$OUT"
cat > "$P/.pt-vite.config.ts" <<'EOT'
import { mergeConfig, type UserConfig } from "vite";
import base from "./demo/vite.demo-dist.config";
const own: UserConfig = { cacheDir: ".vite-cache", optimizeDeps: { entries: ["index.html"] } };
export default typeof base === "function"
    ? (env: Parameters<typeof base>[0]) => mergeConfig(base(env), own)
    : mergeConfig(base, own);
EOT
grep -q '^.pt-vite.config.ts$' "$P/.git/info/exclude" || printf '.pt-vite.config.ts\n' >> "$P/.git/info/exclude"
restore() { rm -rf "$P/demo/__pt"; [ -f "$P/demo/main.demo.ts" ] && mv -f "$P/demo/main.demo.ts" "$P/demo/main.ts"; t "$P" checkout -q -f chain; }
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
    ( cd "$P" && node node_modules/vite/bin/vite.js build --config .pt-vite.config.ts --base "/$label/" --outDir "$OUT/$label" --emptyOutDir --logLevel warn )
    echo "$rev @ $(t "$P" rev-parse --short HEAD) in trees/$(basename "$P")" > "$OUT/$label/REF.txt"
    rm -f "$P/demo/main.ts"; mv "$P/demo/main.demo.ts" "$P/demo/main.ts"; rm -rf "$P/demo/__pt"
    echo "built $label ($rev) in $(( $(date +%s) - start )) s"
done
