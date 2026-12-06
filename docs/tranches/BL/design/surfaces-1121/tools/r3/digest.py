# digest.py: round 3's readings, one line a cell and tree, from readings/r3/{r3,base3}-<project>.log.
import json, re, sys, pathlib
R = pathlib.Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121/readings/r3")
for proj in ["webkit-phone", "webkit-desktop", "chromium-phone", "chromium-desktop"]:
    for tree in ["base3", "r3"]:
        log = (R / f"{tree}-{proj}.log").read_text()
        fails = len(re.findall(r"^\s+\d+\) \[", log, re.M))
        print(f"## {tree} {proj}")
        for line in log.splitlines():
            m = re.match(r"^R3 (.+?) (\{.*\})$", line)
            if not m: continue
            cell, v = m.group(1), json.loads(m.group(2))
            if cell.startswith("stretch"):
                print(f"  {cell:18} visible={v['visible']} rest={v['rest'][:11]} focused={v['focused'][:11]}")
            elif cell.startswith("layer"):
                L, S = v["label"], v["sub"]
                where = "inline" if abs(S["top"] - L["top"]) < (L["line1"][1] - L["line1"][0]) else "stacked"
                print(f"  {cell:18} header={v['header']} ellipsis={L['ellipsis'] or S['ellipsis']} hidden={L['hidden'] or S['hidden']} label_lines={L['lines']} sub={where} line1={L['line1']} chevron={v['chevron']} action={v['action']}")
            elif cell.startswith("row"):
                parts = [p for k, p in v.items() if "nth-child" in k]
                reset = [p for k, p in v.items() if "reset" in k][0]["centre"]
                print(f"  {cell:18} ellipsis={any(p['ellipsis'] for p in parts)} hidden={any(p['hidden'] for p in parts)} tops={[p['top'] for p in parts]} line1={parts[0]['line1']} reset={reset}")
            elif cell.startswith("easing"):
                c = v["code"]
                print(f"  {cell:18} ellipsis={c['ellipsis']} hidden={c['hidden']} lines={c['lines']} line1={c['line1']} glyph={v['glyph']} chip={v['chip']['height'] if isinstance(v['chip'], dict) else v['chip']}")
