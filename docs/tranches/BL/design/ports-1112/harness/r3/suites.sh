#!/usr/bin/env bash
# suites.sh <h4|rc3>: in trees/<tree>u (fetched from its tree), the related suites on the
# head's base and on its chain, one light guarded vitest run each (--maxWorkers=2), then
# vue-tsc on the chain's src. Logs into record/r3/.
source "$(dirname "$0")/lib.sh"
set +e +o pipefail
TREE="$1"; U="$TREES/${TREE}u"; OUT="$R2/record/r3"
DIRS="tests/styles tests/components/select tests/components/command tests/components/dock tests/components/pager-dots tests/components/carousel tests/components/sheet tests/components/custom/dock tests/components/custom/aurora tests/components/custom/tabs tests/components/accordion tests/components/collapsible tests/components/slider tests/components/ui/slider tests/components/chip tests/components/toggle-group tests/components/ui/toggle-group tests/components/configurator tests/composables/motion"
t "$U" fetch -q origin '+refs/heads/*:refs/remotes/origin/*'
for ref in ${REFS:-base chain}; do  # REFS=chain re-reads the chain alone
    t "$U" checkout -q -f --detach "origin/$ref"; t "$U" clean -qfd
    ~/.claude/guard/guarded --light --timeout 15 -- bash -c "cd '$U' && node node_modules/vitest/vitest.mjs run $DIRS --maxWorkers=2 --reporter=dot" > "$OUT/related-$TREE-$ref.log" 2>&1
    echo "$TREE $ref: exit $? $(sed 's/\x1b\[[0-9;]*m//g' "$OUT/related-$TREE-$ref.log" | grep -E '^\s*(Test Files|Tests) ' | tr -s ' ' | tr '\n' ';')"
done
t "$U" checkout -q -f --detach origin/chain; t "$U" clean -qfd
~/.claude/guard/guarded --light --timeout 10 -- bash -c "cd '$U' && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit --project tsconfig.src.json" > "$OUT/tsc-$TREE-chain.log" 2>&1
echo "$TREE chain vue-tsc: exit $? ($(grep -c 'error TS' "$OUT/tsc-$TREE-chain.log") errors)"
