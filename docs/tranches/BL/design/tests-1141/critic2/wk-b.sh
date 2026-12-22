#!/bin/bash
# WebKit call B: the cure in 2370 and 2388 (row 3's cells), and row 3's plants in 2287.
set -e
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/critic2/leg.sh
$L c2-cure cure-later webkit 2370,2388 webkit 'a capture keeps a scrolled run|a resize keeps a run resting|c3a|c3b|c3c|c3d|after Escape a hover expands|c2a|c2b'
$L c2-p1 p1 webkit 2287 webkit 'a capture keeps a scrolled run|a resize keeps a run resting|c3a|c3b|c3c|c3d'
$L c2-p2 p2 webkit 2287 webkit 'a capture keeps a scrolled run|a resize keeps a run resting|c3a|c3b|c3c|c3d'
$L c2-p3 p3 webkit 2287 webkit 'a capture keeps a scrolled run|a resize keeps a run resting|c3a|c3b|c3c|c3d'
