"""summary.py: the build seat's round-3 readings, per cell and target over the colour and motion combinations, from
readings/build-r3/{chromium,webkit}-{cure,intent}.json, and the release-10-1-3 spec's outcomes from its Playwright JSON
reports (readings/build-r3/r1013-*.json). Run with python3 -I; it writes nothing."""
import json
import pathlib
import collections

R = pathlib.Path(__file__).resolve().parent.parent.parent / "readings" / "build-r3"
KEYS = (
    "openedMsAfterArrival", "openedMsAfterMove", "acted", "flips", "searchPresses", "crossMs", "openedBeforeArrival",
    "openedMsFromStart", "switchMovedPx", "clicks", "under", "onSeat", "openWithNoMove", "at250AfterMove",
    "openAfterSeatMove", "open", "msFromMove", "msFromFace", "msFromEnter", "dark", "error",
)

for name in ("chromium-cure", "chromium-intent", "webkit-cure", "webkit-intent"):
    path = R / f"{name}.json"
    if not path.exists():
        print(f"== {name}: not read\n")
        continue
    rows = json.loads(path.read_text())
    print(f"== {name} ({len(rows)} rows)")
    groups = collections.OrderedDict()
    for r in rows:
        groups.setdefault((r["cell"], r["target"]), []).append(r)
    for (cell, target), rs in groups.items():
        passes = [r.get("pass") for r in rs if "pass" in r]
        tally = f"{sum(1 for p in passes if p)}/{len(passes)}" if passes else "-"
        print(f"{cell:11} {target:5} pass {tally}")
        for r in rs:
            fields = {k: r[k] for k in KEYS if k in r and r[k] not in (None, [], "")}
            print(f"    {r['scheme']:5} {r['motion']:13} {json.dumps(fields)[:300]}")
    print()


def walk(suite, path=()):
    for s in suite.get("suites", []):
        yield from walk(s, path + (s.get("title", ""),))
    for spec in suite.get("specs", []):
        for t in spec.get("tests", []):
            results = t.get("results", [])
            status = results[-1].get("status") if results else "none"
            ms = results[-1].get("duration") if results else None
            err = ""
            if results and results[-1].get("error"):
                err = results[-1]["error"].get("message", "").splitlines()[0][:160]
            yield " › ".join(p for p in path if p) + " › " + spec["title"], status, ms, err


for path in sorted(R.glob("r1013-*.json")):
    data = json.loads(path.read_text())
    tally = collections.Counter()
    lines = []
    for title, status, ms, err in walk(data):
        tally[status] += 1
        if status != "passed":
            lines.append(f"    {status:8} {ms} ms  {title[:150]}  {err}")
    print(f"== {path.name}: {dict(tally)}")
    print("\n".join(lines))
    print()
