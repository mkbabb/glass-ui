#!/usr/bin/env bash
# combine-r7.sh <cure.patch>: round 5's application checks, no browser. Each check is a
# plain directory under trees/ (a `git archive` of a branch less docs/ and tests/docs/),
# patched with `patch -p1 -F0` (no fuzz), and its log in logs/r7/combine/.
#   a1111  release/11.1.1 at its head, the cure alone
#   a1112  release/11.1.2 at its head (the colour-mix, atlas-rows and overflow commits and
#          the ci commit over 11.1.1), the cure on top
#   lane-<name>-ab / -ba  release/11.1.1, the cure then the lane's current patch, and the
#          reverse, for each lane patch given in LANES (name=path)
# Prints, per check, every hunk's line and any offset or rejection.
set -uo pipefail
cd "$(dirname "$0")"
P="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
T="$(cd .. && pwd)/trees"
L=logs/r7/combine
mkdir -p "$L"
GU=/Users/mkbabb/Programming/glass-ui
fresh() { rm -rf "$T/$1"; mkdir -p "$T/$1"; git -C "$GU" archive "$2" -- . ':(exclude)docs' ':(exclude)tests/docs' | tar -x -C "$T/$1"; ln -s "$GU/node_modules" "$T/$1/node_modules"; }
apply() { (cd "$T/$1" && patch -p1 -F0 --verbose < "$2") > "$L/$1-$3.log" 2>&1; echo "$1 $3 rc=$? $(grep -c -i 'hunk #[0-9]* failed' "$L/$1-$3.log") failed, $(grep -c 'offset' "$L/$1-$3.log") offset, $(grep -c 'No file found' "$L/$1-$3.log") missing"; }
fresh a1111 release/11.1.1; apply a1111 "$P" cure
fresh a1112 release/11.1.2; apply a1112 "$P" cure
for pair in ${LANES:-}; do
    name="${pair%%=*}"; lp="${pair#*=}"
    fresh "lane-$name-ab" release/11.1.1; apply "lane-$name-ab" "$P" 1-cure; apply "lane-$name-ab" "$lp" 2-$name
    fresh "lane-$name-ba" release/11.1.1; apply "lane-$name-ba" "$lp" 1-$name; apply "lane-$name-ba" "$P" 2-cure
    if diff -rq -x '*.orig' -x '*.rej' -x node_modules "$T/lane-$name-ab" "$T/lane-$name-ba" > "$L/lane-$name-orders.diff" 2>&1; then echo "lane-$name: both orders give the same tree"; else echo "lane-$name: the orders differ (see $L/lane-$name-orders.diff)"; fi
done
