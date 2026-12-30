#!/bin/bash
# wk.sh: the WebKit cells of parts.mjs and rows.mjs in one hold of the lock, a browser each.
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness || exit 1
R=../readings
MOTION=no-preference THEMES=light WIDTHS=1440 TAG=-1 node parts.mjs cure webkit > $R/parts-cure-webkit-1.log 2>&1
MOTION=reduce THEMES=dark WIDTHS=390 TAG=-2 node parts.mjs cure webkit > $R/parts-cure-webkit-2.log 2>&1
node rows.mjs cure webkit > $R/rows-cure-webkit.log 2>&1
ROUTES=/display/buttons,/forms/chip,/data/timeline MOTION=no-preference THEMES=light WIDTHS=1440 node parts.mjs base webkit > $R/parts-base-webkit.log 2>&1
echo d > $R/.qw
