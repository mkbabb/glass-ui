# q14mm.py <spool-dir>: MEASURE-14 part M's queue: m14/q14m.py with its log in logs/m14m/q.log, its run labels `m14mm-`, and the
# renderer log in logs/m14m. The specs' runs (pw14m.sh) keep their own launchers. q14m.py's header follows.
# q14m.py <spool-dir>: MEASURE-14 (part H.1 builds it for M). m13m/q13m.py with two changes: every run preloads
# m14/gpu.cjs in place of m13m/nogpu.cjs (RU-381: Chromium with the GPU and ANGLE flags, the renderer logged; the cost
# cell's lane keeps its own flags), and the sleep rule (RU-403): kern.sleeptime and kern.waketime are read before and
# after each item, and an item whose span holds a sleep or a wake, or that took more than three times its banked time
# (q/<spool>/banked.json, its last read duration), is VOID: its done files are renamed `<file>.void-<stamp>` (not
# banked), the tree is checked equal to its ref again (Q14_CHECK, a command), and it goes back on the queue; every void
# item is printed with its span. Before each item, while `pmset -g log`'s last sleep/wake event is a sleep or a dark
# wake (a clamshell sleep), the queue waits for a full wake and then goes on; nothing holds power. Q14_FAKE_WAKE=<item>
# makes the after-read see a moved waketime for that item once (the rule's own plant). Its header follows.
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
import glob, json, os, re, subprocess, sys, time, fcntl
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
G = os.path.expanduser("~/.claude/guard/guarded")
sp = sys.argv[1]; logf = os.path.join(H, "..", "logs", "m14m", "q.log")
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
def sw():
    out = []
    for k in ("kern.sleeptime", "kern.waketime"):
        try: out.append(subprocess.run(["sysctl", "-n", k], capture_output=True, text=True).stdout.split("sec = ")[1].split(",")[0])
        except Exception: out.append("?")
    return " ".join(out)
def clamshell():
    # the last of pmset's Sleep, DarkWake and Wake events (its type column), a sleep or a dark wake meaning the lid is shut
    try: ev = [l[26:46].strip() for l in subprocess.run(["pmset", "-g", "log"], capture_output=True, text=True).stdout.splitlines() if re.match(r"^\d{4}-\d\d-\d\d ", l) and l[26:46].strip() in ("Sleep", "Wake", "DarkWake")]
    except Exception: return False
    return bool(ev) and ev[-1] != "Wake"
def wake_wait(name):
    if not clamshell(): return
    t = time.time(); log(f"a sleep or dark wake is the last power event before {name}: waiting for a full wake")
    while clamshell(): time.sleep(60)
    log(f"full wake after {int(time.time() - t)} s; {name} runs")
BANK = os.path.join(sp, "banked.json")
def banked():
    try: return json.load(open(BANK))
    except Exception: return {}
def void(done, name, span):
    stamp = time.strftime("%Y%m%d-%H%M%S")
    for f in (glob.glob(os.path.join(H, done)) if done != "-" else []): os.rename(f, f + ".void-" + stamp)
    log(f"VOID {name}: {span}; its done files renamed .void-{stamp}, not banked; taken again")
    chk = os.environ.get("Q14_CHECK")
    if chk: r = subprocess.run(["sh", "-c", chk], cwd=H, capture_output=True, text=True); log(f"build checked again after the void ({name}): rc={r.returncode} {r.stdout.strip()[-160:]}")
log(f"spool {sp} up (pid {os.getpid()})")
while True:
    if os.path.exists(os.path.join(sp, "STOP")): log("stopped (STOP)"); break
    # the resumed measure (2026-12-23): Q14_UNTIL (epoch seconds) ends this sitting before its next item (wkhold14mr.sh)
    if time.time() > float(os.environ.get("Q14_UNTIL", "inf")): log("the sitting ends (Q14_UNTIL)"); break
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
            lab = f"m14mm-{name[:-5]}#{attempt}"
            flags = {"webkit": ["--exclusive", "webkit"], "gpu": ["--cpu-cores", "0"], "chromium": ["--cpu-cores", "0"], "light": ["--light"]}.get(eng, [])
            log(f"run {attempt} [{eng}] {name}: {cmd[:200]}")
            argv = ["sh", "-c", cmd] if eng == "raw" else [G, *flags, "--timeout", mins, "--", os.path.join(H, "m10", "at10.sh"), lab, "sh", "-c", cmd]
            env = {**os.environ, "PYTHONDONTWRITEBYTECODE": "1"}
            if "pw13m.sh" not in cmd and "pw14m.sh" not in cmd and "pw14.sh" not in cmd: env["NODE_OPTIONS"] = "--require " + os.path.join(H, "m14", "gpu.cjs"); env["GPU14_LOG"] = os.path.join(H, "..", "logs", "m14m", "renderer.log")
            wake_wait(name); s0 = sw()
            t0 = time.time(); r = subprocess.run(argv, cwd=H, env=env); rs = refusals_since(t0)
            s1 = sw(); dur = time.time() - t0
            if os.environ.get("Q14_FAKE_WAKE") == name and not os.path.exists(os.path.join(sp, name + ".faked")): open(os.path.join(sp, name + ".faked"), "w").write("1"); s1 = s1 + "+planted"
            bt = banked().get(name)
            if s1 != s0 or (bt and dur > 3 * bt):
                void(done, name, f"sleep/wake {s0} -> {s1}" if s1 != s0 else f"took {int(dur)} s against its banked {int(bt)} s (over three times)"); attempt -= 1; continue
            if r.returncode == 75:
                if disk_only(rs): log(f"guard REFUSED (rc 75) {name} for the disk: waits, then runs again"); attempt -= 1; continue
                log(f"guard REFUSED (rc 75) {name}: STOP written ({(rs or ['no refuse line'])[-1][20:200]})"); open(os.path.join(sp, "STOP"), "w").write(f"guard refused at {name}\n"); break
            if eng != "raw" and not counted(lab):
                log(f"{name} started over 36: does not count, taken again"); continue
            if done == "-" or read(done):
                b = banked(); b[name] = round(dur, 1); json.dump(b, open(BANK, "w"))
                log(f"read rc={r.returncode} {name} ({int(time.time() - t0)} s)"); break
            log(f"NOT READ rc={r.returncode} {name} ({int(time.time() - t0)} s)")
    if os.path.exists(os.path.join(sp, "STOP")): break
    try: os.rename(path, os.path.join(sp, "done", name))
    except FileNotFoundError: pass
