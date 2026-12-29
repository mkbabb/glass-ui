#!/usr/bin/env bash
# pickup.sh: the cells still unread on 2026-12-28, one guarded run after another through round3.sh.
cd "$(dirname "$0")/.." || exit 1
for p in own marks parts; do tools/round3.sh webkit ahead-8 $p; done
for p in theme open twelve parts; do tools/round3.sh chromium ahead-8 $p; done
for p in theme open twelve; do tools/round3.sh webkit ahead-8 $p; done
for d in cure-8 on1150-8; do tools/round3.sh chromium $d parts; tools/round3.sh webkit $d own,marks,parts; done
echo "$(date +%H:%M) pickup done" >> readings/r3.log
