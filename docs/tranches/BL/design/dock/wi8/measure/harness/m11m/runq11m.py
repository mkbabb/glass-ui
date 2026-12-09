# runq11m.py: MEASURE-11 part M's queue, m10m/runq10m.py with CLEAN_REF 51be9b238 (the merged tip). runq10m.py <spool-dir> <log>: MEASURE-10 part M's queue (the tenth tip's one whole measure). m9m/runqm.py with the
# tenth's tree and servers (m10/serve10.sh): prev 5591 (vite preview of .m10-tip/dist-m10, the one build), plant 5594
# (.m10-tip's dev server, VITE_DOCK_HOLD=1, reading src live, so a plant applied to the tree is read without a build),
# pprev 5592 (a planted build, built and deleted by its item), base 5593 (v11.0.2's .v11.0.2/dist-base). Each item is one
# file in <spool-dir>, run lowest name first, one heavy run at a time:
#     <server> <engine> <minutes> <done> <command...>
# engine: chromium or heavy (a heavy guarded run), webkit (`--exclusive webkit`), gpu (`--cpu-cores 0`), light, or raw
# (a script that guards its own runs, e.g. a WebKit batch through m10/wkbatch10.py). done: a glob relative to the harness
# directory that exists, non-empty, once the item is read (a JSON log with "cells": [] counts as not read), or `-`. An
# item not read after its run is run again, up to three times. A finished item moves to <spool-dir>/done/. The runner
# exits when the spool is empty and <spool-dir>/END exists, or before its next item when STOP does; a guard refusal
# (rc 75) writes STOP. Every run, retry and skip is logged with the 1-minute load.
import json, os, subprocess, sys, time, glob
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
G = os.path.expanduser("~/.claude/guard/guarded")
sp, logf = sys.argv[1], sys.argv[2]
os.makedirs(os.path.join(sp, "done"), exist_ok=True)
PORT = {"prev": 5591, "plant": 5594, "pprev": 5592, "base": 5593}
def log(s):
    with open(logf, "a") as f: f.write(f"{time.strftime('%F %T')} {s} (load {os.getloadavg()[0]:.1f})\n")
def up(port):
    return subprocess.run(["curl", "-sf", "-o", "/dev/null", "-m", "5", f"http://127.0.0.1:{port}/"]).returncode == 0
mine = set()
def ensure(kind):
    if kind not in PORT: return True
    was = up(PORT[kind])
    r = subprocess.run([os.path.join(H, "m10", "serve10.sh"), kind, "fresh"], capture_output=True, text=True)
    ok = up(PORT[kind])
    if not was: log(f"server {kind} {'up' if ok else 'DID NOT START'}: {r.stdout.strip()} {r.stderr.strip()[:200]}")
    if ok: mine.add(kind)
    return ok
def read(done):
    if done == "-": return False
    fs = glob.glob(os.path.join(H, done))
    if not fs: return False
    for f in fs:
        if os.path.getsize(f) == 0: return False
        if f.endswith(".json"):
            try: d = json.load(open(f))
            except Exception: return False
            if isinstance(d, dict) and (d.get("cells") == [] or (isinstance(d.get("summary"), dict) and d["summary"].get("cells") == 0)): return False
    return True
log(f"spool {sp} up")
try:
    while True:
        if os.path.exists(os.path.join(sp, "STOP")): log("stopped (STOP)"); break
        items = sorted(f for f in os.listdir(sp) if f.endswith(".item"))
        if not items:
            if os.path.exists(os.path.join(sp, "END")): log("spool empty, END"); break
            time.sleep(10); continue
        name = items[0]; path = os.path.join(sp, name)
        srv, eng, mins, done, cmd = open(path).read().strip().split(None, 4)
        if read(done):
            log(f"skip (read) {name}")
        else:
            for attempt in range(1, 4):
                if not ensure(srv): time.sleep(30); continue
                flags = {"webkit": ["--exclusive", "webkit"], "gpu": ["--cpu-cores", "0"], "light": ["--light"]}.get(eng, [])
                log(f"run {attempt} [{srv} {eng}] {name}: {cmd[:170]}")
                argv = ["sh", "-c", cmd] if eng == "raw" else [G, *flags, "--timeout", mins, "--", "sh", "-c", cmd]
                env = {**os.environ, "PORT": str(PORT.get(srv, 5591)), "PYTHONDONTWRITEBYTECODE": "1", "CLEAN_REF": "51be9b238"}
                r = subprocess.run(argv, cwd=H, env=env)
                if r.returncode == 75:
                    log(f"guard REFUSED (rc 75) {name}: STOP written"); open(os.path.join(sp, "STOP"), "w").write(f"guard refused at {name}\n"); break
                if done == "-" or read(done):
                    log(f"read rc={r.returncode} {name}"); break
                log(f"NOT READ rc={r.returncode} {name}")
        if os.path.exists(os.path.join(sp, "STOP")): break
        os.replace(path, os.path.join(sp, "done", name))
finally:
    for k in list(mine): subprocess.run([os.path.join(H, "m10", "serve10.sh"), k, "stop"], capture_output=True)
    log("spool down")
