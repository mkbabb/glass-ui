#!/usr/bin/env bash
# build.sh <ref> <label> [...]: branch h-<label> of trees/t is <ref> with the harness page committed on it; its demo is built
# into trees/dist-<label>, which must not exist yet. Nothing is deleted. Run under the guard:
# ~/.claude/guard/guarded --timeout 30 -- tools/build.sh base base master cure
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200; T=$S/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
gt() { git -C "$T" -c user.name=seat -c user.email=seat@local "$@"; }
[ -z "$(gt status --porcelain)" ]
while [ $# -ge 2 ]; do
    [ ! -e "$S/trees/dist-$2" ]
    gt checkout -q -B "h-$2" "$1"
    mkdir -p "$T/demo/__corners"; cp "$S/tools/harness/"* "$T/demo/__corners/"
    cp "$T/demo/main.ts" "$T/demo/main.demo.ts"
    echo 'export const demo = true;' >> "$T/demo/main.demo.ts" # read below, or the build shakes the demo out
    cat > "$T/demo/main.ts" <<'TS'
import "./demo.css";
const params = new URLSearchParams(window.location.search);
// As the demo's own main does: the page's sheet goes to the head before any part's sheet comes.
const sheet = document.querySelector('body > link[rel="stylesheet"]');
const styled = new Promise<void>((r) => { if (!sheet) return r(); sheet.addEventListener("load", () => r(), { once: true }); document.head.append(sheet); });
if (params.get("c")) void styled.then(() => import("./__corners/entry")).then((m) => m.boot(params));
else void import("./main.demo").then((m) => document.documentElement.toggleAttribute("data-demo", m.demo));
TS
    gt add -A; gt commit -qm "harness on $1"
    ( cd "$T" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --logLevel warn )
    mv "$T/dist-demo" "$S/trees/dist-$2"
    echo "built $1 ($(gt rev-parse --short "$1")) -> trees/dist-$2 $(du -sh "$S/trees/dist-$2" | cut -f1)"
    shift 2
done
gt checkout -q master; gt status --short
