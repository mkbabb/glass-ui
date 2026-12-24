#!/bin/bash
# webkit.sh <label> <groups>: the witness in Playwright WebKit, one run under the machine's one WebKit lock.
F=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/defaults
~/.claude/guard/guarded --exclusive webkit --timeout 25 -- node "$F/harness/witness.mjs" "$1" webkit "$2" 2>&1 | grep -v WARNING
