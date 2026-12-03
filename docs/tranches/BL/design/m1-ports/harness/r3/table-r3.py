# table-r3.py: prints build round 3's palette, vrail and close readings from readings/r3/.
import json, os, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "readings", "r3")
for eng in ("webkit", "chromium"):
    for label in ("base", "cure2", "cure"):
        for probe in ("r3", "c2"):
            f = os.path.join(R, f"{eng}-{probe}-{label}.json")
            if not os.path.exists(f):
                continue
            d = json.load(open(f))
            for cell, rows in d["cells"].items():
                for k, v in rows.items():
                    if cell == "palette" and probe == "r3":
                        print(eng, label, cell, k, v.get("verdict"), "seat", v.get("seat"), "plate", v.get("plate"), "gap", v.get("gapBelow"), "list", v.get("list"), "last", v.get("lastRow"), v.get("errors") or "")
                    elif cell == "vrail":
                        print(eng, label, probe, cell, k, v.get("verdict"), v.get("side"), v.get("tip"), "covered", v.get("covered"), "inside", v.get("inside"), "top", v.get("neighbourTop"), "active", v.get("activeAfterPressAbove", v.get("activeAfterClickAbove")))
                    elif cell == "close":
                        print(eng, label, cell, k, v.get("verdict"), v.get("sizes"), v.get("gone"))
                    elif cell == "palette":
                        print(eng, label, probe, cell, k, v.get("verdict"), v.get("plate"), v.get("overflowBelow"))
