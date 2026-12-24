# fails.py <label>: each failure of a pw15.sh report, its project, title and message.
import json,re,sys
d=json.load(open(f"{sys.path[0]}/../../logs/s15/pw-{sys.argv[1]}.json"))
def walk(s):
    for x in s.get("specs",[]):
        for t in x["tests"]:
            for r in t["results"]:
                if r["status"] not in("passed","skipped"):
                    print("==",t["projectName"],x["title"]); print(" ".join(re.sub(r"\x1b\[[0-9;]*m","",(r.get("error") or {}).get("message","")).split())[:int(sys.argv[2]) if len(sys.argv)>2 else 420])
    for c in s.get("suites",[]): walk(c)
for s in d["suites"]: walk(s)
