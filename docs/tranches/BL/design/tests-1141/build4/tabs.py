# Print each B4 tab line of a log as one row per cell: the state after the hover, then each key.
import json, sys
for path in sys.argv[1:]:
    for l in open(path):
        if not l.startswith("B4 tab"):
            continue
        p = l.split(" ", 5)
        r = json.loads(p[5])
        def f(s):
            tips = "[" + ",".join(s["tips"]) + "]" if s["tips"] else ""
            return f"{s['at']}{'*' if s['ring'] else ''}{tips} {'open' if s['open'] else 'fold'} run={s['run']}"
        print(path.split("/")[-1][:14].ljust(14), p[2][:26].ljust(26), p[3].ljust(6), p[4].ljust(9), "|", " > ".join(f(r[k]) for k in ["folded", "hovered", "key", "later", "key2"] if k in r))
