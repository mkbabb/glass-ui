# wkbatch11m.py: MEASURE-11 part M, m10/wkbatch10.py with RU-196 as amended: no WebKit rows file is voided or renamed by its
# row clock (the clock is printed and the judges class each clause, m11/clock11.mjs); log logs/m11m-q.log. Below, its header:
# wkbatch10.py <batch-file>: MEASURE-10 part H4 (RU-150, RU-151). Runs a batch of WebKit items inside ONE
# `guarded --exclusive webkit` run (start it so: `guarded --exclusive webkit --timeout 88 -- python3 m10/wkbatch10.py <f>`),
# as m9m/wkbatch.py did, on the tenth's tree and ports. Each line of the batch file:
#     <name> <server> <engine> <minutes> <done-glob> <command...>
# server: prev (5591, dist-m10), plant (5594, the dev server), pprev (5592, dist-plant) or none; started with
# m10/serve10.sh if down or restarted if older than 60 min (`fresh`), and those this batch started are stopped at its end. Items run in order, one at a time; an item
# whose done-glob already reads is skipped.
# - The display is held awake while the batch runs (RU-150): one `caffeinate -u -t 2` wakes it at the start, and
#   `caffeinate -d -i -w <this pid>` holds it until the batch ends.
# - The row clock (RU-150): after a probe item (a command with `probe.mjs ... --out <dir>`), m10/clock10.mjs --void
#   reads every rows file the item wrote; a WebKit cell whose rows come more than 12 ms apart is renamed aside (kept,
#   printed) and the item is taken once more.
# - The start load (RU-151): before each item the batch waits, as the guard's gate does, until the 1-minute load is 36
#   or less (up to 30 minutes). The item's start load is read the way the guard reads it (os.getloadavg()[0]) and logged
#   with the item. An item that starts over 36 is run and recorded, does not count, and is taken once more.
# An item not read after its second run is left unread and counted. Every run and read goes to logs/m10-q.log with its
# start load. Inner refusal (rc 75): the batch stops with 75. When every item reads, <batch-file>.done is written.
# H7: each item runs holding m10/q/.seat.lock (m10/seat10.py), so no Chromium run of the seat overlaps it.
import fcntl, glob, json, os, re, signal, subprocess, sys, time
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOG = os.path.join(H, "..", "logs", "m11m-q.log")
PORT = {"prev": 5591, "plant": 5594, "pprev": 5592, "base": 5593}  # base: part M, v11.0.2's page
batch = sys.argv[1]; tag = os.path.basename(batch)
def load(): return os.getloadavg()[0]
def log(s):
    with open(LOG, "a") as f: f.write(f"{time.strftime('%F %T')} {s} (load {load():.1f})\n")
def up(port): return subprocess.run(["curl", "-sf", "-o", "/dev/null", "-m", "5", f"http://127.0.0.1:{port}/"]).returncode == 0
mine = []
def ensure(kind):
    if kind not in PORT: return True
    was = up(PORT[kind])
    r = subprocess.run([os.path.join(H, "m10", "serve10.sh"), kind, "fresh"], capture_output=True, text=True)
    if was: return up(PORT[kind])
    ok = up(PORT[kind]); log(f"server {kind} {'up' if ok else 'DID NOT START'} [{tag}] {r.stdout.strip()}")
    if ok: mine.append(kind)
    return ok
def read(done):
    if done == "-": return False
    fs = glob.glob(os.path.join(H, done))
    return bool(fs) and all(os.path.getsize(f) > 0 for f in fs)
def clock(cmd, t0):
    m = re.search(r"probe\.mjs .*?--out (\S+)", cmd)
    if not m: return ""
    r = subprocess.run(["node", os.path.join(H, "m10", "clock10.mjs"), "--since", str(int(t0 * 1000)), os.path.join(H, m.group(1))], capture_output=True, text=True, cwd=H)
    return r.stdout.strip()
caf = subprocess.Popen(["caffeinate", "-d", "-i", "-w", str(os.getpid())])
subprocess.run(["caffeinate", "-u", "-t", "2"])
lines = [l.strip() for l in open(batch) if l.strip() and not l.startswith("#")]
log(f"batch {tag} up: {len(lines)} items in one WebKit lock, the display held awake (caffeinate pid {caf.pid})")
left, refused = 0, False
try:
    for l in lines:
        name, srv, eng, mins, done, cmd = l.split(None, 5)
        if read(done): log(f"skip (read) {name} [{tag}]"); continue
        for attempt in (1, 2):
            if not ensure(srv): time.sleep(30); continue
            seat = open(os.path.join(H, "m10", "q", ".seat.lock"), "a"); fcntl.flock(seat, fcntl.LOCK_EX)
            waited = 0
            while load() > 36 and waited < 1800:
                if waited == 0: log(f"waiting for the load to reach 36 [{tag}] {name}")
                time.sleep(15); waited += 15
            ld = load(); counts = ld <= 36
            log(f"run {attempt} [{srv} {eng}, {tag}] {name} start load {ld:.2f}{'' if counts else ' OVER 36: does not count'}: {cmd[:160]}")
            t0 = time.time()
            p = subprocess.Popen(["sh", "-c", cmd], cwd=H, env={**os.environ, "WK_HELD": "1"}, start_new_session=True)
            try: rc = p.wait(timeout=max(int(mins), 10) * 60)
            except subprocess.TimeoutExpired:
                try: os.killpg(p.pid, signal.SIGTERM); time.sleep(5); os.killpg(p.pid, signal.SIGKILL)
                except ProcessLookupError: pass
                p.wait(); rc = "timeout"
            seat.close()
            ck = clock(cmd, t0) if eng == "webkit" else ""
            for c in ck.splitlines(): log(f"  clock {name}: {c}")
            if rc == 75:
                refused = True; log(f"guard REFUSED (rc 75) inside {tag}"); break
            if read(done) and counts:
                log(f"read rc={rc} {name} [{tag}]"); break
            if read(done) and not counts and attempt == 1:
                for f in glob.glob(os.path.join(H, done)): os.rename(f, re.sub(r"\.rows\.json", f".rows-load-{ld:.0f}.json", f))
            log(f"NOT READ rc={rc} {name} [{tag}]{'' if counts else ' (start load over 36)'}")
        else:
            left += 1
        if refused: left += 1; break
finally:
    for k in mine: subprocess.run([os.path.join(H, "m10", "serve10.sh"), k, "stop"], capture_output=True)
    caf.terminate()
if left == 0: open(batch + ".done", "w").write(time.strftime("%F %T") + "\n")
log(f"batch {tag} down: {len(lines) - left} of {len(lines)} read")
sys.exit(75 if refused else (0 if left == 0 else 1))
