#!/bin/bash
# Chromium: the glass over heavy text, the slowed frames, a list over a card.
cd "$(dirname "$0")/.."; export GPU=1 DIST=$PWD/trees/dist-$1; date
{ for s in light dark; do node tools/behind.mjs $s; done; } > gates/behind.log 2>&1 & node tools/slow.mjs slow > gates/slow.log 2>&1; wait; { for s in light dark; do node tools/menu.mjs $s; done; } > gates/menu.log 2>&1; date
