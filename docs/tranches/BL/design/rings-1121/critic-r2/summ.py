"""summ.py <reading.json>...: per run, each focusable's ring, how many frames it tweens in and out,
and whether the ring moves (offset or width) while it is still inked on the way out."""
import json
import sys


def mid(xs, lo=0.02, hi=0.98):
    top = max(xs) if xs else 0
    return sum(1 for x in xs if lo < x < top * hi) if top else 0


for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"== {path} engine={d['engine']} reduced={d['reduced']} forced={d['forced']}")
    for key, run in d["runs"].items():
        print(f"-- {key}: {run['n']} focusables")
        for s in run["sweep"]:
            if not s:
                continue
            if not s["rings"]:
                print(f"   {s['f'][:60]:60} fv={s['fv']} NO RING")
                continue
            for r in s["rings"]:
                ins, outs = mid(r["inA"]), mid(r["outA"])
                fo, fw = r["focus"]["o"], r["focus"]["w"]
                jump = [
                    (a, o, w)
                    for a, o, w in zip(r["outA"], r["outO"], r["outW"])
                    if a > 0.02 and (o != fo or w != fw)
                ]
                flag = []
                if ins < 2:
                    flag.append("IN-CUT")
                if outs < 2:
                    flag.append("OUT-CUT")
                if jump:
                    flag.append(f"JUMP(o {fo}->{jump[0][1]}, w {fw}->{jump[0][2]}, a {jump[0][0]})")
                if r["rest"]["o"] != fo and r["rest"]["s"] != "none":
                    flag.append(f"rest-o {r['rest']['o']}!={fo}")
                print(
                    f"   {s['f'][:44]:44} ring {r['el'][:44]:44} rest {r['rest']['s']}/{r['rest']['o']} "
                    f"focus {r['focus']['s']}/{fw}/{fo} a={r['focus']['a']} in={ins} out={outs} {' '.join(flag)}"
                )
        if run.get("cells"):
            print("   cells:", json.dumps(run["cells"])[:600])
