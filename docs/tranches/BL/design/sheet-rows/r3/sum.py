# sum.py <readings.json>: one line per round-3 cell (write, writetouch, refuse, accept,
# restclose): what the press hit, the box's spread under the press, the click counts, the
# detent after, and for the releases the box after, the asks and the leave-finished times.
import json, sys
d = json.load(open(sys.argv[1]))
for r in d["results"]:
    n = r["name"]
    if "error" in r:
        print(n, "ERROR", r["error"][:120]); continue
    a = r.get("after") or {}
    if " write" in n:
        c = a.get('counts') or {}
        got = [k for k, v in c.items() if v]
        # kept: the click went to what the press found (a control), or to nothing (not one).
        want = {"clear": "clear", "bbtn": "body"}.get(r.get('hitAfter') or '', '-')
        kept = 'yes' if r.get('hitAfter') and (','.join(got) or '-') == want else ('n/a' if not r.get('hitAfter') else 'NO')
        print(f"{n:28} aimed={r.get('hit')} pressed={r.get('hitAfter')} clicked={','.join(got) or '-'} kept={kept} spread={r.get('heldSpread')} frames={r.get('heldFrames')} detent={a.get('detent')} top={a.get('top')} maxStep={r.get('maxStep')} scrimStep={r.get('scrimStep')}")
    elif " refuse" in n or " accept" in n:
        b = r.get("between") or {}
        print(f"{n:28} rest={r['rest'].get('top')} asks={r.get('asks')} after: open={a.get('open')} top={a.get('top')} | firstTop={b.get('firstTop')} maxTop={b.get('maxTop')} lastTop={b.get('lastTop')} step={b.get('maxStep')} dim={b.get('maxScrimStep')} leavesBefore={b.get('leavesBeforeClose')} | later={r.get('later')} end.open={r['end'].get('open')} end.top={r['end'].get('top')}")
    elif "restclose" in n:
        print(f"{n:28} {r.get('later')} end.top={r['end'].get('top')}")
