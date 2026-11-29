#!/usr/bin/env bash
# batch.sh <engine> [base]: this round's browser runs for one engine, in sequence, one browser
# at a time, inside one guarded call (WebKit under --exclusive webkit): this round's probe on
# the cure (and on v11.1.1 when `base` is given); its squeeze cell on the overflow patch alone
# and with this patch; its exit cells with phone-scroll's patch beside this one; then round 2's
# probe (cpu, long, reverse, insert) on the cure (and v11.1.1).
set -u
E="$1"; WITH_BASE="${2:-}"
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
R="$HERE/readings"
cd "$REC"
T=c4-cure; [ -n "$WITH_BASE" ] && T=c4-base,c4-cure
node tools/round3/probe.mjs "$E" "$R/probe-$E-cure.json" "$T" > "$R/log-probe-$E-cure.txt" 2>&1; echo "probe exit $?"
node tools/round3/probe.mjs "$E" "$R/squeeze-$E.json" c4-ovf,c4-stack squeeze > "$R/log-squeeze-$E.txt" 2>&1; echo "squeeze exit $?"
node tools/round3/probe.mjs "$E" "$R/exit-ps-$E.json" c4-ps exit,exitreduced,exitlong > "$R/log-exit-ps-$E.txt" 2>&1; echo "exit-ps exit $?"
node tools/round2/probe.mjs "$E" "$R/round2-probe-$E-cure.json" "$T" cpu,long,reverse,insert > "$R/log-round2-$E-cure.txt" 2>&1; echo "round2 exit $?"
