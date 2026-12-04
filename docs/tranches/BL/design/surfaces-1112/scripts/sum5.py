# sum5.py <log>...: each r5 cell's reading in one line: case, leaving frames, the runs of where focus sat.
import json, re, sys
for path in sys.argv[1:]:
    print("==", path.rsplit("/", 1)[-1])
    for m in re.finditer(r"READ (r5-back|r5-outside) (\{.*?\})\s*$", open(path).read(), re.M):
        r = json.loads(m.group(2))
        case = f"{m.group(1)[3:]} {r['where']} {r['kind']} {r.get('field', '')}{' reduced' if r.get('reduced') else ''}"
        runs = " ".join(f"{w}x{n}" for w, n in r["runs"])
        print(f"  {case:34} leaving {r['leaving']:>2}  gone@{r['gone']}  {runs}")
