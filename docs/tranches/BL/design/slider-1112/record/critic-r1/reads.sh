#!/usr/bin/env bash
set -uo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112/trees/crit-20
g() { git -C "$T" "$@"; }
echo "== useDockHold signature on base, and is it exported?"
g grep -n "export function useDockHold" base -- src | head
g grep -n "enabled" base -- src/components/dock/composables/useDockHold.ts | head -5
g grep -n "useDockHold" base -- src/index.ts src/components/dock/index.ts src/composables/index.ts 2>/dev/null | head
echo "== data-control-target readers and docs (base)"
g grep -n "data-control-target" base -- src ':!*.test.ts' | grep -v "^base:src/components/[a-z-]*/[A-Za-z]*.vue:.*data-control-target$" | head -20
g grep -n -i "control-target" base -- README.md 'src/**/README.md' '*.md' | head
echo "== slider README / documented knobs"
g ls-tree -r --name-only base -- src/components/slider | cat
g grep -n -e "slider-range-origin" -e "slider-touch-target" -e "data-held" -e "glass-grasp" base -- '*.md' 'src/**/*.md' | head -20
echo "== manifest tokens"
g grep -n -e "slider-touch-target" -e "slider-range-origin" -e "glass-veil-rest" base -- src/styles/tokens/manifest.ts | head
echo "== data-inverted / thumbAlignment / dir in Slider.vue (cure)"
g grep -n -e "inverted" -e "thumb-alignment" -e "thumbAlignment" -e ":dir" -e "data-orientation" cure -- src/components/slider/Slider.vue | head -20
echo "== thumb sizing rules (cure styles.css)"
g grep -n -e "slider-thumb-size" -e "\.slider-thumb" cure -- src/components/slider/styles.css | head -60
