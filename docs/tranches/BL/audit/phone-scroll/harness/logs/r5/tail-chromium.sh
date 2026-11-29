#!/usr/bin/env bash
set -uo pipefail
cd "$(dirname "$0")/../.."
source ./serve-pair-r5.sh
node probe.mjs chromium 5472 data/r5/touch-chromium-cure-844-dropdown40.json dropdown:40 844x390 > logs/r5/touch-chromium-cure-844-dropdown40.log 2>&1
