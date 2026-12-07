# r3/summ.py <reading.json>...: round 3's cells as lines, base then cure.
import json, sys
for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"### {path} ({d['engine']}, reduced={d['reduced']})")
    for key, cell in d["cells"].items():
        print(f"== {key}")
        for c, v in cell.items():
            if isinstance(v, dict) and "error" in v:
                print(f"  {c}: ERROR {v['error'][:200]}"); continue
            if c == "inks":
                for k, w in v.items():
                    print(f"  inks {k:15s} min {w['min']:5}  edge {w['edge']:5}  painted {w['painted']:5}  ink {w['color'][:34]:34s} ground mean {w['meanGround']} min {w['minGround']}")
            elif c == "tint":
                for k, t in v.items():
                    print(f"  tint {k:12s} plate {t['plate']} words {t['words']} image {t['image'][:90]}")
            elif c == "rows":
                for k, r in v.items():
                    fr = r["frames"]
                    cur = " ".join(f"{x['a']}" if x['s'] != 'none' else '-' for x in fr)
                    prev = " ".join((f"{x['prev']['a']}" if x['prev']['s'] != 'none' else '-') if 'prev' in x else '.' for x in fr)
                    print(f"  rows {k:9s} before {r['before']['el']}:{r['before']['s']} {r['before']['c']}")
                    print(f"     focus [{fr[0]['el']}] {cur}")
                    print(f"     prev           {prev}")
                    print(f"     colours {fr[0]['c']} -> {fr[-1]['c']}")
            elif c == "ha":
                for i, t in v["tiles"].items():
                    if "bubble" in t:
                        print(f"  ha {i} bubble centre {t['bubble']['centre']} edge {t['bubble']['edge']}"); continue
                    w = t["words"]; p = t["plate"]
                    print(f"  ha {i} {p['state']:3s} min {w['min']:5} edge {w['edge']:5} painted {w['painted']:5} ink {w['color'][:28]:28s} mean {w['meanGround']} veil {p['veilTier'][:28]:28s} img {p['image'][:60]} shadow {p['shadow'][:50]}")
                for k, r in v["rings"].items():
                    print(f"  ha ring {k}: fv={r['fv']} on {r['on']} off {r['off']} mids {r['midsOn']}/{r['midsOff']} | {r['focused']}")
