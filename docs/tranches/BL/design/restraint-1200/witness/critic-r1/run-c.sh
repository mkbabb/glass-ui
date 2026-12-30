#!/bin/bash
# the author's reader on the author's demo, cells the author did not run on the base
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness/critic-r1 || exit 1
export ROUTES=/display/buttons,/forms/chip,/forms/checks,/forms/toggle,/data/timeline,/data/data-table,/containers/dialog,/substrates/aurora
export MOTION=no-preference THEMES=dark WIDTHS=390
node parts-c.mjs base chromium; node parts-c.mjs cure chromium
