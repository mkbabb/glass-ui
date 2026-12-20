# q13m.py <spool-dir>: MEASURE-13 part M's queue (m12m/runq12m.py's rules, with each run serving its own build). Each
# item is one file in <spool-dir>, run lowest name first, one heavy run at a time:
#     <engine> <minutes> <done> <command...>
# engine: chromium (a heavy guarded run, Chromium's headless shell, --cpu-cores 0), gpu (--cpu-cores 0; the cost cell
# launches the GPU lane itself), webkit (`--exclusive webkit`, WebKit 2287), light (`--light`), or raw (a command that
# guards its own runs). Every guarded run goes through m10/at10.sh, which logs the start load as the guard read it
# (logs/m10-load.log); a run that started over 36 does not count and is taken again. done: a glob relative to the
# harness directory that exists, non-empty, once the item is read (a JSON log with "cells": [] counts as not read), or
# `-`. An item not read after its run is run again, up to three times. A finished item moves to <spool-dir>/done/. The
# runner exits when the spool is empty and <spool-dir>/END exists, or before its next item when STOP does. A refusal
# for the disk (DISK-LOW) is a wait, polled every 30 s, then the run again; any other refusal (rc 75) writes STOP.
# While another seat holds the machine-wide WebKit lock, the first non-WebKit item runs first. Log: logs/m13m/q.log.
import glob, json, os, subprocess, sys, time, fcntl
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
G = os.path.expanduser("~/.claude/guard/guarded")
sp = sys.argv[1]; logf = os.path.join(H, "..", "logs", "m13m", "q.log")
os.makedirs(os.path.join(sp, "done"), exist_ok=True)
DISK = os.path.expanduser("~/.claude/guard/DISK-LOW"); GLOG = os.path.expanduser("~/.claude/guard/log/guarded.log")
LL = os.path.join(H, "..", "logs", "m10-load.log")
def log(s):
    with open(logf, "a") as f: f.write(f"{time.strftime('%F %T')} {s} (load {os.getloadavg()[0]:.1f})\n")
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
def disk_wait(name):
    if not os.path.exists(DISK): return
    t = time.time(); log(f"DISK-LOW set before {name}: waiting for it to clear")
    while os.path.exists(DISK): time.sleep(30)
    log(f"DISK-LOW cleared after {int(time.time() - t)} s; {name} runs")
def refusals_since(t0):
    out = []
    try:
        with open(GLOG) as f: tail = f.readlines()[-800:]
        for l in tail:
            if " refuse " not in l: continue
            if time.mktime(time.strptime(l[:19], "%Y-%m-%d %H:%M:%S")) >= t0 - 2: out.append(l.strip())
    except Exception: pass
    return out
def disk_only(rs):
    if any("zone" in l and "disk low" not in l for l in rs): return False
    return os.path.exists(DISK) or any("disk low" in l for l in rs)
def wk_item(n):
    try: t = open(os.path.join(sp, n)).read()
    except FileNotFoundError: return False
    return t.split(None, 1)[0] == "webkit" or "--exclusive webkit" in t
def wk_busy():
    try: fd = os.open(os.path.expanduser("~/.claude/guard/slots/ex-webkit"), os.O_RDWR)
    except FileNotFoundError: return False
    try:
        fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB); fcntl.flock(fd, fcntl.LOCK_UN); return False
    except OSError: return True
    finally: os.close(fd)
def counted(label):
    try:
        for l in reversed(open(LL).readlines()[-400:]):
            if f" {label} start load " in l: return "DOES NOT COUNT" not in l
    except Exception: pass
    return True
log(f"spool {sp} up (pid {os.getpid()})")
while True:
    if os.path.exists(os.path.join(sp, "STOP")): log("stopped (STOP)"); break
    items = sorted(f for f in os.listdir(sp) if f.endswith(".item"))
    if not items:
        if os.path.exists(os.path.join(sp, "END")): log("spool empty, END"); break
        time.sleep(10); continue
    name = items[0]
    if wk_item(name) and wk_busy():
        alt = next((n for n in items if not wk_item(n)), None)
        if alt: log(f"the WebKit lock is held: {name} waits, {alt} runs first"); name = alt
    path = os.path.join(sp, name)
    eng, mins, done, cmd = open(path).read().strip().split(None, 3)
    if read(done): log(f"skip (read) {name}")
    else:
        attempt = 0
        while attempt < 3:
            if eng != "light": disk_wait(name)
            attempt += 1
            lab = f"m13m-{name[:-5]}#{attempt}"
            flags = {"webkit": ["--exclusive", "webkit"], "gpu": ["--cpu-cores", "0"], "chromium": ["--cpu-cores", "0"], "light": ["--light"]}.get(eng, [])
            log(f"run {attempt} [{eng}] {name}: {cmd[:200]}")
            argv = ["sh", "-c", cmd] if eng == "raw" else [G, *flags, "--timeout", mins, "--", os.path.join(H, "m10", "at10.sh"), lab, "sh", "-c", cmd]
            env = {**os.environ, "PYTHONDONTWRITEBYTECODE": "1"}
            if eng != "gpu" and "pw13m.sh" not in cmd: env["NODE_OPTIONS"] = "--require " + os.path.join(H, "m13m", "nogpu.cjs")
            t0 = time.time(); r = subprocess.run(argv, cwd=H, env=env); rs = refusals_since(t0)
            if r.returncode == 75:
                if disk_only(rs): log(f"guard REFUSED (rc 75) {name} for the disk: waits, then runs again"); attempt -= 1; continue
                log(f"guard REFUSED (rc 75) {name}: STOP written ({(rs or ['no refuse line'])[-1][20:200]})"); open(os.path.join(sp, "STOP"), "w").write(f"guard refused at {name}\n"); break
            if eng != "raw" and not counted(lab):
                log(f"{name} started over 36: does not count, taken again"); continue
            if done == "-" or read(done): log(f"read rc={r.returncode} {name} ({int(time.time() - t0)} s)"); break
            log(f"NOT READ rc={r.returncode} {name} ({int(time.time() - t0)} s)")
    if os.path.exists(os.path.join(sp, "STOP")): break
    try: os.rename(path, os.path.join(sp, "done", name))
    except FileNotFoundError: pass
