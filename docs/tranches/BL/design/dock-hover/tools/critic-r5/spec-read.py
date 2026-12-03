"""spec-read.py <report.json>...: each Playwright JSON report's counts (pass, fail, timed out, skipped) and, for each
pair named on the command line as a=b, the cells whose status differs. The round-5 critic's reading of the 10.1.3
spec's reports."""
import json
import sys


def cells(path):
    out = {}

    def walk(suite, prefix):
        for s in suite.get("suites", []):
            walk(s, prefix + [s.get("title", "")])
        for spec in suite.get("specs", []):
            for t in spec.get("tests", []):
                res = t.get("results", [])
                st = res[-1]["status"] if res else t.get("status", "skipped")
                key = " > ".join([p for p in prefix if p] + [spec["title"]]) + f" [{t.get('projectName', '')}]"
                out[key] = (st, res[-1].get("duration", 0) if res else 0)

    for s in json.load(open(path))["suites"]:
        walk(s, [s.get("title", "")])
    return out


def counts(c):
    n = {}
    for st, _ in c.values():
        n[st] = n.get(st, 0) + 1
    return n


reports = {}
for arg in sys.argv[1:]:
    if "=" in arg:
        a, b = arg.split("=")
        ca, cb = reports[a], reports[b]
        diff = [k for k in sorted(set(ca) | set(cb)) if (ca.get(k) or ("absent",))[0] != (cb.get(k) or ("absent",))[0]]
        print(f"{a} vs {b}: {len(set(ca) & set(cb))} cells in both, {len(diff)} differ")
        for k in diff:
            print(f"   {k}: {(ca.get(k) or ('absent',))[0]} / {(cb.get(k) or ('absent',))[0]}")
    else:
        c = cells(arg)
        name = arg.split("/")[-1].replace(".json", "")
        reports[name] = c
        passed = [d for st, d in c.values() if st == "passed"]
        print(f"{name}: {len(c)} cells {counts(c)}; longest passing {max(passed) / 1000 if passed else 0:.1f} s")
