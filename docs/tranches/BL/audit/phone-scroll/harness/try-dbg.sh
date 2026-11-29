#!/usr/bin/env bash
# try-dbg.sh <cmd...>: one debug command with both servers up.
set -uo pipefail
cd "$(dirname "$0")"
source ./serve-pair-r5.sh
"$@"
