#!/bin/bash
# onahead.sh: branch `onahead` is this lane (branch master, ten commits on 4684008) merged over the lanes ahead (branch `ahead`), its
# rules in `components.glass`, and its meetings settled by settle.py. Writes cure-on-ahead.patch.
set -euo pipefail
trap 'ln -sfn /Users/mkbabb/Programming/.glass-release-1140/node_modules "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/material-1200/trees/t/node_modules"' EXIT
M=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/material-1200; T=$M/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]; [ -z "$(git -C "$T" status --porcelain)" ]
gt() { git -C "$T" -c user.name=t -c user.email=t@t "$@"; }
glass() { # a commit of <branch>'s tree in the new layer, the liquid fill's sheet where paths-1200 put it, child of [parent]
    gt checkout -q --detach "$1"; python3 "$M/witness/layer.py" "$T"
    mkdir -p "$T/src/components/progress"; mv "$T/src/styles/glass/liquid-fill.css" "$T/src/components/progress/liquid-fill.css"; gt add -A
    local tree; tree=$(gt write-tree); gt reset -q --hard; gt commit-tree "$tree" ${2:+-p "$2"} -m "$1, its rules in components.glass"; }
B=$(glass 4684008); C=$(glass master "$B")
gt checkout -q -B onahead ahead
gt merge-tree --write-tree --merge-base="$B" ahead "$C" > "$T/.git/merge.log" || true
grep -E '^CONFLICT' "$T/.git/merge.log" | cut -c1-150 || true
gt read-tree -u --reset "$(head -1 "$T/.git/merge.log")"
if [ "${1:-}" = look ]; then exit 0; fi
python3 "$M/witness/settle.py" "$T" lane
if grep -rlE '^(<<<<<<<|>>>>>>>)' "$T/src" "$T/tests" "$T/tests-visual" "$T/scripts" "$T/demo" "$T"/*.ts "$T"/*.md "$T/package.json" "$T/.published-roster"; then echo "markers left in the files above"; exit 1; fi
gt add -A; gt commit -qm "material-1200 on the lanes ahead"
gt diff ahead onahead > "$M/cure-on-ahead.patch"; wc -c "$M/cure-on-ahead.patch"
