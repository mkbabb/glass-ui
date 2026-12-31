"""The cases behind selftest.sh. Each has a scratch GUARD_HOME of its own; they run side by side.
The guard under test is started through a short wrapper that (a) counts every process the guard
starts, by Python's audit hook, and (b) reads load and free memory from two files in the scratch
home, so that the load of the real machine decides nothing here. All else is the guard's own code."""
import json, os, re, resource, shutil, signal, subprocess as sp, sys, tempfile, threading, time
from concurrent.futures import ThreadPoolExecutor
D = os.path.dirname(os.path.abspath(__file__))
NEW, OLD = os.environ.get("NEXT") or f"{D}/guarded.next", f"{D}/cost/guarded.now"
T = tempfile.mkdtemp(prefix="guardtest-")
WRAP = '''import os, sys
g = sys.argv[1]; h = os.path.dirname(os.path.dirname(g))
def hook(e, a):
    if e in ("subprocess.Popen", "os.posix_spawn", "os.fork", "os.system"): open(h + "/starts", "a").write(e + "\\n")
sys.addaudithook(hook)
sys.argv = sys.argv[1:]
n = {"__name__": "guard_under_test", "__file__": g}
exec(compile(open(g).read(), g, "exec"), n)
n["load1"] = lambda: float(open(h + "/load").read() or 1)
n["mem_free_pct"] = lambda: int(open(h + "/mem").read() or 80)
if os.path.exists(h + "/change.py"): exec(open(h + "/change.py").read())   # a case may stage what the guard reads
n["main"]()
'''
open(f"{T}/wrap.py", "w").write(WRAP)


class Home:
    def __init__(self, name):
        self.h = f"{T}/{name}"; self.procs = []
        os.makedirs(f"{self.h}/guard"); os.makedirs(f"{self.h}/log"); os.makedirs(f"{self.h}/slots")
        for g, n in ((NEW, "guarded"), (OLD, "guarded-old")): shutil.copy(g, f"{self.h}/guard/{n}")
        self.put("load", 1); self.put("mem", 80); self.zone(1000)
        open(f"{self.h}/order", "w").close()
    def put(self, f, v): open(f"{self.h}/{f}.t", "w").write(str(v)); os.replace(f"{self.h}/{f}.t", f"{self.h}/{f}")
    def zone(self, n, age=0): self.put("zone-kalloc1024", f"{n} {int(time.time() - age)}")
    def argv(self, old, *a): return [sys.executable, f"{T}/wrap.py", f"{self.h}/guard/guarded{'-old' if old else ''}", *a]
    def env(self, **e): return {k: v for k, v in {**os.environ, "GUARD_HOME": self.h, "GUARD_ZONE_STALE_OK": "1", **e}.items() if v is not None}
    def go(self, *a, old=False, **e):
        p = sp.Popen(self.argv(old, *a), env=self.env(**e), stdout=sp.PIPE, stderr=sp.PIPE, text=True); self.procs.append(p); return p
    def run(self, *a, **k):
        t = time.time(); p = self.go(*a, **k); out, err = p.communicate(); return p.returncode, out.strip(), err, time.time() - t
    def job(self, name, secs, *a, **k):
        "a run that writes when it starts and ends"
        return self.go(*a, "--", "sh", "-c", f"echo + {name} $(date +%s) >> {self.h}/order; sleep {secs}; echo - {name} >> {self.h}/order", **k)
    def marks(self): return [l.split() for l in open(f"{self.h}/order")]
    def started(self): return [l[1] for l in self.marks() if l[0] == "+"]
    def most(self, only=""):
        n = m = 0
        for l in self.marks():
            if only in l[1]: n += 1 if l[0] == "+" else -1; m = max(m, n)
        return m
    def log(self): return open(f"{self.h}/log/guarded.log").read()
    def tickets(self, pool): d = f"{self.h}/slots/{pool}"; return os.listdir(d) if os.path.isdir(d) else []
    def close(self):
        for p in self.procs:
            if p.poll() is None: p.send_signal(signal.SIGCONT); p.terminate()


def until(f, secs=20):
    t = time.time()
    while time.time() - t < secs:
        if f(): return True
        time.sleep(.05)
    return False
def alive(pid): return bool(sp.run(["ps", "-o", "stat=", "-p", str(pid)], capture_output=True, text=True).stdout.strip().strip("Z+sN"))
CASES, OUT, LOCK = {}, [], threading.Lock()
def case(f): CASES[f.__name__] = f; return f
def ok(what, good, seen=""):
    with LOCK: OUT.append(good); print(f"{'ok  ' if good else 'FAIL'} {time.time() - T0:5.1f}s  {what}{'' if good and not seen else f'  [{seen}]'}", flush=True)


@case
def order():
    h = Home("order"); e = {"GUARD_SLOTS": "1"}
    h.job("busy", 4, **e); until(h.started); p = {}
    # four tickets that stand for nobody: a dead pid, a pid that now belongs to a later process or to root, a guard already running
    os.makedirs(f"{h.h}/slots/queue", exist_ok=True); q = f"{h.h}/slots/queue/"
    s = sp.Popen(["sleep", "60"]); h.procs.append(s); dead = sp.Popen(["true"]); dead.wait(); r = sp.Popen(["sleep", "60"]); h.procs.append(r)
    for i, pid in ((0, 1), (1, dead.pid), (2, s.pid), (3, r.pid)): open(f"{q}{i:020.6f}-{pid}", "w").close()
    os.utime(f"{q}{2:020.6f}-{s.pid}", (1e9, 1e9))                # filed long before that process started
    json.dump({"run_id": "0", "guarded_pid": r.pid}, open(f"{h.h}/runs/0.json", "w"))
    for n in "abcdef":
        p[n] = h.job(n, .3, **e); until(lambda: any(t.endswith(f"-{p[n].pid}") for t in h.tickets("queue")))
    p["b"].kill(); p["b"].wait(); p["d"].send_signal(signal.SIGSTOP)
    until(lambda: "f" in h.started()); p["d"].send_signal(signal.SIGCONT); until(lambda: "d" in h.started())
    ok("order: first come first served; a killed waiter (b), a stopped one (d) and four stale tickets do not hold the line", h.started() == ["busy", "a", "c", "e", "f", "d"], " ".join(h.started()))
    until(lambda: all(x.poll() is not None for k, x in p.items()))
    ok("order: every ticket is gone but the running guard's", [t for t in h.tickets("queue") if not t.endswith(f"-{r.pid}")] == [], h.tickets("queue"))
    ok("order: a run that waited says how long and for what", re.search(r" line \w+ lock=0s slot=\d+s headroom=0s why=-\n", h.log()) is not None)
    h.close()


@case
def holder():
    for pool, name, e in (("browser", "webkit", {"GUARD_BROWSER_SLOTS": "2"}), ("heavy", "perf", {"GUARD_SLOTS": "2"})):
        h = Home("holder-" + name); ex = lambda x: ("--exclusive", x)
        cmd = "playwright" if pool == "browser" else "plain"       # the word that sends a run to the browser pool
        j = lambda n, s, *x: h.go(*x, "--", "sh", "-c", f"echo + {n} >> {h.h}/order; sleep {s}; echo - {n} >> {h.h}/order # {cmd}", **e)
        j("busy1", 3); j("busy2", 4); until(lambda: len(h.started()) == 2); q = "queue-browser" if pool == "browser" else "queue"
        for i, (n, x) in enumerate((("w1", ()), ("w2", ()), ("w3", ()), ("invented", ex("mine")), ("HOLDER", ex(name)))):
            j(n, 1.5, *x); until(lambda: len(h.tickets(q)) == i + 1)
        until(lambda: len(h.started()) == 7)
        ok(f"holder: {name}'s holder arrived last and took the first free slot; an invented lock name kept its place", h.started()[2:] == ["HOLDER", "w1", "w2", "w3", "invented"], " ".join(h.started()))
        ok(f"holder: never more than 2 in 2 {pool} slots", until(lambda: len(h.marks()) == 14) and h.most() == 2, h.most()); h.close()


@case
def callers():
    "outside a scratch home a caller's own slot count changes nothing. HOME is moved, so ~/.claude/guard is the scratch folder"
    h = Home("callers"); os.makedirs(f"{h.h}/home/.claude"); os.symlink(h.h, f"{h.h}/home/.claude/guard"); e = {"GUARD_HOME": None, "HOME": f"{h.h}/home"}; p = []
    for i, n in enumerate(("1", "0", "50", None, "1", "50", None)): p.append(h.job(f"r{i}", 3, GUARD_SLOTS=n, **e)); until(lambda: len(h.started()) + len(h.tickets("queue")) > i)
    done = until(lambda: len(h.marks()) == 14); ok("callers: runs asking for 1, 0 or 50 slots neither hold the line nor get more than five", done and h.most() == 5 and h.started()[0] == "r0" and set(h.started()[:5]) == {f"r{i}" for i in range(5)}, f"{' '.join(h.started())}, at most {h.most()}")
    ok("callers: a run is told that its slot count is not used", "GUARD_SLOTS=0 is not used: the pool has 5 slots" in p[1].communicate()[1]); h.close()


@case
def staged():
    # a pid with this run's tag changes hands before the tags are read again: the newcomer is not this run's
    h = Home("staged"); s = sp.Popen(["sleep", "60"], start_new_session=True); h.procs.append(s)
    open(f"{h.h}/change.py", "w").write(f"""from types import SimpleNamespace as N
table, tags, k = n["proc_table"], n["tag_map"], [0]
n["uuid"] = N(uuid4=lambda: N(hex="a1b2c3d4e5"))
def first():
    t = table(); k[0] += 1
    if k[0] == 1: t[{s.pid}] = t[{s.pid}]._replace(start=(1, 0))
    return t
n["proc_table"] = first
n["tag_map"] = lambda t: {{**tags(t), **({{{s.pid}: "a1b2c3d4e5"}} if k[0] == 1 else {{}})}}
""")
    rc = h.run("--light", "--", "sleep", "2")[0]; ok("staged: a stranger that got the pid of one of the run's processes is left alone", rc == 0 and s.poll() is None and " a1b2c3d4e5 rc=0" in h.log()); h.close()
    h = Home("clock"); h.put("skew", 0); open(f"{h.h}/change.py", "w").write("""import time as T
class Clock:
    def __getattr__(s, k): return getattr(T, k)
    def time(s): return T.time() + float(open(h + "/skew").read())
n["time"] = Clock()
""")
    p = h.go("--light", "--", sys.executable, "-c", "import time;time.sleep(3);b=bytearray(300<<20)\nfor i in range(0,len(b),4096): b[i]=1\ntime.sleep(3)"); time.sleep(1.5); h.put("skew", -3600); p.wait()
    g = re.search(r" rc=0 .*footGB=([\d.]+)$", h.log().splitlines()[-1]); ok("staged: with the clock set back an hour, processor and memory are still read", g and float(g[1]) > .25, h.log().splitlines()[-1].split(" rc=")[-1]); h.close()


@case
def mixed():
    "old and new guards on the same slots, locks and tickets"
    h = Home("mixed"); e = {"GUARD_BROWSER_SLOTS": "2"}
    j = lambda n, s, old, *x: h.go(*x, "--", "sh", "-c", f"echo + {n} >> {h.h}/order; sleep {s}; echo - {n} >> {h.h}/order # playwright", old=old, **e)
    j("old0", 3, True); j("new0", 4, False); until(lambda: len(h.started()) == 2); n = 0
    for i in range(1, 5):
        j(f"new{i}", 1, False); j(f"old{i}", 1, True); n += 2; until(lambda: len(h.tickets("queue-browser")) == n)
    j("oldwk", 1, True, "--exclusive", "webkit"); time.sleep(.5); j("newwk", 1, False, "--exclusive", "webkit"); j("oldwk2", 1, True, "--exclusive", "webkit")
    done = until(lambda: len(h.marks()) == 26, 60)
    ok("mixed: 5 old and 5 new guards, and 2 old and 1 new holder of the webkit lock, all ran", done, " ".join(h.started()))
    ok("mixed: never more than 2 in 2 slots, never two under the webkit lock", (h.most(), h.most("wk")) == (2, 1), (h.most(), h.most("wk")))
    until(lambda: not h.tickets("queue-browser"), 10); ok("mixed: no ticket is left", not h.tickets("queue-browser")); h.close()


@case
def limits():
    h = Home("limits")
    rc, _o, err, t = h.run("--light", "--rss-gb", "0.3", "--", sys.executable, "-c", "import time;b=bytearray(700<<20)\nfor i in range(0,len(b),4096): b[i]=1\ntime.sleep(60)")
    ok("limits: over the memory cap, killed with 137 and the largest process named", rc == 137 and "over the 0.3 GB cap; largest: " in err and "ython" in err, f"rc {rc}, {t:.1f} s")
    rc, _o, err, t = h.run("--light", "--timeout", "0.05", "--", "sleep", "60")
    ok("limits: past the timeout, 124", rc == 124 and "timeout after 0.05 min" in err, f"rc {rc}, {t:.1f} s")
    _r, _o, err, _t = h.run("--light", "--timeout", "200", "--rss-gb", "64", "--", "true")
    ok("limits: 200 min and 64 GB are clamped to 90 and 24", "timeout clamped 200->90" in err and "rss-gb clamped 64->24" in err)
    ok("limits: GUARD_ALLOW_LONG=1 still lifts both", "clamped" not in h.run("--light", "--timeout", "200", "--rss-gb", "64", "--", "true", GUARD_ALLOW_LONG="1")[2])
    h.zone(20_000_000); r = [h.run("--", "true")[0], h.run("--light", "--", "true")[0], h.run("--light", "--", "echo", "playwright")[0]]
    h.zone(19_999_999); r += [h.run("--", "true")[0]]; ok("limits: at 20M in the kernel zone heavy, light and browser runs are refused (75); below it they run", r == [75, 75, 75, 0], r)
    h.zone(1000); h.put("DISK-LOW", "29 GB"); r = [h.run("--", "true")[0], h.run("--light", "--", "echo", "playwright")[0], h.run("--light", "--", "true")[0]]
    ok("limits: disk low refuses heavy and browser runs, not light", r == [75, 75, 0], r); os.unlink(f"{h.h}/DISK-LOW")
    s = open(NEW).read(); o = open(OLD).read(); same = [r'ZONE_STOP = 20_000_000', r'ZONE_STOP_LIGHT = 20_000_000', 'ZONE_STALE = 180', '"GUARD_RSS_GB", 16)', '"GUARD_TIMEOUT_MIN", 45)', '"GUARD_CPU_CORES", 8)', '"GUARD_BROWSER_SLOTS", 6)', '"GUARD_SLOTS", 5)', 'load1() > 4 * cores', 'nprocs() >= 2600', 'mem_free_pct() < 20', 'load1() > 2 * cores', 'nprocs() >= 2200', 'waited < 1800']
    ok("limits: every number and variable is in both files", all(x in s and x in o for x in same), [x for x in same if x not in s or x not in o] or "")
    flags = lambda x: re.findall(r'add_argument\("([^"]+)"', x); ok("limits: the same flags", flags(s) == flags(o)); h.close()


@case
def headroom():
    h = Home("headroom"); h.put("load", 100); p = h.go("--", "true"); q = h.go("--light", "--", "true"); time.sleep(3)
    held = p.poll() is None and q.poll() is None; h.put("load", 40); t = time.time(); until(lambda: q.poll() is not None, 9); light = q.poll() == 0 and p.poll() is None
    h.put("load", 20); h.put("mem", 10); time.sleep(6); mem = p.poll() is None; h.put("mem", 60); until(lambda: p.poll() is not None, 9)
    ok("headroom: at load 100 both wait; at 40 light goes; heavy goes only at 36 or less with 20% of memory free", held and light and mem and p.poll() == 0)
    ok("headroom: the wait and its reason are in the log", re.search(r" line \w+ lock=0s slot=0s headroom=\d+s why=load 100 > 36\n", h.log()) and re.search(r"heavy waited=[1-9]\d*s load=\d+ memfree=\d+% swap=\d+% procs=\d+ cmd=true", h.log())); h.close()


KID = "import subprocess,sys,time;p=subprocess.Popen({cmd},start_new_session=True);print(p.pid,flush=True);time.sleep({s})"
@case
def leftovers():
    h = Home("leftovers"); py = sys.executable
    pid = int(h.run("--light", "--", py, "-c", KID.format(cmd=["sleep", "77"], s=2))[1]); ok("leftovers: a child in its own session is stopped", not alive(pid))
    pid = int(h.run("--light", "--", py, "-c", KID.format(cmd=[py, "-c", "import time;time.sleep(78)"], s=0))[1]); ok("leftovers: one that left before the first look is stopped, by its tag", not alive(pid))
    # its environment is empty and its parent is gone: only the process group finds it
    pid = int(h.run("--light", "--", "sh", "-c", "env -i sleep 76 >/dev/null 2>&1 & echo $!")[1]); ok("leftovers: one with no tag and no parent is stopped, by its group", not alive(pid))
    rc, o, _e, t = h.run("--light", "--", py, "-c", KID.format(cmd=[py, "-c", "import signal,time;signal.signal(15,signal.SIG_IGN);time.sleep(79)"], s=2)); ok("leftovers: one that ignores the first signal gets the second, 3 s later", not alive(int(o)) and t > 4 and "leftovers_killed=1 " in h.log(), f"{t:.1f} s")
    s = sp.run(["bash", "-c", " ".join(f"'{x}'" for x in h.argv(False, "--light", "--", "sleep", "80")) + " >/dev/null 2>&1 & echo $!; sleep 2"], env=h.env(), capture_output=True, text=True)
    g = int(s.stdout); ok("leftovers: when the caller dies the run ends", until(lambda: not alive(g), 8) and "reason=caller died" in h.log())
    for sig in (signal.SIGTERM, signal.SIGINT, signal.SIGHUP):
        p = h.go("--light", "--", "sh", "-c", "echo $$; sleep 81; true"); pid = int(p.stdout.readline()); time.sleep(.6); p.send_signal(sig); rc = p.wait(); ok(f"leftovers: {sig.name} to the guard stops the run, exit {128 + sig}", rc == 128 + sig and not alive(pid), rc)
    rc = [h.run("--light", "--", "sh", "-c", f"exit {n}")[0] for n in (0, 1, 7)]; ok("leftovers: the command's own exit code comes back", rc == [0, 1, 7], rc)
    ok("leftovers: no run marker is left", os.listdir(f"{h.h}/runs") == []); h.close()


@case
def records():
    h = Home("records"); p = h.go("--light", "--", "sh", "-c", "echo $GUARDED_RUN; sleep 4"); rid = p.stdout.readline().strip(); f = f"{h.h}/runs/{rid}.json"
    until(lambda: os.path.exists(f)); m = json.load(open(f)); ps = " ".join(sp.run(["ps", "-o", "lstart=", "-p", str(p.pid)], capture_output=True, text=True).stdout.split())
    ok("records: the marker has every key, and the start time is the one ps prints", set(m) == {"run_id", "guarded_pid", "guarded_lstart", "child_pgid", "lstart", "deadline", "mode", "cwd", "zone_start", "cmd"} and m["guarded_lstart"] == ps and m["guarded_pid"] == p.pid, m["guarded_lstart"]); p.wait()
    r = open(f"{h.h}/log/zone-runs.pending").read().rstrip("\n").split("\t"); ok("records: the zone row has its ten fields", len(r) == 10 and r[0] == rid)
    _r, used, _e, wall = h.run("--light", "--", sys.executable, "-c", "import time;b=bytearray(500<<20)\nfor i in range(0,len(b),4096): b[i]=1\nt=time.time()\nwhile time.time()-t<4: pass\nprint(time.process_time())")
    e = h.log().splitlines()[-1]; g = re.search(r" end \w+ rc=0 reason=- leftovers_killed=0 peakGB=([\d.]+) peakCPU=(\d+)% cpu60=\d+% footGB=([\d.]+)$", e)
    ok("records: the end line has its old fields; 500 MB and one busy core read as such", g and .45 < float(g[1]) < .7 and .7 * 100 * float(used) / wall < int(g[2]) < 115 and .45 < float(g[3]) < .7, e.split(" rc=")[-1] + f"; the command's own count: {float(used):.1f} s in {wall:.1f} s")
    os.makedirs(f"{h.h}/chrome-headless-shell"); c = f"{h.h}/chrome-headless-shell/x"; open(c + ".c", "w").write("#include <unistd.h>\nint main(){sleep(2);}"); sp.run(["cc", "-o", c, c + ".c"], check=True); os.symlink(c, f"{h.h}/x")
    h.run("--light", "--", f"{h.h}/x"); ok("records: a light run that grows a browser is still written down", "browser-in-light run=" in h.log())
    # a guard that is killed outright: the reaper reads its marker and finds its processes
    p = h.go("--light", "--", sys.executable, "-c", "import time;time.sleep(83)"); until(lambda: os.path.isdir(f"{h.h}/runs") and os.listdir(f"{h.h}/runs")); m = json.load(open(f"{h.h}/runs/" + os.listdir(f"{h.h}/runs")[0])); time.sleep(.5); p.kill(); p.wait(); h.zone(1000)
    o = sp.run([sys.executable, f"{D}/reap-orphans.next", "--dry-run"], env=h.env(), capture_output=True, text=True).stdout
    ok("records: a guard killed outright: the reaper lists its run", f"kill {m['child_pgid']} (run {m['run_id']}: guarded dead" in o, o[:200]); os.killpg(m["child_pgid"], 9)
    src = open(f"{D}/reap-orphans.next").read(); G = eval(re.search(r"^GUARD = (.*)$", src, re.M)[1]); py = "/opt/homebrew/Cellar/python@3.15/3.15.2/Resources/Python.app/Contents/MacOS/Python"
    ok("records: the reaper takes a waiting guard for a guard, and a browser for a browser", G.match(f"{py} /Users/x/.claude/guard/guarded -- a ms-playwright/b") and not G.match("/x/ms-playwright/chrome --remote-debugging-pipe /guard/guarded ") and not G.match(f"{py} probe.py ms-playwright/")); h.close()


@case
def renice():
    h = Home("renice"); p = h.go("--light", "--cpu-cores", "0.05", "--", sys.executable, "-c", "import time,os\nfor i in range(4500):\n  if os.nice(0)>=10: break\n  t=time.time()\n  while time.time()-t<.003: pass\n  time.sleep(.017)\nprint(os.nice(0))"); o = p.communicate()[0]
    ok("renice: over --cpu-cores for 60 s, the tree goes to nice 10 once and is not killed", p.returncode == 0 and int(o) >= 10 and h.log().count(" renice ") == 1 and " reniced footGB=" in h.log(), f"nice {o.strip()}"); h.close()


@case
def cost():
    r = {}
    for old in (True, False):
        h = Home("cost-" + ("old" if old else "new"))
        def one(*a):
            open(f"{h.h}/starts", "w").close(); t = time.time(); _p, st, ru = os.wait4(os.posix_spawn(sys.executable, h.argv(old, *a), h.env()), 0); return time.time() - t, ru.ru_utime + ru.ru_stime, len(open(f"{h.h}/starts").readlines()) - 1
        r[old] = one("--light", "--", "true"), one("--light", "--", "sleep", "15"); h.close()
    for i, n in enumerate(("`true`", "`sleep 15`")):
        (w0, c0, s0), (w1, c1, s1) = r[True][i], r[False][i]; ok(f"cost: {n}: processes started beside the command {s0} -> {s1}, a second {s0 / w0:.2f} -> {s1 / w1:.2f}; processor {c0:.2f} -> {c1:.2f} s; wall {w0:.1f} -> {w1:.1f} s", s1 == 0 and c1 < c0)


T0 = time.time(); pick = sys.argv[1:] or list(CASES)
def guarded_case(n):
    try: CASES[n]()
    except Exception as e: ok(f"{n}: stopped with {type(e).__name__}: {e} at line {e.__traceback__.tb_next.tb_lineno}", False)
try:
    with ThreadPoolExecutor(len(CASES)) as x: list(x.map(guarded_case, pick))
finally:
    shutil.rmtree(T, ignore_errors=True)
print(f"{sum(map(bool, OUT))} of {len(OUT)} passed in {time.time() - T0:.0f} s, {time.strftime('%d %B %H:%M:%S')}"); sys.exit(not all(OUT))
