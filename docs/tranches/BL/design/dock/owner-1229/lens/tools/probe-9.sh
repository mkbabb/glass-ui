#!/bin/bash
# Chromium: flat glass with a menu, a select and a popover open, and on the buttons page.
cd "$(dirname "$0")/.."; export GPU=1 DIST=$PWD/trees/dist-d MORE=/display/buttons,/containers/dropdown-menu,/forms/select; date
node tools/flat.mjs light > gates/flat.log 2>&1 & node tools/flat.mjs dark > gates/flat-dark.log 2>&1; wait; date
