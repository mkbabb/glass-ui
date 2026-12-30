#!/usr/bin/env bash
# mods16.sh: trees/t16's node_modules, a folder of links: every package from the main checkout but @mkbabb's, which come from the
# 11.4.0 release tree, since the main checkout's keyframes.js is older than the branch asks for and it has no fourier.
set -euo pipefail
M=/Users/mkbabb/Programming/glass-ui; T=$M/docs/tranches/BL/design/dock/wi8/pass-16/trees/t16
mkdir "$T/nm"; for x in "$M"/node_modules/* "$M/node_modules/.bin"; do [ "${x##*/}" = @mkbabb ] || ln -s "$x" "$T/nm/"; done
ln -s /Users/mkbabb/Programming/.glass-release-1140/node_modules/@mkbabb "$T/nm/@mkbabb"
unlink "$T/node_modules"; mv "$T/nm" "$T/node_modules"
