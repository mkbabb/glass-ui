import sys
p = sys.argv[1] + "/src/components/dialog/styles.css"; s = open(p).read()
a = '''    /* THE CLOSE CHIP. A 24px disc perched on the plate's top-start corner, about two
     * thirds outside it: its centre sits on the corner curve's apex, which for a round
     * corner of radius R is R·(1 − 2^(−1/2)) = 0.2929·R in from each edge. It carries its'''
assert s.count(a) == 1
s = s.replace(a, '''    /* THE CLOSE CHIP. A 24px disc perched on the plate's top-start corner, about half of
     * it outside: its centre sits on the corner's curve, whose apex for a round corner of
     * radius R is R·(1 − 2^(−1/2)) = 0.2929·R in from each edge. It carries its''', 1)
open(p, "w").write(s)
