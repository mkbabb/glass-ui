#!/bin/bash
# queue.sh: everything Chromium on the build that lands, one run after another.
cd "$(dirname "$0")/.." || exit 1
bash tools/a11y.sh; bash tools/run.sh on-lanes cost near rim hit look fields rtl base shadow; bash tools/units.sh
~/.claude/guard/guarded --timeout 40 -- node witness/routes.mjs --build on-lanes --only '^/(containers/configurator|data/data-table|dock.*|forms/slider)$' > readings/routes-on-lanes-chromium.txt 2>&1; tail -1 readings/routes-on-lanes-chromium.txt
echo done
