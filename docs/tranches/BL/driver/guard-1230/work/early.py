"""guarded.next, the script killed while its real browser is starting: what of the engine is alive when the guard returns and 3 s later.
usage: guarded [--exclusive webkit] -- python3 work/early.py chromium|webkit"""
import importlib.machinery as M, importlib.util as U, os, shutil, subprocess as sp, sys, tempfile, time
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); E = sys.argv[1]; G = D + "/guarded.next"
l = M.SourceFileLoader("n", G); n = U.module_from_spec(U.spec_from_loader("n", l)); l.exec_module(n)
T = tempfile.mkdtemp(prefix="guardearly-"); bad = met = 0
try:
    open(T + "/w.py", "w").write('import sys\ng=sys.argv[1]; sys.argv=sys.argv[1:]\nn={"__name__":"g","__file__":g}; exec(compile(open(g).read(),g,"exec"),n)\nn["load1"]=lambda:1.0\nn["main"]()\n')
    for ms in (150, 250, 350, 450, 600, 800, 1100):
        h = f"{T}/{ms}"; os.makedirs(h + "/log"); open(h + "/zone-kalloc1024", "w").write(f"1000 {int(time.time())}"); ids = set()
        # exec node, and a sibling-free timer inside node itself: --import kills the process at ms, with no cleanup of its own
        k = f"data:text/javascript,setTimeout(()=>process.kill(process.pid,'SIGKILL'),{ms})"
        p = sp.Popen([sys.executable, T + "/w.py", G, "--timeout", "2", "--", "node", "--import", k, D + "/cost/page.mjs", E, "leave"], env=dict(os.environ, GUARD_HOME=h), stdout=sp.DEVNULL, stderr=sp.DEVNULL)
        def engine():
            t = n.proc_table(); ids.update(f[:-5] for f in (os.listdir(h + "/runs") if os.path.isdir(h + "/runs") else [])); g = n.tag_map(t)
            return {(q, t[q].start) for q in t if t[q].start and "ms-playwright/" + E in n.exe(q).replace("chromium_headless_shell", "chromium") and (E == "webkit" or g.get(q) in ids)}
        seen = set()
        while p.poll() is None: seen |= engine(); time.sleep(.05)
        now = engine(); time.sleep(3); late = engine(); bad += bool(now or late); met += bool(seen)
        print("FAIL" if now or late else "ok  ", E, f"killed at {ms} ms: exit {p.returncode}, engine processes seen {len(seen)}, alive at return {len(now)}, 3 s later {len(late)}", flush=True)
finally: shutil.rmtree(T, ignore_errors=True)
print(f"browser met in {met} of 7 |", time.strftime("%d %B %H:%M:%S")); sys.exit(bool(bad) or met < 2)
