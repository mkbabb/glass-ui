"""sum6.py <json> (the build seat's sum5.py, with the round-6 critic's cells added): prints the round-5 critic's probe5 cells line by line, in the layout of its
own summaries (record/critic-r5/c-5kf.txt, c-5fixk.txt): kf, wkf, dock2, dockswipe, errs, wtap."""
import json
import sys

d = json.load(open(sys.argv[1]))
print(d["engine"], d.get("version"), d["at"])


def lg(x):
    return (f"grab {x['grab']} rel {x['release']} start {x.get('start')} end {json.dumps(x.get('end'))} "
            f"upd {len(x['update'])} commit {json.dumps(x['commit'])}")


for label, cells in d["cells"].items():
    for name, c in cells.items():
        if "error" in c:
            print(f"== {label} {name}: ERROR {c['error'][:300]}")
            continue
        if "skipped" in c:
            continue
        if name in ("kf", "wkf", "kfdark", "kfrm", "wkfdark", "kfthumb"):
            for s, run in c.items():
                print(f"== {label} {name}.{s} errors {json.dumps(run['errors'])}")
                for st in run["steps"]:
                    tail = f" | {lg(st['log'])}" if "log" in st else ""
                    print(f"   {st['at']:<16} now {st['now']} model {st['model']} follows {str(st['follows']).lower()} "
                          f"held {str(st['held']).lower()} dock {json.dumps(st['dock'])}{tail}")
        elif name == "dock2":
            c["log"] = c.get("log") or {"grab": None, "release": None, "commit": None}
            s = " ".join(f"{x['at']}ms:open={x['open']},held={x['held']}" for x in c["samples"])
            print(f"== {label} dock2: mount={c['atMount']} {s} afterLift={c['afterLift']} now={c['now']} "
                  f"log grab {c['log']['grab']} rel {c['log']['release']} commit {c['log']['commit']} errors {c['errors']}")
        elif name == "dock2cancel":
            c["log"] = c.get("log") or {"grab": None, "release": None, "commit": None}
            s = " ".join(f"{x['at']}ms:open={x['open']},held={x['held']}" for x in c["samples"])
            print(f"== {label} dock2cancel: before={c['before']} after the cancel: {s} now={c['now']} "
                  f"log grab {c['log']['grab']} rel {c['log']['release']} commit {c['log']['commit']} errors {c['errors']}")
        elif name == "dockswipe":
            c["log"] = c.get("log") or {"grab": None, "release": None}
            print(f"== {label} dockswipe: after={c['after']} at7s={c['at7s']} scrollY={c['scrollY']} now={c['now']} "
                  f"log grab {c['log']['grab']} rel {c['log']['release']} errors {c['errors']}")
        elif name == "errs":
            for how, v in c.items():
                x = v["log"]
                print(f"== {label} errs {how:<9} scroll {v['scrollY']} now {v['now']} grab {x['grab']} rel {x['release']} "
                      f"press {x.get('press')} end {json.dumps(x.get('end'))} upd {len(x['update'])} commit {x['commit']} "
                      f"errors {v['errors']}")
        elif name == "wtap":
            for s, v in c.items():
                x = v["log"]
                print(f"== {label} wtap {s}: before={v['before']} after={v['after']} now={v['now']} grab {x['grab']} "
                      f"rel {x['release']} press {x.get('press')} end {json.dumps(x.get('end'))} commit {x['commit']} "
                      f"errors {v['errors']}")
        else:
            print(f"== {label} {name}: {json.dumps(c)[:300]}")
