#!/usr/bin/env bash
# chain-r7c.sh: round 5's runs on the final source after the fix that keeps the slide to
# detented sheets (chain-r7b.sh read its Chromium frames, stall, video and rtl lanes on
# the build before it). One guarded run after another; a step the guard refuses or stops
# is logged and the chain goes on; nothing is retried.
cd "$(dirname "$0")"
G=~/.claude/guard/guarded
L=logs/r7/chain-c.log
step() { local name="$1"; shift; echo "start $name $(date +%T)" >> $L; "$@" >> $L 2>&1; echo "end $name rc=$? $(date +%T)" >> $L; }
step build      $G --timeout 20 -- ./build-tree.sh ../trees/r7-cure
step vitest     bash -c "cd ../trees/r7-cure && $G --timeout 30 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 > ../../harness/logs/r7/vitest-cure.log 2>&1"
step c-exits    $G --timeout 60 -- ./batch-r7.sh chromium exits.mjs
step c-frames   $G --timeout 30 -- ./batch-r7.sh chromium witness-r7.mjs frames gpu
step c-cure     $G --timeout 85 -- ./batch-r7-cure.sh chromium
step c-kf       $G --timeout 10 -- node kf-site.mjs chromium data/r7/kf-site-chromium.json
step w-exits    $G --exclusive webkit --timeout 60 -- ./batch-r7.sh webkit exits.mjs
step w-frames   $G --exclusive webkit --timeout 30 -- ./batch-r7.sh webkit witness-r7.mjs frames
step w-video    $G --exclusive webkit --timeout 30 -- ./batch-r7.sh webkit witness-r7.mjs video
step w-rtl      $G --exclusive webkit --timeout 20 -- ./batch-r7.sh webkit witness-r7.mjs rtl
step w-cure     $G --exclusive webkit --timeout 85 -- ./batch-r7-cure.sh webkit
step w-kf       $G --exclusive webkit --timeout 10 -- node kf-site.mjs webkit data/r7/kf-site-webkit.json
echo "chain-c done $(date +%T)" >> $L
