# Print a Playwright JSON report's results: title, project, status, first error line; and C3 lines.
import json, sys
def walk(s, out):
    for sp in s.get("specs", []):
        for t in sp.get("tests", []):
            for r in t.get("results", []):
                err = (r.get("error") or {}).get("message", "").split("\n")[0][:160]
                out.append((sp["title"], t.get("projectName"), r.get("status"), err, [x.get("text", "") for x in r.get("stdout", [])]))
    for c in s.get("suites", []): walk(c, out)
rep = json.load(open(sys.argv[1])); out = []
for s in rep["suites"]: walk(s, out)
mode = sys.argv[2] if len(sys.argv) > 2 else "all"
for title, proj, st, err, so in out:
    if mode in ("all", "status"): print(f"{st:8} {proj:28} {title[:110]}" + (f"  !! {err}" if st != "passed" and err else ""))
    if mode in ("all", "c3"):
        for line in so:
            for l in line.splitlines():
                if l.startswith("C3"): print("   ", l[:1500])
