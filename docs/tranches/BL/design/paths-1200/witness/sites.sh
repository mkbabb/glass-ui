#!/bin/bash
# Each site at its newest ref, its lines changed as its letter says, on this package. sites.sh [names]
# The copies are upkeep-minor's; a copy's source is refreshed inside it.
set -uo pipefail
H="$(cd "$(dirname "$0")" && pwd)"; S="$(cd "$H/../../upkeep-minor/trees/site" && pwd)"; U="$(cd "$H/../../upkeep-minor/trees" && pwd)"; O="$H/../readings/sites"; TGZ="$(cd "$H/../trees" && pwd)/packed.tgz"; GUARD="$HOME/.claude/guard/guarded"; P="$HOME/Programming"; W=" $* "; TAG=cure
# BASE=1: the site as it stands, on the package this lane starts from.
[ -n "${BASE:-}" ] && { O="$H/../readings/sites-base"; TGZ="$U/packed.tgz"; TAG=base; }
mkdir -p "$O" "$H/../trees/out"
# INNER=1: called inside one guarded run that holds every build, one after another.
run() { if [ -n "${INNER:-}" ]; then bash -c "$1"; else "$GUARD" --timeout 20 -- bash -c "$1"; fi; }
KF="@mkbabb/keyframes.js@6.6.1"
site() { local n="$1" r="$2" ref="$3" sub="$4" cmd="$5" with="${6:-}"; [ "$W" = "  " ] || [[ "$W" == *" $n "* ]] || return 0
  local C="$S/$n" at; [ -d "$C" ] || { echo "$n: no copy"; return; }
  if [ "$ref" = WORKTREE ]; then rsync -a --exclude node_modules --exclude dist --exclude .git --exclude docs "$P/$r/" "$C/"; at="working tree"; else git -C "$P/$r" archive "$ref" -- . ':!docs' ':!audit' ':!reports' | tar -x -C "$C" ${7:-} || return; at="$(git -C "$P/$r" log -1 --format=%h "$ref")"; fi
  { echo "$n | $r $ref $at | $cmd"; [ $TAG = cure ] && node "$H/site-lines.mjs" "$n" "$C"
    (cd "$C/$sub" && npm install --ignore-scripts --prefer-offline --no-audit --no-fund --no-save "$TGZ" $KF $with) > "$O/$n-install.log" 2>&1; echo "install exit $?"
    local t=$SECONDS; (cd "$C/$sub" && run "$cmd") > "$O/$n-build.log" 2>&1; echo "build exit $? $((SECONDS - t))s"
    grep -vE "guarded" "$O/$n-build.log" | grep -iE "component-styles|could not resolve|can't resolve|failed to resolve|didn't resolve|not exported|UNRESOLVED|error TS" | sort -u | head -5
    for d in dist/gh-pages dist ../dist-ob11; do { [ -f "$C/$sub/$d/index.html" ] || ls "$C/$sub/$d"/glass-ha.*.js > /dev/null 2>&1; } && { [ -e "$H/../trees/out/$n-$TAG${RUN:-}" ] || cp -c -R "$C/$sub/$d" "$H/../trees/out/$n-$TAG${RUN:-}"; break; }; done
    local R="$C/$sub"; [ "$sub" = dashboards ] && R="$C"; [ $TAG = cure ] && node "$H/site-css.mjs" "$R" "$n"; } 2>&1 | tee "$O/$n.txt"; }
row() { site "$@"; }
row atlas atlas u/o95-r12-atlas . "npm run build"
row hassio-master hassio-config master frontend "npm run build"
row gaggle-site gaggle site-r-w6 dashboard "npm run build"
row gaggle-tranche-c gaggle tranche-c dashboard "npm run build"
row daraksha daraksha origin/master . "npm run build"
row slides slides npig . "npm run build"
row parkway parkway npig/v3 . "npm run build"
row speedtest speedtest glass-10.1 . "npm run build"
L='(cd ../packages/fourier && { [ -d node_modules ] || npm install --ignore-scripts --no-audit --no-fund; } && npm run build) && npm run build'
row fourier fourier-analysis origin/master web "$L"
row fourier-f62g fourier-analysis f62g web "$L"
row keyframes keyframes.js origin/master . "npx vite build --mode gh-pages"
row keyframes-kf662 keyframes.js kf662 . "npx vite build --mode gh-pages"
row value value.js origin/master . "npm run build && npx vite build --mode gh-pages"
row value-431 value.js val-431 . "npm run build && npx vite build --mode gh-pages"
A="$U/mkbabb-atlas-8.0.0-rc.12.tgz"; [ -z "${BASE:-}" ] && [ -f "$H/../trees/atlas.tgz" ] && A="$H/../trees/atlas.tgz"
row sci-grades sci-report u/school-grades-sci dashboards "npm run build" "$A"
row sci-o95 sci-report u/o95-r12-sci dashboards "npm run build" "$A"
row wedding wedding notes-1223 . "npx vite-ssg build && npx vite build -c vite.admin.config.ts"
row wedding-refine wedding refine . "npx vite-ssg build && npx vite build -c vite.admin.config.ts"
row gregg gregg WORKTREE . "npx vue-tsc --noEmit && npx vite build"
