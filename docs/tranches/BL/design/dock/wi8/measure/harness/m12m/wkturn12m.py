# wkturn12m.py drive | hold: MEASURE-12 part M, the third attempt. Other repos' seats hold the machine-wide WebKit lock
# in short turns, and runq12m.py only takes a WebKit item when it finds the lock free between two items, so its WebKit
# items starved from 18:01. `drive` (no guard) queues for the lock like everyone else: `guarded --exclusive webkit` runs
# `hold`, which, once it has the lock, writes the spool's STOP, waits for the runner to end its item and exit (one heavy
# run at a time), runs WebKit items for up to 25 minutes inside the one hold (each command with its own `--exclusive
# webkit` taken out and WK_HELD=1), and leaves; `drive` then removes STOP and starts the runner again. It ends when no
# WebKit item is left, or on a refusal (rc 75) for anything but the disk.
import glob, os, re, subprocess, sys, time
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(H)
SP = "m12m/q/run1"; LOG = "../logs/m12m-q.log"; G = os.path.expanduser("~/.claude/guard/guarded")
def log(s): open(LOG, "a").write(f"{time.strftime('%F %T')} {s} (load {os.getloadavg()[0]:.1f})\n")
def items(): return sorted(f for f in os.listdir(SP) if f.endswith(".item") and ("webkit" in f or "-wk-" in f))
def runner(): return subprocess.run(["pgrep", "-f", "m12m/runq12m.py m12m/q/run1"], capture_output=True, text=True).stdout.split()
def read(done):
    fs = glob.glob(os.path.join(H, done)) if done != "-" else []
    return bool(fs) and all(os.path.getsize(f) > 0 for f in fs)
def start():
    if os.path.exists(f"{SP}/STOP"): os.remove(f"{SP}/STOP")
    if not runner():
        subprocess.Popen(["nohup", "python3", "m12m/runq12m.py", SP, LOG], stdout=open("../logs/m12m-runq.out", "a"), stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, start_new_session=True)
if sys.argv[1] == "hold":
    log("the WebKit turn has the lock: STOP written for the runner"); open(f"{SP}/STOP", "w").write("a WebKit turn\n")
    t = time.time()
    while runner() and time.time() - t < 900: time.sleep(3)
    if runner(): log("the runner did not stop in 15 min: the turn ends with nothing run"); sys.exit(3)
    t0 = time.time()
    while time.time() - t0 < 1500:
        its = items()
        if not its: break
        n = its[0]; srv, eng, mins, done, cmd = open(f"{SP}/{n}").read().strip().split(None, 4)
        cmd = cmd.replace("--exclusive webkit", "")
        m = re.match(r"~/\.claude/guard/guarded\s+--timeout 88 -- (python3 m12m/wkbatch12m\.py .*)", cmd)
        if m: cmd = m.group(1)
        env = {**os.environ, "WK_HELD": "1", "PYTHONDONTWRITEBYTECODE": "1", "CLEAN_REF": "01bbb68e7", "PORT": "5591"}
        if srv != "none": subprocess.run(["bash", "m10/serve10.sh", srv, "fresh"], capture_output=True)
        argv = ["sh", "-c", cmd] if eng == "raw" else [G, "--timeout", mins, "--", "sh", "-c", cmd]
        log(f"WebKit turn runs {n}"); r = subprocess.run(argv, env=env)
        if r.returncode == 75: log(f"guard REFUSED (rc 75) {n}"); sys.exit(75)
        ok = done == "-" or read(done); log(f"{'read' if ok else 'NOT READ'} rc={r.returncode} {n}")
        os.replace(f"{SP}/{n}", f"{SP}/done/{n}" if ok else f"{SP}/{n}.notread")
    log("the WebKit turn ends")
else:
    while items():
        r = subprocess.run([G, "--exclusive", "webkit", "--timeout", "88", "--", "python3", "m12m/wkturn12m.py", "hold"])
        log(f"WebKit turn rc={r.returncode}, {len(items())} WebKit items left"); start()
        if r.returncode == 75:
            if os.path.exists(os.path.expanduser("~/.claude/guard/DISK-LOW")): time.sleep(120); continue
            break
        time.sleep(60)
    start()
