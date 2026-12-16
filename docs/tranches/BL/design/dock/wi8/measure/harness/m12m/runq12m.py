# runq12m.py: MEASURE-12 part M, m10m/runq10m.py with CLEAN_REF 51be9b238 (the merged tip). runq10m.py <spool-dir> <log>: MEASURE-10 part M's queue (the tenth tip's one whole measure). m9m/runqm.py with the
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
# The resume of 2026-12-09 01:10 (the orchestrator): a refusal for the disk is a wait, not a stop. Before each heavy,
# browser or raw item, and after any refusal for the disk, the runner waits until ~/.claude/guard/DISK-LOW is gone
# (polled every 30 s), then runs the item again. A refusal for the kernel zone, or for any reason but the disk, writes
# STOP as before. The reason is read from the guard's own log (its refuse lines since the run started; the zone gate is
# machine-wide, so any seat's zone refusal in that window counts).
DISK = os.path.expanduser("~/.claude/guard/DISK-LOW")
GLOG = os.path.expanduser("~/.claude/guard/log/guarded.log")
def disk_wait(name):
    if not os.path.exists(DISK): return
    t = time.time(); log(f"DISK-LOW set before {name}: waiting for it to clear (polled every 30 s)")
    while os.path.exists(DISK): time.sleep(30)
    log(f"DISK-LOW cleared after {int(time.time() - t)} s; {name} runs")
def refusals_since(t0):
    out = []
    try:
        with open(GLOG) as f: tail = f.readlines()[-600:]
        for l in tail:
            if " refuse " not in l: continue
            if time.mktime(time.strptime(l[:19], "%Y-%m-%d %H:%M:%S")) >= t0 - 2: out.append(l.strip())
    except Exception: pass
    return out
def disk_only(rs):
    if any("zone" in l and "disk low" not in l for l in rs): return False
    return os.path.exists(DISK) or any("disk low" in l for l in rs)
def wk_item(sp, n):
    if "webkit" in n or "-wk-" in n: return True
    try: t = open(os.path.join(sp, n)).read()
    except FileNotFoundError: return False
    return "--exclusive webkit" in t or t.split(None, 2)[1] == "webkit"
def wk_busy():
    import fcntl
    try: fd = os.open(os.path.expanduser("~/.claude/guard/slots/ex-webkit"), os.O_RDWR)
    except FileNotFoundError: return False
    try:
        fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB); fcntl.flock(fd, fcntl.LOCK_UN); return False
    except OSError: return True
    finally: os.close(fd)
log(f"spool {sp} up")
try:
    while True:
        if os.path.exists(os.path.join(sp, "STOP")): log("stopped (STOP)"); break
        items = sorted(f for f in os.listdir(sp) if f.endswith(".item"))
        if not items:
            if os.path.exists(os.path.join(sp, "END")): log("spool empty, END"); break
            time.sleep(10); continue
        # The resume of 2026-12-16 16:45: other repos' seats hold the machine-wide WebKit lock for long stretches, so the
        # first item that can run now is taken: a WebKit item is passed over while the lock is held, unless only WebKit
        # items are left. One item at a time, as before.
        name = next((n for n in items if not wk_item(sp, n)), None) if wk_busy() else items[0]
        if name is None: name = items[0]
        elif name != items[0]: log(f"the WebKit lock is held: {items[0]} waits, {name} runs first")
        path = os.path.join(sp, name)
        srv, eng, mins, done, cmd = open(path).read().strip().split(None, 4)
        if read(done):
            log(f"skip (read) {name}")
        else:
            attempt = 0
            while attempt < 3:
                if eng != "light": disk_wait(name)
                attempt += 1
                if not ensure(srv): time.sleep(30); continue
                flags = {"webkit": ["--exclusive", "webkit"], "gpu": ["--cpu-cores", "0"], "light": ["--light"]}.get(eng, [])
                log(f"run {attempt} [{srv} {eng}] {name}: {cmd[:170]}")
                argv = ["sh", "-c", cmd] if eng == "raw" else [G, *flags, "--timeout", mins, "--", "sh", "-c", cmd]
                env = {**os.environ, "PORT": str(PORT.get(srv, 5591)), "PYTHONDONTWRITEBYTECODE": "1", "CLEAN_REF": "01bbb68e7"}
                t0 = time.time()
                r = subprocess.run(argv, cwd=H, env=env)
                rs = refusals_since(t0)
                if r.returncode == 75:
                    if disk_only(rs):
                        log(f"guard REFUSED (rc 75) {name} for the disk: waits for DISK-LOW to clear, then runs again"); attempt -= 1; continue
                    log(f"guard REFUSED (rc 75) {name}: STOP written ({(rs or ['no refuse line'])[-1][20:200]})"); open(os.path.join(sp, "STOP"), "w").write(f"guard refused at {name}\n"); break
                if done == "-" or read(done):
                    log(f"read rc={r.returncode} {name}"); break
                if disk_only(rs) and rs:
                    log(f"NOT READ rc={r.returncode} {name}, a disk refusal inside: runs again once DISK-LOW clears"); attempt -= 1; continue
                log(f"NOT READ rc={r.returncode} {name}")
        if os.path.exists(os.path.join(sp, "STOP")): break
        os.replace(path, os.path.join(sp, "done", name))
finally:
    for k in list(mine): subprocess.run([os.path.join(H, "m10", "serve10.sh"), k, "stop"], capture_output=True)
    log("spool down")
