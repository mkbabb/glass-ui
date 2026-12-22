#!/bin/bash
# WebKit call A: the base src with the cure's tests (2287, light), and the cure (2287, light and dark with Reduce Motion).
set -e
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/critic2/leg.sh
$L c2-base base webkit 2287 webkit 'a capture keeps a scrolled run|a resize keeps a run resting|after Escape a hover expands|a focus after a clickless touch press|after a clickless, cancel-less|c2a|c2b|c2c|c2d|c3a|c3b|c3c|c3d'
$L c2-cure cure webkit 2287 webkit,webkit-dark-reduce 'a capture keeps a scrolled run|a resize keeps a run resting|after Escape a hover expands|a focus after a clickless touch press|after a clickless, cancel-less|c2a|c2b|c2c|c2d|c3a|c3b|c3c|c3d'
