# turn12m.py <engine>: MEASURE-12 part M, m12/turn12.py on the one build's five takes (rows/m12m-swap5/take<k>/, no diag build: the carrier's log is absent and printed None). turn12.py <engine>: MEASURE-12 part H.4 (RU-314). The swap cells' turn per take: judge11m's RU-19 (b) clause (the
# first row whose plate edge leaves the unturned spring's path, timed from the press's pointerup in the page's pointer
# log, bound FROM_REST_MS 34) read on each of five takes of p3-swap-xf-fine, -coarse and -dark (rows/m12-h4-swap.<engine>/
# take<k>/, a build planted with diag-carrier), beside the carrier's own log for the third swap: the pointerup's time,
# the content record's sync (the first sync after the pointerup), the first write after it, and the frame interval
# around it. Every take is judged against the bound, which is not moved.
import glob, gzip, json, os, subprocess, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
E = sys.argv[1]
# TURN_ROWS names another rows folder (a plant's: rows/m12m-plant-ru314-late), read in place of the five takes.
files = sorted(glob.glob(os.path.join(H, "..", "rows", os.environ.get("TURN_ROWS", "m12m-swap5/take*"), f"p3-swap-xf*.wi8.{E}.*.rows.json*")))
js = json.loads(subprocess.run(["node", os.path.join(H, "m11m", "judge11m.mjs"), *files, "--json"], capture_output=True, text=True).stdout or "[]")
byfile = {}
for f, r in zip(files, js):
    segs = r.get("segs", [])
    turn = next((sg["turn"] for sg in segs if sg.get("turn")), {})
    viol = [v for sg in segs for v in sg.get("viol", []) if "leaves its path" in v]
    byfile[f] = {"turn": turn, "viol": viol}
print(f"{len(files)} files")
for f in files:
    raw = open(f, "rb").read(); d = json.loads(gzip.decompress(raw) if f.endswith(".gz") else raw)
    marks = {m["name"]: m for m in d.get("marks", [])}
    m = marks.get("third")
    t0 = d.get("h12t0") or 0
    ups = [p for p in d.get("ptrLog", []) if p["type"] == "pointerup"]
    up = None
    if m:
        cand = [p for p in ups if p["t"] >= m["t"] - 5]
        up = cand[0]["t"] + t0 if cand else None
    log = d.get("h12") or []
    sync = next((e for e in log if e["k"] == "sync" and up is not None and e["t"] >= up), None)
    wr = next((e for e in log if e["k"] == "write" and sync is not None and e["t"] >= sync["t"]), None)
    rows = d["rows"]
    gaps = [rows[i]["t"] - rows[i - 1]["t"] for i in range(1, len(rows))]
    r = byfile.get(f, {})
    turn = (r.get("turn") or {})
    legs = {k: v.get("leaveMs") for k, v in turn.items() if isinstance(v, dict) and "leaveMs" in v}
    viol = [v for v in r.get("viol", []) if "leaves its path" in v]
    take = f.split("/")[-2]; cell = os.path.basename(f).split(".")[0]
    print(f"{cell} {take}: pointerup at {None if up is None else round(up - t0, 1)} ms; content sync {None if not sync else round(sync['t'] - up, 1)} ms after it ({None if not sync else sync['reason']}); first write {None if not wr else round(wr['t'] - up, 1)} ms after it; leave {legs}; rows median {sorted(gaps)[len(gaps)//2]:.1f} ms -> {'RED: ' + '; '.join(viol) if viol else 'within 34 ms'}")
