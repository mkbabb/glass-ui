#!/usr/bin/env bash
# main15m.sh: MEASURE-15 part M, the queue's main lane alone, waiting for the wk lane's sittings (q15mm.py).
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"
export Q14_CHECK="CLEAN_REF=42c321015 python3 -I pm/clean.py $(cd ../../../../../../../.. && pwd)/.s13-tree"
LANE=main exec python3 -I m15m/q15mm.py m15m/q/run1 >> ../logs/m15m/q.out 2>&1
