# Print each failing cell of a Playwright JSON report with its first error lines.
import json, re, sys
for path in sys.argv[1:]:
    r = json.load(open(path))
    def walk(s):
        for sp in s.get("specs", []):
            for t in sp["tests"]:
                for res in t["results"]:
                    if res["status"] in ("passed", "skipped"):
                        continue
                    msg = [re.sub(r"\x1b\[[0-9;]*m", "", l.strip()) for l in (res.get("error") or {}).get("message", "").split("\n") if l.strip()]
                    print(path.split("/")[-1][:28], t["projectName"][:18], f'{sp["file"].split("/")[-1]}:{sp["line"]}', sp["title"][:58], "|", " / ".join(msg[:4])[:190])
        for c in s.get("suites", []):
            walk(c)
    for s in r["suites"]:
        walk(s)
