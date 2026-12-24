#!/bin/bash
# matrix.sh <name> <repo> <ref|WORKTREE> <subdir> <tarball> <build command> [archive excludes...]
# One site in its own copy: installed and built at its own pins, then on the tarball. The copy stays:
# the permission check refuses its deletion, so ROOT.md lists it.
set -uo pipefail
N="$1" R="$HOME/Programming/$2" REF="$3" SUB="$4" TGZ="$5" CMD="$6"; shift 6
H="$(cd "$(dirname "$0")" && pwd)"; C="$H/../trees/site/$N"; L="$H/../readings/matrix/$N"; G="$HOME/.claude/guard/guarded"
# A copy that stands from an earlier tarball, at the same ref: only the swap and the second build run again.
AGAIN=; [ -e "$C" ] && AGAIN=1
mkdir -p "$C" "$H/../readings/matrix"
if [ -n "$AGAIN" ]; then cp "$L.txt" "$L.was"; elif [ "$REF" = WORKTREE ]; then rsync -a --exclude node_modules --exclude dist --exclude .git "$R/" "$C/"; HEAD="working tree"
else git -C "$R" archive "$REF" -- . "$@" | tar -x -C "$C" || exit 3; HEAD="$REF $(git -C "$R" log -1 --format=%h "$REF")"; fi
cd "$C/$SUB" || exit 4
[ -z "$AGAIN" ] && [ -n "${PRE:-}" ] && bash -c "$PRE"
pin=$(node -p 'const p=require("./package.json");({...p.dependencies,...p.devDependencies,...p.peerDependencies})["@mkbabb/glass-ui"]')
ver() { node -p "try{JSON.parse(require('fs').readFileSync('node_modules/$1/package.json')).version}catch{'-'}"; }
build() { local t=$SECONDS; "$G" --timeout 20 -- bash -c "$CMD" > "$L-$1.log" 2>&1; local rc=$?; echo "$1 exit $rc $((SECONDS - t))s | glass $(ver @mkbabb/glass-ui) kf $(ver @mkbabb/keyframes.js) value $(ver @mkbabb/value.js) reka $(ver reka-ui) vue $(ver vue)"; }
{
  if [ -n "$AGAIN" ]; then sed '/^swap exit/,$d' "$L.was"; else
    echo "$N | $HEAD | pin $pin | $CMD"
    WHERE=.; [ -f package-lock.json ] || { [ -f ../package-lock.json ] && WHERE=..; }
    (cd $WHERE && npm ci --ignore-scripts --prefer-offline --no-audit --no-fund) > "$L-install.log" 2>&1; rc=$?
    # A lock file its package.json has moved past: resolved again, in the copy.
    [ $rc -ne 0 ] && { (cd $WHERE && npm install --ignore-scripts --prefer-offline --no-audit --no-fund) >> "$L-install.log" 2>&1; rc="$? (its lock file is behind its package.json)"; }
    echo "install exit $rc"
    [ -n "${AFTER:-}" ] && { npm install --ignore-scripts --prefer-offline --no-audit --no-fund --no-save $AFTER >> "$L-install.log" 2>&1; echo "and $(basename $AFTER) exit $?"; }
    build pinned
  fi
    npm install --ignore-scripts --prefer-offline --no-audit --no-fund --no-save "$TGZ" ${WITH:-} > "$L-swap.log" 2>&1; echo "swap exit $? ${WITH:+with $WITH}"
    [ -n "${FIX:-}" ] && "$G" --timeout 20 -- node "$H/$FIX" 2>/dev/null | sed 's/^/its own step: /'
    build packed
    find node_modules -path '*@mkbabb/glass-ui/package.json' -not -path '*/dist/*' 2>/dev/null | sed 's/^/copies: /'
} | tee "$L.txt"
