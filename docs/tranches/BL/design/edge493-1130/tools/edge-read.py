#!/usr/bin/env python3
"""edge-read.py <report.json>...: each test's status and its "edge" annotation from a
Playwright JSON report of the edge test, one block per test, the reads as computed."""
import json
import sys


def tests(suite):
    for spec in suite.get("specs", []):
        for t in spec["tests"]:
            yield spec["title"], t
    for child in suite.get("suites", []):
        yield from tests(child)


for path in sys.argv[1:]:
    report = json.load(open(path))
    for suite in report["suites"]:
        for title, t in tests(suite):
            for res in t["results"]:
                print(f"{path.rsplit('/', 1)[-1]} [{t['projectName']}] {res['status']}: {title}")
                for a in res.get("annotations") or t.get("annotations") or []:
                    if a["type"] != "edge":
                        continue
                    edge = json.loads(a["description"])
                    for k, v in edge.items():
                        print(f"  {k}: {json.dumps(v)}")
                for e in res.get("errors", [])[:1]:
                    print("  error:", (e.get("message") or "").splitlines()[0][:200])
