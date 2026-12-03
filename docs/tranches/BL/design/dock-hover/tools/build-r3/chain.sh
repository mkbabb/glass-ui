#!/usr/bin/env bash
# chain.sh <a|b|c>: the build seat's round-3 readings of the merge, one guarded call at a time, in order. A refused or
# failed step is logged with its exit and the chain goes on to the next; nothing is retried.
#   a: the dock's unit suites on the merge, the cure's unit file on rc.3, vue-tsc on the merge, the two witness pages
#   b: Chromium: the cure's witnesses, the intent cells, release-10-1-3.spec.ts whole on the merge, its 11.1.4 cell on rc.3
#   c: the same in Playwright WebKit, each step under guarded --exclusive webkit
#   d, e: release-10-1-3.spec.ts in the other three colour and motion combinations (b and c read light with motion),
#   whole on the merge and its 11.1.4 cell on rc.3; d in Chromium, e in WebKit
# c and e took the machine-wide WebKit lock once per step and waited for it again at each; c was stopped while its
# first step waited, and e never ran. webkit-all.sh runs every WebKit step of c and e under one lock instead.
# Trees: trees/merge-r3 (release/11.2.0 at d515ec44b with release/11.1.2 at dc0b47007 merged by merge/resolve.sh, not
# committed) and trees/r3-rc3 (release/11.2.0 at d515ec44b with only the merge's two test files copied in).
set -u
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
S=$H/tools/build-r3
R=$H/readings/build-r3
T=$H/trees
G=$HOME/.claude/guard/guarded
PW=/Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js
STEPS=$R/chain-$1.log
step() { # step <name> <cmd...>
    local name=$1; shift
    echo "[$(date +%H:%M:%S)] start $name" >> "$STEPS"
    "$@" > "$R/$name.log" 2>&1
    local rc=$?
    echo "[$(date +%H:%M:%S)] end $name exit $rc$(grep -m1 -o '\[guarded\] REFUSED.*' "$R/$name.log" | sed 's/^/ /')" >> "$STEPS"
}
in_tree() { # in_tree <tree> <cmd...>: run a command from a tree's top, under set -e
    local tree=$1; shift
    bash -c 'set -e; cd "$0" && echo "tree: $0 ($(git -C "$0" log --oneline -1 | cut -c1-60)); staged or changed: $(git -C "$0" status --short --untracked-files=no | tr "\n" " ")" && exec "$@"' "$tree" "$@"
}
r1013() { # r1013 <engine> <tree name> <port> <label> [grep]
    TREE="$T/$2" PORT="$3" OUT="$T/r3-pw/$1-$4" REPORT="$R/r1013-$1-$4.json" \
        node "$PW" test -c "$H/tools/r1013.config.ts" --project "$1" --workers=1 ${5:+-g "$5"}
}
r1013c() { # r1013c <engine> <tree name> <port> <label> <scheme> <motion> [grep]: the same, in one colour and motion
    TREE="$T/$2" PORT="$3" SCHEME="$5" MOTION="$6" OUT="$T/r3-pw/$1-$4" REPORT="$R/r1013-$1-$4.json" \
        node "$PW" test -c "$S/r1013.config.ts" --project "$1" --workers=1 ${7:+-g "$7"}
}
case "$1" in
a)
    step unit-dock-merge $G --timeout 20 -- bash -c "$(declare -f in_tree); in_tree '$T/merge-r3' npx vitest run --maxWorkers=2 tests/components/custom/dock/"
    step unit-cure-file-rc3 $G --light --timeout 10 -- bash -c "$(declare -f in_tree); in_tree '$T/r3-rc3' npx vitest run --maxWorkers=2 tests/components/custom/dock/GlassDock.persistent-hover.test.ts"
    step vue-tsc-merge $G --timeout 25 -- bash -c "set -e; cd '$T/merge-r3' && for p in tsconfig.src.json tsconfig.json tsconfig.test.json; do echo \"== vue-tsc --noEmit -p \$p\"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p \$p && echo 'exit 0' || echo \"exit \$?\"; done"
    step build-page-rc3 $G --timeout 15 -- "$S/build-witness.sh" "$T/r3-rc3" "$T/r3-page-rc3"
    step build-page-merge $G --timeout 15 -- "$S/build-witness.sh" "$T/merge-r3" "$T/r3-page-merge"
    ;;
b)
    step probe-chromium-cure $G --timeout 40 -- node "$S/probe.mjs" chromium "$R/chromium-cure.json" rest,slow,restSearch,face,crossEF,crossFE,along rc3,merge all
    step probe-chromium-intent $G --timeout 20 -- node "$S/probe-intent.mjs" chromium "$R/chromium-intent.json" scroll,scrollEnd,flick rc3,merge all
    step r1013-chromium-merge $G --timeout 45 -- bash -c "$(declare -f r1013); T='$T' R='$R' H='$H' PW='$PW'; r1013 chromium merge-r3 5311 merge"
    step r1013-chromium-rc3-1114 $G --timeout 20 -- bash -c "$(declare -f r1013); T='$T' R='$R' H='$H' PW='$PW'; r1013 chromium r3-rc3 5312 rc3-1114 11.1.4"
    ;;
c)
    step probe-webkit-cure $G --exclusive webkit --timeout 60 -- node "$S/probe.mjs" webkit "$R/webkit-cure.json" rest,slow,restSearch,face,crossEF,crossFE,along rc3,merge all
    step probe-webkit-intent $G --exclusive webkit --timeout 30 -- node "$S/probe-intent.mjs" webkit "$R/webkit-intent.json" scroll,scrollEnd,flick rc3,merge all
    step r1013-webkit-merge $G --exclusive webkit --timeout 60 -- bash -c "$(declare -f r1013); T='$T' R='$R' H='$H' PW='$PW'; r1013 webkit merge-r3 5313 merge"
    step r1013-webkit-rc3-1114 $G --exclusive webkit --timeout 20 -- bash -c "$(declare -f r1013); T='$T' R='$R' H='$H' PW='$PW'; r1013 webkit r3-rc3 5314 rc3-1114 11.1.4"
    ;;
d)
    for c in "light reduce" "dark no-preference" "dark reduce"; do
        set -- $c; L="$1-$2"
        step r1013-chromium-merge-$L $G --timeout 45 -- bash -c "$(declare -f r1013c); T='$T' R='$R' S='$S' PW='$PW'; r1013c chromium merge-r3 5311 merge-$L $1 $2"
        step r1013-chromium-rc3-1114-$L $G --timeout 20 -- bash -c "$(declare -f r1013c); T='$T' R='$R' S='$S' PW='$PW'; r1013c chromium r3-rc3 5312 rc3-1114-$L $1 $2 11.1.4"
    done
    set -- d
    ;;
e)
    for c in "light reduce" "dark no-preference" "dark reduce"; do
        set -- $c; L="$1-$2"
        step r1013-webkit-merge-$L $G --exclusive webkit --timeout 60 -- bash -c "$(declare -f r1013c); T='$T' R='$R' S='$S' PW='$PW'; r1013c webkit merge-r3 5313 merge-$L $1 $2"
        step r1013-webkit-rc3-1114-$L $G --exclusive webkit --timeout 20 -- bash -c "$(declare -f r1013c); T='$T' R='$R' S='$S' PW='$PW'; r1013c webkit r3-rc3 5314 rc3-1114-$L $1 $2 11.1.4"
    done
    set -- e
    ;;
esac
echo "[$(date +%H:%M:%S)] chain $1 done" >> "$STEPS"
