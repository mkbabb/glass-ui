#!/usr/bin/env bash
# webkit.sh: the WebKit batch, run as one `guarded --exclusive webkit` call. The witness probe
# (base against the cure, four contexts), then the browser test on the cure and on the base's
# run.css. One browser at a time.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121
mkdir -p "$L/readings/webkit"
cd "$L" && TREES="base,${CURE:-c3}" node tools/probe.mjs webkit readings/webkit/probe.json > readings/webkit/probe.log 2>&1 || echo "probe exit $?"
bash "$L/tools/browser.sh" webkit "$L/readings/webkit/browser-cure.log"
bash "$L/tools/browser.sh" webkit "$L/readings/webkit/browser-base.log" --red
