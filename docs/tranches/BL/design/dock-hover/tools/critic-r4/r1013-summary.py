# r1013-summary.py <report.json>...: each Playwright JSON report's counts, and the title and first error line of each
# cell that did not pass.
import json, sys
def walk(suite, path=()):
    for s in suite.get("suites", []):
        yield from walk(s, path + (s.get("title", ""),))
    for spec in suite.get("specs", []):
        for t in spec.get("tests", []):
            yield path + (spec["title"],), t
for p in sys.argv[1:]:
    rep = json.load(open(p))
    counts, bad = {}, []
    for title, t in walk(rep):
        res = t.get("results", [{}])[-1] if t.get("results") else {}
        st = res.get("status", "skipped") if t.get("status") != "skipped" else "skipped"
        counts[st] = counts.get(st, 0) + 1
        if st not in ("passed", "skipped"):
            err = (res.get("error") or {}).get("message", "").strip().splitlines()
            bad.append((" > ".join(x for x in title if x)[-110:], err[0][:140] if err else ""))
    print(f"== {p.split('/')[-1]}: {counts}")
    for t, e in bad:
        print(f"   {t} :: {e}")
