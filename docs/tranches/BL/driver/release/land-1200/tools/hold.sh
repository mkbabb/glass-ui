#!/bin/bash
# hold.sh <name> <step>...: several WebKit steps in one hold of the machine's WebKit lock, one after another, under one guard.
cd "$(dirname "$0")/.."; n=$1; shift
exec ~/.claude/guard/guarded --exclusive webkit --timeout 40 -- env HELD=1 WKQ=1 tools/queue.sh head "$@" > "readings/hold-$n.log" 2>&1
