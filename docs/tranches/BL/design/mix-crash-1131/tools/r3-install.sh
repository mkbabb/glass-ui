#!/usr/bin/env bash
# r3-install.sh [version...]: run INSIDE one guarded run. Playwright 1.62.0 and 1.63.0's
# (or the versions named) playwright-core,
# each in its own empty directory in the session scratchpad, and the WebKit build each
# installs (2336, 2359; 1.66.0's is 2405) into the scratchpad's browser folder. Removed when the readings
# are taken (logged in ~/.dev-logs/disk-reclaim/DELETED.tsv).
set -euo pipefail
S=/private/tmp/claude-504/s/988127592248/scratchpad/pw
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131/logs
stamp() { echo "$(date '+%F %T') $*" | tee -a "$L/runs.log"; }
mkdir -p "$S/browsers"
for v in ${@:-1.62.0 1.63.0}; do
  mkdir -p "$S/$v"
  [ -f "$S/$v/package/cli.js" ] || { (cd "$S/$v" && npm pack "playwright-core@$v" --silent >/dev/null) && tar -xzf "$S/$v/playwright-core-$v.tgz" -C "$S/$v"; }
  stamp "r3 playwright-core $(node -p "require('$S/$v/package/package.json').version"), webkit $(node -p "require('$S/$v/package/browsers.json').browsers.find(b=>b.name==='webkit').revision")"
  PLAYWRIGHT_BROWSERS_PATH="$S/browsers" node "$S/$v/package/cli.js" install webkit
done
ls "$S/browsers"
stamp "r3 install done, $(du -sh "$S" | cut -f1)"
