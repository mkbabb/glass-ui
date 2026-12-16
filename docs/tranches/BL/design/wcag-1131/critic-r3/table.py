# table.py <logs dir> <engine>: the press readings, v11.3.0 -> cure, per cell and reading.
import json, os, sys

logs, engine = sys.argv[1], sys.argv[2]

def load(label):
    rows = {}
    for name in (f"press.{label}.{engine}.json", f"press.{label}.{engine}.all.json", f"press.{label}.{engine}.dialog.json"):
        p = os.path.join(logs, name)
        if not os.path.exists(p):
            continue
        for r in json.load(open(p))["results"]:
            if "error" in r:
                continue
            for k, v in r.items():
                if isinstance(v, dict) and "drawn" in v:
                    rows[(r["cell"], k)] = v
    return rows

base, cure = load("cbase"), load("ccure")
print(f"| cell | reading | v11.3.0 | cure | :active | ink on ground (cure) |")
print("|---|---|---|---|---|---|")
for key in sorted(cure):
    c = cure[key]; b = base.get(key)
    flag = " **under 4.5**" if c["drawn"] < 4.5 else ""
    print(f"| {key[0]} | {key[1]} | {b['drawn'] if b else '-'} | {c['drawn']}{flag} | {c.get('active')} | {c['ink']} on {c['ground']} |")
