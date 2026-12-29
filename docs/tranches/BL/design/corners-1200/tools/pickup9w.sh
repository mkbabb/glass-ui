#!/usr/bin/env bash
# pickup9w.sh: the same build's cells in WebKit, in two runs of the shared lock.
cd "$(dirname "$0")/.." || exit 1
tools/round3.sh webkit ahead-9 own,marks,parts
tools/round3.sh webkit ahead-9 theme,open,twelve
echo "$(date +%H:%M) ahead-9 webkit done" >> readings/r3.log
