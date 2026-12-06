# digest.py: the critic's round 3 readings, one block per tree and project.
import json, re, sys, pathlib
R = pathlib.Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121/readings/critic-r3")
def short(cell, v):
    if cell.startswith(("kf ", "overlap")):
        lab = v["label"]; a = v.get("action") or {}
        s = f'header={v["header"][1]} track={v["labelTrack"]} lines={lab["lines"]} midWord={lab["midWord"]} ellipsis={lab["ellipsis"]} shows="{lab["shows"]}" overlap={lab["overlap"]} past={lab["pastHeading"]}'
        if v.get("sub"): s += f' sub={v["sub"]["lines"]} sub_ellipsis={v["sub"]["ellipsis"]} sub_past={v["sub"]["pastHeading"]}'
        if a: s += f' action={a.get("width")}x{a.get("height")} {a.get("lines")} clipped={a.get("clipped")}'
        s += f' line1={v["line1"]} chevron={v["chevron"]} actionCentre={a.get("centre")}'
        return s
    if cell.startswith("picker"):
        b, st = v["bezier"], v["steps"]
        return f'bezier picker={b["picker"]} chip={b["chip"]} shape={b["shape"]} | steps picker={st["picker"]} chip={st["chip"]} | below frames={v["belowFrames"]}'
    return json.dumps(v)
for f in sorted(R.glob("critic3-*.log")) + sorted(R.glob("kfhide-*.log")):
    print(f"## {f.stem}")
    txt = f.read_text()
    for line in txt.splitlines():
        m = re.match(r"^(C3|R3) (.+?) (\{.*\})$", line)
        if m:
            try: print(f"  {m.group(1)} {m.group(2):34s} {short(m.group(2), json.loads(m.group(3)))}")
            except Exception as e: print("  ?", line[:200])
    for line in txt.splitlines():
        if re.search(r"^\s+\d+ (passed|failed|flaky)|exit \d|REFUSED", line): print("  " + line.strip())
    fails = re.findall(r"✘\s+\d+ .*?› (.*?)(?: \(\d|\n)", txt)
    for x in fails: print("  FAIL " + x[:160])
