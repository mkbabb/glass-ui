#!/bin/bash
# patches.sh: cure.patch and the seven rows/ patches from trees/t, checked against the tag's archive.
set -euo pipefail
F="$(cd "$(dirname "$0")/.." && pwd)"; T="$F/trees/t"; B=refs/tags/base
git -C "$T" add -AN . ; d() { git -C "$T" diff --binary "$B" -- "$@"; }
git -C "$T" diff --binary "$B" > "$F/cure.patch"
hunk() { python3 - "$1" "$2" <<'P'
import re,subprocess,sys
t=subprocess.run(["git","-C",sys.argv[2],"diff","refs/tags/base","--","README.md"],capture_output=True,text=True,check=True).stdout
h=re.split(r"(?m)^(?=@@ )",t); print(h[0]+"".join(x for x in h[1:] if sys.argv[1] in x),end="")
P
}
{ d .bundle-ratchet .github CONTRIBUTING.md package.json scripts/data scripts/payload.mjs scripts/surface.mjs scripts/gate-register.mjs scripts/profile-bundle.mjs scripts/regen-spring-tokens.mjs scripts/release.sh scripts/verify-export-types.mjs vite.library.ts docs/tranches/BK tests/gates/gate-register.test.ts tests/public-surface.spec.ts tests/entry-surface.spec.ts tests/scripts; hunk "run payload" "$T"; } > "$F/rows/1-load-gate.patch"
d demo tests/gates/boot-graph.test.ts scripts/server-render.mjs src/composables src/components/aurora src/components/fourier-field src/components/popover src/components/timeline tests/composables tests/demo > "$F/rows/2-server-render.patch"
d MIGRATION.md > "$F/rows/3-migration.patch"
d src/styles/animations.css tests/gates/engine-branch.test.ts > "$F/rows/4-no-chrome-branch.patch"
d src/styles/tokens/scale-paper.css src/styles/tokens/manifest.ts src/styles/utilities > "$F/rows/6-focus-ring-offset.patch"
d src/styles/accessibility.css src/components/toggle-group > "$F/rows/7-forced-colours-edge.patch"
d src/components/_shared tests/components/_shared tests/styles > "$F/rows/8-class-merge.patch"
# The rows, applied in order, are the cure.
I="$(mktemp)"; export GIT_INDEX_FILE="$I"; git -C "$T" read-tree "$B"; git -C "$T" apply --cached --check "$F/cure.patch"
for r in "$F"/rows/*.patch; do git -C "$T" apply --cached "$r"; done; A=$(git -C "$T" write-tree)
git -C "$T" read-tree "$B"; git -C "$T" apply --cached "$F/cure.patch"; C=$(git -C "$T" write-tree); rm -f "$I"
[ "$A" = "$C" ] && echo "rows = cure ($C)"
# The row held for 12.0.0 goes on over them.
git -C "$T" apply --check "$F/rows/held/shadow-card-1200.patch" && echo "held row applies"
