# pwsum10.py <report.json>...: MEASURE-10 part H. Each test's project, title, line, status and its annotations (and the
# first 400 characters of its error) from Playwright's JSON reports, one line each.
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f))
    def walk(s):
        for sp in s.get("specs", []):
            for t in sp["tests"]:
                for r in t["results"]:
                    err = (r.get("error") or {}).get("message", "") or ""
                    import re
                    err = re.sub(r"\x1b\[[0-9;]*m", "", err).replace("\n", " ")[:400]
                    ann = "; ".join(f"{a['type']}: {a.get('description','')[:300]}" for a in t.get("annotations", []) + r.get("annotations", []))
                    print(f"{t['projectName']:22} {sp['file']}:{sp['line']} {r['status']:8} {sp['title'][:90]}" + (f" | {err}" if err else "") + (f" | {ann}" if ann and r['status'] != 'skipped' else ""))
        for c in s.get("suites", []): walk(c)
    for s in d["suites"]: walk(s)
