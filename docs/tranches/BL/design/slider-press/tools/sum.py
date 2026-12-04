# sum.py <reading.json>: a short table of the press row's readings.
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d["version"], d["at"])
for label, cells in d["labels"].items():
    print(f"== {label}")
    for cell, v in cells.items():
        if isinstance(v, dict) and "error" in v:
            print(f"  {cell}: ERROR {v['error'][:300]}"); continue
        if isinstance(v, dict) and "skipped" in v:
            print(f"  {cell}: skipped ({v['skipped']})"); continue
        if cell == "ink":
            for k, r in v.items():
                f = r["film"]
                p = r["painted"]
                print(f"  ink {k}: rest {f['rest']} held {f.get('held')} after-is-rest {f['afterIsRest']} | in {f.get('in')} out {f.get('out')} | transforms {f['transforms']} heldFrames {f['heldFrames']} endOff {f.get('heldEndOffMax')} hOff {f.get('heldHeightOffMax')} allEndOff {f.get('allEndOffMax')} | painted rest {p['rest']} held {p['held']} after {p['after']} d(held) {p['heldFromRest']} d(after) {p['afterFromRest']} | model {r['model']}")
        elif cell == "range":
            for end in ("lower", "upper"):
                r = v[end]
                print(f"  range {end}: held {r['held']['state']['held']} ink rest {r['rest']['state']['ink']} held {r['held']['state']['ink']} after {r['after']['state']['ink']} transform {r['held']['state']['transform']} | d(held) {r['heldFromRest']} d(after) {r['afterFromRest']}")
            print(f"  range model {v['model']}")
        elif cell == "disabled":
            for k, r in v.items():
                print(f"  disabled {k}: held {r['heldState']['held']} active {r['heldState']['active']} inks {r['inksSeen']} film {r['film']} | d(held) {r['painted']['heldFromRest']} | model {r['model']} log {r['log']}")
        elif cell == "touch":
            for scheme, r in v.items():
                for name in ("p", "d"):
                    s = r[f"still-then-slide/{name}"]
                    print(f"  touch {scheme} still-then-slide {name}: still held {s['still']['held']} ink {s['still']['ink']==s['rest']['ink'] and 'rest' or s['still']['ink']} | sliding held {s['sliding']['held']} ink {s['sliding']['ink']} | after held {s['after']['held']} ink-is-rest {s['after']['ink']==s['rest']['ink']} hover {s['after']['hover']} | painted d(still) {s['painted']['stillFromRest']} d(sliding) {s['painted']['slidingFromRest']} d(after) {s['painted']['afterFromRest']} | model {s['model']}")
                w = r["swipe"]
                print(f"  touch {scheme} swipe: scrolled {w['scrolled']} heldFrames {w['heldFrames']} inks {len(w['inksSeen'])} transforms {w['transforms']} after-is-rest {w['afterIsRest']} hover {w['after']['hover']} model {w['model']} updates {len(w['log']['update']) if w['log'] else 0}")
                t = r["tap"]
                print(f"  touch {scheme} tap: heldFrames {t['heldFrames']} inks {len(t['inksSeen'])} after-is-rest {t['afterIsRest']} hover@2160 {t['reads']['2160']['hover']} d(after) {t['painted']['afterFromRest']} model {t['model']} commits {len(t['log']['commit']) if t['log'] else 0}")
        elif cell == "wtap":
            print(f"  wtap: heldFrames {v['heldFrames']} inks {len(v['inksSeen'])} after-is-rest {v['afterIsRest']} model {v['model']}")
        elif cell == "forced":
            print(f"  forced: Highlight {v['highlight']} | rest {v['rest']['state']['ink']} held {v['held']['state']['ink']} (data-held {v['held']['state']['held']}) after {v['after']['state']['ink']} | painted rest {v['rest']['paint']} held {v['held']['paint']} d {v['heldFromRest']}")
