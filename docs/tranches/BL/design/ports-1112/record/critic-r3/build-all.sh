#!/usr/bin/env bash
set -euo pipefail
H="$(cd "$(dirname "$0")" && pwd)"
bash "$H/build.sh" critic-r3-h4 base:h4-base full:h4-full only-52a:h4-o52a only-52b:h4-o52b only-146:h4-o146
bash "$H/build.sh" critic-r3-rc3 base:rc3-base chain:rc3-chain
