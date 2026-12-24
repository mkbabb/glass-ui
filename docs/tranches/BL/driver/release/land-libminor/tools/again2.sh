#!/bin/bash
# again2.sh: material's r3 once more over its restated host scene, in Chromium, after again.sh.
cd "$(dirname "$0")" || exit 1; L=$(cd .. && pwd); while pgrep -f "tools/again.sh" >/dev/null; do sleep 5; done; while [ -e "$HOME/.claude/guard/DISK-LOW" ] || [ -e "$L/trees/.wk" ]; do sleep 5; done
env LABELS=head1 "$HOME/.claude/guard/guarded" --timeout 15 -- node "$L/w/material/witness/r3.mjs" chromium > "$L/readings/material/head1-chromium/r3.log" 2>&1; echo "r3 $?" >> "$L/readings/head/head1-again.txt"
