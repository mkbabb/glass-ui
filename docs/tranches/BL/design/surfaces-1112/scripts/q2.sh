#!/bin/bash
# The second pass's first queue: the new cells (r3) on the base and on row 85's re-cut, Chromium at 390.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
bash "$L/run3.sh" b3 chromium-phone 47703 b3-chromium-phone-r3b "r3 "
bash "$L/run3.sh" r85-3 chromium-phone 47704 r85-chromium-phone-r3b "r3 "
