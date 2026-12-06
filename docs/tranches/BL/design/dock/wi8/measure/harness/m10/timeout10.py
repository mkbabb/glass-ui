# timeout10.py <report.json>: MEASURE-10 part H4 (RU-167). The tests of a Playwright JSON report that ended on
# Playwright's own test timeout (in a hook, a wait, a page load or the body: "Test timeout of <n>ms exceeded"), one
# `<file>:<line> <project>` per line. A failure on an assertion is never listed: it is not read again for this reason.
import json, re, sys
d = json.load(open(sys.argv[1]))
def walk(s):
    for sp in s.get("specs", []):
        for t in sp["tests"]:
            r = t["results"][-1] if t["results"] else None
            if not r or r["status"] not in ("timedOut", "failed"): continue
            msg = re.sub(r"\x1b\[[0-9;]*m", "", " ".join((e or {}).get("message", "") for e in [r.get("error")] + r.get("errors", [])))
            if r["status"] == "timedOut" or re.search(r"Test timeout of \d+ms exceeded", msg):
                print(f"{sp['file']}:{sp['line']} {t['projectName']}")
    for c in s.get("suites", []): walk(c)
for s in d["suites"]: walk(s)
