#!/usr/bin/env python3
"""unitdiff.py <a.json> <b.json> [labels a,b]: the vitest JSON reports' failed tests set
against each other: the totals, and the failures on one and not the other."""
import json, sys


def fails(p):
    d = json.load(open(p))
    out = set()
    for f in d["testResults"]:
        name = f["name"].split("/trees/t/")[-1]
        if f["status"] == "failed" and not f["assertionResults"]:
            out.add(f"{name} :: (the file fails to load)")
        for a in f["assertionResults"]:
            if a["status"] == "failed":
                out.add(f"{name} :: {' '.join(a['ancestorTitles'] + [a['title']])}")
    return d["numTotalTests"], out


la, lb = (sys.argv[3].split(",") if len(sys.argv) > 3 else ("a", "b"))
na, fa = fails(sys.argv[1])
nb, fb = fails(sys.argv[2])
print(f"{la}: {na} tests, {len(fa)} failed; {lb}: {nb} tests, {len(fb)} failed")
print(f"on {lb} and not {la}: {len(fb - fa)}")
for t in sorted(fb - fa):
    print(f"  {t}")
print(f"on {la} and not {lb}: {len(fa - fb)}")
for t in sorted(fa - fb):
    print(f"  {t}")
