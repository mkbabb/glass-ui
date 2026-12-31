#!/bin/bash
# unit.sh : every unit test, on this arm and on the liquid arm it stands on; the tests that fail only here.
cd "$(dirname "$0")/../trees"; run() { (cd "$1" && npx vitest run --maxWorkers=2 --reporter=json --outputFile="$2" > /dev/null 2>&1); }
G=$PWD/../gates; run arm $G/unit-arm.json; [ -f $G/unit-liquid.json ] || run ../../liquid/trees/arm $G/unit-liquid.json
python3 - $G <<'P'
import json,sys
def bad(f):
    d=json.load(open(f)); s=set(); n=0
    for t in d['testResults']:
        name=t['name'].split('/trees/arm/')[-1]
        if t['status']=='failed' and not t['assertionResults']: s.add((name,'(does not load)'))
        for a in t['assertionResults']:
            n+=1
            if a['status']=='failed': s.add((name,a['fullName']))
    return s,n
a,n=bad(sys.argv[1]+'/unit-arm.json'); b,m=bad(sys.argv[1]+'/unit-liquid.json')
print('arm',n,'tests',len(a),'fail; liquid',m,'tests',len(b),'fail'); print('only here',len(a-b)); [print('  ',*x) for x in sorted(a-b)]; print('only in liquid',len(b-a)); [print('  ',*x) for x in sorted(b-a)]
P
