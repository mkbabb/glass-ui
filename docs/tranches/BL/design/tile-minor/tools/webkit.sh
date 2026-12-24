#!/usr/bin/env bash
# webkit.sh: the witness in Playwright WebKit on the three builds, one browser after another, under one hold of the lock.
cd "$(dirname "$0")/.." || exit 2
for l in cure stack base; do node tools/probe.mjs --label "$l" --engine webkit $([ "$l" = cure ] && echo "--shots 1") > "readings/webkit-$l.log" 2>&1; tail -1 "readings/webkit-$l.log"; done
