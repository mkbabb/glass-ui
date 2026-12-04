"""taps.py <diag.json>...: the exits gate's rise cell, from Playwright's json report: for each
delay, the taps aimed and late, hit and closed, the frames between the read and the press,
and the press's distance from the button."""

import base64
import json
import sys
from collections import Counter


def walk(suite):
    for s in suite.get("suites", []):
        yield from walk(s)
    for spec in suite.get("specs", []):
        for test in spec.get("tests", []):
            for res in test.get("results", []):
                yield spec["title"], res


for path in sys.argv[1:]:
    data = json.load(open(path))
    for suite in data.get("suites", []):
        for title, res in walk(suite):
            for a in res.get("attachments", []):
                if a.get("name") != "sheet" or "body" not in a:
                    continue
                read = json.loads(base64.b64decode(a["body"]))
                if "rise" not in read:
                    continue
                print(f"{path.split('/')[-1]}: {res.get('status')}; rise {json.dumps({k: v for k, v in read['rise'].items() if k != 'frames'})}")
                for after in (120, 190, 250, 400):
                    taps = [t for t in read["taps"] if t["after"] == after]
                    if not taps:
                        continue
                    aimed = [t for t in taps if t["aimed"]]
                    frames = Counter(t["events"].split(":")[2] if ":" in t["events"] else "-" for t in taps)
                    offs = sorted(int(t["events"].split(":")[3].split("px")[0]) for t in taps if t["events"].startswith("pointerdown"))
                    print(
                        f"  {after} ms: {len(taps)} taps, {len(aimed)} aimed, {sum(t['hit'] for t in aimed)} hit,"
                        f" {sum(t['closed'] for t in aimed)} closed; frames {dict(frames)};"
                        f" press off {offs[:3]}..{offs[-3:]}; at {min(t['at'] for t in taps)} to {max(t['at'] for t in taps)} ms;"
                        f" dy {min(t['dy'] for t in taps)} to {max(t['dy'] for t in taps)}"
                    )
