#!/usr/bin/env bash
# chainF.sh: MEASURE-14 part H.2 and H.4: G-10 at equal t (RU-390: m14/g10t14.mjs on wdist-s13, both engines, then
# m14/g10cmp14.py); release-11-0-2.spec.ts:1405 in WebKit on the tip and with the current edge off (s13-edge), webkit and
# webkit-touch (RU-392, RU-428); release-11-1-1.spec.ts:1684 in WebKit on the measure tree (.s13-tree, the pages in its
# demo/: RU-428's plant) and on a clean tree laid at the tip (.m13-1131 laid at da809e2d1, nothing else in it; laid back at
# v11.3.1 after). Specs as M ran them (software ANGLE for Chromium, which is not run here). VOID runs are taken again.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T=$W/.s13-tree; V=$W/.m13-1131; L=../logs/m14
r() { for k in 1 2 3; do bash m14/run14.sh "$@"; rc=$?; [ $rc = 86 ] || return $rc; done; }
for E in chromium webkit; do r g10t $E $T - 0 -- node m14/g10t14.mjs $E $T/wdist-s13 $L/g10t.$E.json > $L/g10t.$E.txt 2>&1; done
python3 -I m14/g10cmp14.py $L/g10t.chromium.json $L/g10t.webkit.json > $L/g10cmp.txt 2>&1
for st in tip s13-edge; do r pw1405-$st webkit $T - 0 -- env PI_ANGLE=swiftshader bash m14/pw14.sh m14-1405 $st webkit release-11-0-2.config.ts webkit,webkit-touch release-11-0-2.spec.ts:1405 > $L/pw1405-$st.out 2>&1; done
r pw1684-tree webkit $T - 0 -- env PI_ANGLE=swiftshader bash m14/pw14.sh m14-1684-tree tip webkit release-11-1-1.config.ts webkit-phone,webkit-desktop release-11-1-1.spec.ts:1684 > $L/pw1684-tree.out 2>&1
git -C $W archive da809e2d1 -- . ':(exclude)docs' | tar -x -C $V; echo da809e2d1 > $V/.ref; CLEAN_REF=da809e2d1 python3 -I pm/clean.py $V > $L/clean-tree-tip.txt 2>&1
r pw1684-clean webkit $V - 0 -- env PI_ANGLE=swiftshader PW_TREE=$V bash m14/pw14.sh m14-1684-clean tip webkit release-11-1-1.config.ts webkit-phone,webkit-desktop release-11-1-1.spec.ts:1684 > $L/pw1684-clean.out 2>&1
git -C $W archive v11.3.1 -- . ':(exclude)docs' | tar -x -C $V; echo v11.3.1 > $V/.ref; CLEAN_REF=v11.3.1 python3 -I pm/clean.py $V >> $L/clean-tree-tip.txt 2>&1
echo done > $L/chainF.done
# RU-383 and RU-408 on the thirteenth's build: the segment's press plant on ink9's press rows, and h1's (k) at 2.4 s, each
# by the m14 plant runner (its build check, RU-401), the tip's side and the plant's, both engines.
for P in tip-ru190-segpress ru190-segpress tip-g1-linger g1-linger; do bash m14/plantrun14m.sh $P >> $L/plants.txt 2>&1; done
echo done > $L/chainF2.done
