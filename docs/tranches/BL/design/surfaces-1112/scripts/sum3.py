"""sum3.py <log>...: the READ lines of the round-2 and second-pass cells, a line each."""
import json, sys
for path in sys.argv[1:]:
    print("==", path.rsplit("/", 1)[-1])
    seen = set()
    for line in open(path, errors="replace"):
        if not line.startswith("READ "):
            continue
        tag, _, js = line[5:].partition(" ")
        try:
            d = json.loads(js)
        except Exception:
            continue
        key = (tag, d.get("variant"), d.get("light"), json.dumps(d.get("read", {}).get("region", ""))[:20] if tag == "r2-ring" else "")
        if key in seen:
            continue
        seen.add(key)
        if tag == "r2-ring":
            r = d["read"]
            print(tag, "region", r["region"]["overflowX"], r["region"]["overflowY"], r["region"]["scrollW"], "in", r["region"]["clientW"], "| inline", d["inline"], "end", d["end"], "| bleed", r["bleed"]["l"], r["bleed"]["r"], "plate", r["plate"]["l"], r["plate"]["r"])
        elif tag == "r2-lift":
            print(tag, [(x["side"], x["at"], x["det"], "/".join(c.replace("px", "") for c in x["corners"]), x["flush"]) for x in d["reads"]])
        elif tag == "r2-frost":
            print(tag, {k: d[k] for k in d if k not in ("project",)})
        elif tag == "r2-reduced-refused":
            print(tag, "rest", round(d["rest"], 1), "shownStep", d["shownStep"], "minO", d["minO"], "asks", d["asks"], "last", d["last"])
        elif tag == "r2-live":
            print(tag, d["rounds"])
        elif tag == "r3-nest":
            c = d["cycles"]
            print(tag, d["variant"], "open:", [(x["open"]["byRole"], x["open"]["heading"], x["open"]["snapshot"], x["open"]["headline"], x["open"]["lights"], x["open"]["beside"], x["open"]["ariaErrors"], x["open"]["body"]) for x in c][0], "| closed 3:", c[2]["closed"])
        elif tag.startswith("r3-focus"):
            print(tag, "light" if d.get("light") else "", d["whileOpen"], d["steps"], d["end"], d.get("reports"))
        elif tag == "r3-leave":
            print(tag, d["variant"], "frames", d["frames"], "first", d["first"], "last", d["last"], "report", d["reportAt"], "gone", d["goneAt"])
        elif tag in ("r2-chip", "r2-touch", "r2-pool"):
            print(tag, json.dumps({k: d[k] for k in d if k != "project"})[:300])
