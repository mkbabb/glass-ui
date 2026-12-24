#!/bin/bash
# One WebKit lock: the lane's cells for this round, then the critic's page.
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/a11y-minor || exit 1
(cd witness && node rest.mjs --eng webkit --build critic4)
node critic4/run.mjs cure webkit
node critic4/run.mjs base webkit dump
