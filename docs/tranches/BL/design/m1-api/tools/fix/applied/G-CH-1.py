import sys
p = sys.argv[1] + "/src/components/command/rank.ts"
s = open(p).read()
for a in ["export const COMMAND_RANKER:", "export function createRanker("]:
    assert s.count(a) == 1, a
    s = s.replace(a, a[len("export "):], 1)
open(p, "w").write(s)
