#!/usr/bin/env bash
set -uo pipefail
cd "$(dirname "$0")/../.."
source ./serve-pair-r5.sh
node dbg-gutter.mjs 5471 webkit > logs/r5/gutter-webkit-plain.log 2>&1
node dbg-gutter.mjs 5472 webkit > logs/r5/gutter-webkit-cure.log 2>&1
node dbg-fine-webkit.mjs 5471 > logs/r5/fine-webkit-dbg-plain.log 2>&1
node dbg-fine-webkit.mjs 5472 > logs/r5/fine-webkit-dbg-cure.log 2>&1
