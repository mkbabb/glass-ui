#!/usr/bin/env bash
# tail-r5.sh: after chain-r5b.sh ends, the reads left over: the one Chromium touch cell
# the first batch's stop cut short (dropdown:40 at 844x390 on the cured tree); then, in
# WebKit, the root's gutter under a modal Sheet (dbg-gutter.mjs) and where the fine-pointer
# lane stops (dbg-fine-webkit.mjs), each under the guard.
cd "$(dirname "$0")"
until grep -q "chain-r5b end" logs/r5/chain.log 2>/dev/null; do sleep 20; done
cat > logs/r5/tail-chromium.sh <<'INNER'
#!/usr/bin/env bash
set -uo pipefail
cd "$(dirname "$0")/../.."
source ./serve-pair-r5.sh
node probe.mjs chromium 5472 data/r5/touch-chromium-cure-844-dropdown40.json dropdown:40 844x390 > logs/r5/touch-chromium-cure-844-dropdown40.log 2>&1
INNER
chmod +x logs/r5/tail-chromium.sh
~/.claude/guard/guarded --timeout 10 -- ./logs/r5/tail-chromium.sh > logs/r5/tail-chromium.guard.log 2>&1
echo "tail chromium rc=$? $(date +%T)" >> logs/r5/chain.log
cat > logs/r5/tail-webkit.sh <<'INNER'
#!/usr/bin/env bash
set -uo pipefail
cd "$(dirname "$0")/../.."
source ./serve-pair-r5.sh
node dbg-gutter.mjs 5471 webkit > logs/r5/gutter-webkit-plain.log 2>&1
node dbg-gutter.mjs 5472 webkit > logs/r5/gutter-webkit-cure.log 2>&1
node dbg-fine-webkit.mjs 5471 > logs/r5/fine-webkit-dbg-plain.log 2>&1
node dbg-fine-webkit.mjs 5472 > logs/r5/fine-webkit-dbg-cure.log 2>&1
INNER
chmod +x logs/r5/tail-webkit.sh
~/.claude/guard/guarded --exclusive webkit --timeout 15 -- ./logs/r5/tail-webkit.sh > logs/r5/tail-webkit.guard.log 2>&1
echo "tail webkit rc=$? $(date +%T)" >> logs/r5/chain.log
