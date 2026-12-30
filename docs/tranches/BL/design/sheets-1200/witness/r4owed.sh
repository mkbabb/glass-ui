#!/bin/bash
# r4owed.sh <page build> <overlay build>: the rest of round 4's WebKit cells, each hold of the lock under 13 minutes, one browser at a time.
cd "$(dirname "$0")"; export b=$1 o=$2 L=../readings
hold() { ~/.claude/guard/guarded --exclusive webkit --timeout 13 -- bash -c "$1" >/dev/null 2>&1; echo "exit $?" > $L/r4owed-$2.exit; }
hold 'node sheet.mjs webkit --build=$b "--only=rest ·|page ·|live ·|size ·|ladder ·|grip ·|no detents ·|refused ·|lift ·|wheel ·|motion ·|side ·|press ·|reach ·|cured ·|focus ·|site ·" > $L/sheet-$b-webkit.txt 2>&1; node ../witness-overlay/contract.mjs webkit --build=$o "--only=ceiling · a tall palette|ceiling · a tall sel|cast · tip · dark 390|cast · dlg · dark 390|outside · a press on the scrim closes a Dialog once|outside · a site'"'"'s native popover over a Dialog" > $L/$o-contract-webkit-again.txt 2>&1' 1 &
hold 'node round2.mjs webkit --build=$b > $L/round2-$b-webkit.txt 2>&1; node round3.mjs webkit --build=$b > $L/round3-$b-webkit.txt 2>&1' 2 &
hold 'node round4.mjs webkit --build=$b "--only=type ·|keys ·|into view · smooth|throw ·" > $L/round4-$b-webkit-5.txt 2>&1' 3 &
wait; echo done > $L/r4owed-$b.done
