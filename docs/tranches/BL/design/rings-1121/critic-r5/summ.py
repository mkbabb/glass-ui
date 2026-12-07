import json, sys
d = json.load(open(sys.argv[1]))
for k, c in d["cells"].items():
    if "error" in c: print(k, "ERROR", c["error"]); continue
    print("==", k, c.get("media"))
    if k.endswith("-fc"):
        for i, v in c.items():
            if i == "media": continue
            print("  ", i, v)
        continue
    print("   tp", c["tp"]["sec"][0][:90], c["tp"]["sec"][1][:60])
    for a, v in c.items():
        if a in ("media", "tp", "ring-fv"): continue
        parts = []
        for p, s in v.items():
            if p == "frames": continue
            tag = "no step" if s["first"] == s["last"] and s["mid"] == 0 else ("cut" if s["mid"] == 0 else str(s["mid"]))
            parts.append(f"{p}:{tag} {s['ms']}")
        print(f"   {a:12s}", " | ".join(parts))
    print("   ring-fv", c.get("ring-fv"))
