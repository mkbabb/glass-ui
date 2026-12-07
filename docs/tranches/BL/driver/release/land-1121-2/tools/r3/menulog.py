# menulog.py <menu-<engine>.log>: menusumm.py's table from the probe's log lines, for a run
# stopped before it wrote its JSON.
import re, sys
from collections import defaultdict
pat = re.compile(r"^(\w+) (\S+) (\S+) (\S+) (\S+) (\d+): at press (\w) race (\w+) T=(\S+) under (\S+) op (\S+) d (\d+) \| menu (\d+) shown (\w+) popover (\w+) clicks (\d+)")
acted = defaultdict(list); reaim = defaultdict(list); n = defaultdict(int); errs = defaultdict(int)
for line in open(sys.argv[1]):
    m = pat.match(line)
    if not m:
        e = re.match(r"^(\w+) (\S+) (\S+) (\S+) (\S+) (\d+): ERROR", line)
        if e: errs[(e.group(2), e.group(3))] += 1
        continue
    eng, ctx, tree, trig, mode, wait, post, race, t, under, op, d, menu, shown, pop, clicks = m.groups()
    k = (ctx, tree); n[k] += 1
    act = int(menu) > 0 or pop == "true" or int(clicks) > 0
    if mode == "reaim":
        reaim[k].append(f"{trig} {'lands' if act else 'NOT'} (under {under}, op {float(op):.2f}, race {race})")
    elif act:
        acted[k].append(f"{trig} {mode} {wait} (under {under}, op {float(op):.2f})")
for k in sorted(set(n) | set(errs), key=lambda k: (k[0], k[1] != "r2")):
    print(f"{k[0]:18} {k[1]:5} cells {n[k]:2} err {errs[k]} | acted: {'; '.join(acted[k]) or 'none'} | reaim: {'; '.join(reaim[k]) or '-'}")
