#!/bin/bash
# matrix-all.sh: every site, one after the other (or the names given).
H="$(cd "$(dirname "$0")" && pwd)"; T="$H/../trees/packed.tgz"; T="$(cd "$(dirname "$T")" && pwd)/packed.tgz"; K="@mkbabb/keyframes.js@6.6.1"; W=" $* "
m() { [ "$W" = "  " ] || [[ "$W" == *" $1 "* ]] || return 0; "$H/matrix.sh" "$@" 2>&1; }
row() { local n="$1" repo="$2" ref="$3" sub="$4"; shift 4; m "$n" "$repo" "$ref" "$sub" "$T" "$@"; }
export WITH="$K"
row atlas atlas u/o95-r12-atlas . "npm run build"
# Its sheet names glass's hashed modules, and its build prints the lines to paste at each release.
export FIX=hassio-paste.mjs
row hassio-master hassio-config master frontend "npm run build" ':!docs' ':!tests'
row hassio-home-w7 hassio-config apx/home-w7 frontend "npm run build" ':!docs' ':!tests'
row hassio-ui-w6 hassio-config apx/ui-w6 frontend "npm run build" ':!docs' ':!tests'
row hassio-core-w1b hassio-config apx/core-w1b frontend "npm run build" ':!docs' ':!tests'
unset FIX
row gaggle-site gaggle site-r-w6 dashboard "npm run build" ':!docs'
row gaggle-tranche-c gaggle tranche-c dashboard "npm run build" ':!docs'
row daraksha daraksha origin/master . "npm run build"
row slides slides npig . "npm run build" ':!docs' ':!tests'
row parkway parkway npig/v3 . "npm run build"
row speedtest speedtest glass-10.1 . "npm run build" ':!docs' ':!audit'
# Its page reads its own package from ../packages/fourier, built first.
P='(cd ../packages/fourier && { [ -d node_modules ] || npm install --ignore-scripts --no-audit --no-fund; } && npm run build) && npm run build'
row fourier fourier-analysis origin/master web "$P"
row fourier-f62g fourier-analysis f62g web "$P"
row keyframes keyframes.js origin/master . "npx vite build --mode gh-pages" ':!docs'
row keyframes-kf662 keyframes.js kf662 . "npx vite build --mode gh-pages" ':!docs'
row value value.js origin/master . "npm run build && npx vite build --mode gh-pages" ':!docs' ':!e2e' ':!bench'
row value-431 value.js val-431 . "npm run build && npx vite build --mode gh-pages" ':!docs' ':!e2e' ':!bench'
# Both refs are written for the next atlas, not on npm: packed from its own newest ref, at its own pins.
export AFTER="$(dirname "$T")/mkbabb-atlas-8.0.0-rc.12.tgz"; export WITH="$K $AFTER"
row sci-grades sci-report u/school-grades-sci dashboards "npm run build" ':!atlas' ':!reports'
row sci-o95 sci-report u/o95-r12-sci dashboards "npm run build" ':!atlas' ':!reports'
unset AFTER; export WITH="$K"
# The wedding's pages only: its two sync steps read the live reply form and the owner's files.
row wedding wedding notes-1223 . "npx vite-ssg build" ':!design'
row wedding-refine wedding refine . "npx vite-ssg build" ':!design'
row gregg gregg WORKTREE . "npx vue-tsc --noEmit && npx vite build"
