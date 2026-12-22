#!/bin/bash
# Chromium call: the base src with the cure's tests, the cure, and row 2's plants.
set -e
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/critic2/leg.sh
ALL=chromium-headless-new,coarse-touch,chromium-headless-new-dark-reduce,coarse-touch-dark-reduce
W='a capture keeps a scrolled run|a resize keeps a run resting|after Escape a hover expands|a focus after a clickless touch press|after a clickless, cancel-less|c2a|c2b|c2c|c2d|c3a|c3b|c3c|c3d'
$L c2-base base chromium - $ALL "$W"
$L c2-cure cure chromium - $ALL "$W"
$L c2-p4 p4 chromium - chromium-headless-new,coarse-touch 'after Escape a hover expands|after a clickless, cancel-less|c2a'
$L c2-p5 p5 chromium - chromium-headless-new,coarse-touch 'after Escape a hover expands|after a clickless, cancel-less|c2a'
