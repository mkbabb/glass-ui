#!/usr/bin/env bash
# site.sh setup|today|letter: value.js at val-431 on this lane's packed build, and its own gradient specs.
#   setup   makes trees/site: the archive, a clone of its node_modules, glass from trees/t (library build of the cure)
#   today   runs the specs on the site as it stands
#   letter  writes the letter's strip and its test lines into the site, then runs the same specs
set -euo pipefail
L="$(cd "$(dirname "$0")/.." && pwd)"; T="$L/trees/t"; S="$L/trees/site"; V=~/Programming/value.js
R=~/Programming/.glass-release-1140/node_modules/@mkbabb
E=demo/workbenches/gradient/GradientVisualizer/easing/EasingSpecimenStrip.vue
FILES=("$E" e2e/smoke/views/gradient.spec.ts e2e/smoke/ss8-b22-gradient-specimen.spec.ts)
if [ "$1" = setup ]; then
    [ -d "$S/node_modules" ] || { mkdir -p "$S"; git -C "$V" archive val-431 -- . ':!docs' ':!bench' | tar -x -C "$S"; cp -Rc "$V/.worktrees/val431/node_modules" "$S/node_modules"; }
    M="$S/node_modules/@mkbabb"
    for d in glass-ui keyframes.js fourier; do if [ -d "$M/$d" ]; then rm -r "$M/$d"; fi; done
    mkdir "$M/glass-ui"; cp -Rc "$T/dist" "$T/package.json" "$M/glass-ui/"; cp -RcL "$R/keyframes.js" "$R/fourier" "$M/"
    cd "$S"; node node_modules/vite/bin/vite.js build --mode production --logLevel warn; ls dist/subpaths | head -3; exit
fi
for f in "${FILES[@]}"; do git -C "$V" show "val-431:$f" > "$S/$f"; done
if [ "$1" = letter ]; then python3 -I "$L/tools/letter-apply.py" "$S" "$L/tools/letter/Strip.vue"; fi
cat > "$S/pw.tile.config.ts" <<'C'
import base from "./playwright.config.ts";
// The site's own config, less the built-bundle server its perf project alone uses.
export default { ...base, webServer: [(base.webServer as any[])[0]], projects: base.projects!.filter((p) => p.name === "smoke") };
C
cd "$S"; export VJS_E2E_PORT=8497
node node_modules/@playwright/test/cli.js test --config pw.tile.config.ts --workers=1 --reporter=list views/gradient.spec.ts ss8-b22-gradient-specimen o17-easing-composition
