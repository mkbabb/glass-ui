"""guarded.next on a real browser: closed properly, abandoned by a killed script, cut off by the time limit.
What of the engine is alive when the guard returns. Chromium by run tag, WebKit by program (its lock allows one run).
usage: guarded [--exclusive webkit] -- python3 work/real.py chromium|webkit"""
import importlib.machinery as M, importlib.util as U, os, re, shutil, subprocess as sp, sys, tempfile, time
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); E = sys.argv[1]; G = D + "/guarded.next"
l = M.SourceFileLoader("n", G); n = U.module_from_spec(U.spec_from_loader("n", l)); l.exec_module(n)
T = tempfile.mkdtemp(prefix="guardreal-"); bad = 0
try:
    open(T + "/w.py", "w").write('import sys\ng=sys.argv[1]; sys.argv=sys.argv[1:]\nn={"__name__":"g","__file__":g}; exec(compile(open(g).read(),g,"exec"),n)\nn["load1"]=lambda:1.0\nn["main"]()\n')
    for how, lim, want in (("close", "2", 0), ("leave", "2", None), ("close", "0.05", 124)):
        h = f"{T}/{how}{lim}"; os.makedirs(h + "/log"); open(h + "/zone-kalloc1024", "w").write(f"1000 {int(time.time())}")
        p = sp.Popen([sys.executable, T + "/w.py", G, "--timeout", lim, "--", "node", D + "/cost/page.mjs", E, how], env=dict(os.environ, GUARD_HOME=h), stdout=sp.DEVNULL, stderr=sp.DEVNULL)
        def engine():
            t = n.proc_table(); ids = {f[:-5] for f in os.listdir(h + "/runs")} if os.path.isdir(h + "/runs") else set(); g = n.tag_map(t)
            return {(q, t[q].start): t[q].ppid for q in t if t[q].start and "ms-playwright/" + E in n.exe(q).replace("chromium_headless_shell", "chromium") and (E == "webkit" or g.get(q) in ids)}
        seen = {}
        while p.poll() is None: seen.update(engine()); time.sleep(.2)
        left = [k for k in seen if (q := n.read_proc(k[0])) and q.start == k[1]]
        good = len(seen) > 1 and not left and (want is None or p.returncode == want); bad += not good
        print("ok  " if good else "FAIL", E, how, f"limit {lim} min: exit {p.returncode}, engine processes seen {len(seen)} ({sum(v == 1 for v in seen.values())} started by launchd), alive when the guard returned {len(left)} |", open(h + "/log/guarded.log").read().splitlines()[-1].split(" rc=")[-1], flush=True)
finally: shutil.rmtree(T, ignore_errors=True)
print(time.strftime("%d %B %H:%M:%S")); sys.exit(bool(bad))
