# g14snap15m.py: MEASURE-15 part M, m13m/g14snap13m.py on the fourteenth's G-14 rows (logs/m10-pw/m15m-*, logs/m15m/g14m).
# g14snap13m.py: MEASURE-13 part M, g14master12m.py on v11.3.1 (the matching tag, .m13-1131, laid by m13m; the tip read from logs/m10-pw/m13m-*). Its header: g14master12m.py: MEASURE-12 part M, v11.3.0s re-taken snapshot (.m12-1130, the tag's archive laid by m11m/g16fix11m.sh; RULINGS-11 item M); the tip's failures from logs/m10-pw/m12m-*; out logs/m12m-g14m/. g14master11m.py: MEASURE-11 part M, master's re-taken snapshot is v11.2.2 (.m11-1122, the tag's archive; RULINGS-10 G-14). g14master10m.py: MEASURE-10 part M, G-14's comparison with master's re-taken snapshot. Master's src
# and tests-visual equal v11.2.0's (logs/m11m-m0.txt), so the snapshot is read on .v11.2.0, the `git archive` of v11.2.0
# that G-16's fixture used (pm/g16fix.sh), with its own dev server on 5595 started by the config's webServer inside the
# guarded run. Only the tests that fail on the tip are run there, by title, in the projects they fail in (`-g`, the
# titles regex-escaped), so the tip's failures are each read against master's.
#   list     the tip's failures from logs/m10-pw/m11m-*.tip.<engine>.json (a test that ended on its own timeout is
#            judged by its re-read, RU-167), grouped by spec file, engine and project
#   run      each group on .v11.2.0 under the guard (`--exclusive webkit` for WebKit), JSON to logs/m11m-g14m/
#   compare  each tip failure against master's result for the same title and project: "master fails too" (not
#            counted), "master passes" (a failure the snapshot lacks: counted), or "not on master" (a test master lacks)
# Master's earlier webkit-touch snapshot (aeb6f3ee7, logs/m9m-g14-master-webkit-*.log) is printed beside (RU-184).
import glob, json, os, re, subprocess, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); L = os.path.join(H, "..", "logs")
W = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8"; M = W + "/.m15-1140"; G = os.path.expanduser("~/.claude/guard/guarded")
OUT = os.path.join(L, "m15m", "g14m"); os.makedirs(OUT, exist_ok=True)

def results(f):
    out = []
    def walk(s):
        for sp in s.get("specs", []):
            for t in sp["tests"]:
                st = t["results"][-1]["status"] if t["results"] else "skipped"
                out.append((t["projectName"], sp["file"], sp["line"], sp["title"], st))
        for c in s.get("suites", []): walk(c)
    try: d = json.load(open(f))
    except Exception: return out
    for s in d.get("suites", []): walk(s)
    return out

def tipfails():
    fails = []
    for f in sorted(glob.glob(os.path.join(L, "m10-pw", "m15m-*.tip.*.json"))):
        if f.endswith(".reread.json"): continue
        eng = f.split(".")[-2]; rr = f[:-5] + ".reread.json"
        reread = {(p, fi, ti): st for p, fi, ln, ti, st in results(rr)} if os.path.exists(rr) else {}
        cfg = open(f[:-5] + ".log").readline().split()[4] if os.path.exists(f[:-5] + ".log") else ""
        for p, fi, ln, ti, st in results(f):
            st2 = reread.get((p, fi, ti), st)
            if st2 in ("failed", "timedOut", "interrupted"): fails.append(dict(engine=eng, project=p, file=fi, line=ln, title=ti, status=st2, first=st, cfg=cfg))
    return fails

def groups(fails):
    g = {}
    for x in fails: g.setdefault((x["engine"], x["cfg"], x["file"]), []).append(x)
    return g

if __name__ == "__main__":
    act = sys.argv[1]
    fails = tipfails(); gs = groups(fails)
    if act == "list":
        for (e, c, fi), xs in gs.items():
            print(f"{e} {c} {fi}: {len(xs)}")
            for x in xs: print(f"   {x['project']:22} :{x['line']} {x['status']}{' (re-read)' if x['first'] != x['status'] else ''} {x['title'][:110]}")
    elif act == "run":
        if not os.path.isdir(M): sys.exit(".m15-1140 missing")
        for k, ((e, c, fi), xs) in enumerate(gs.items()):
            if fi.startswith("m10-g14"): continue   # the tenth's own spec: master has no such file
            spec = os.path.join(M, "tests-visual", fi)
            if not os.path.exists(spec): print("not on master:", fi); continue
            cfgm = c if os.path.exists(os.path.join(M, "tests-visual", c)) else "playwright.config.ts"
            titles = sorted({x["title"] for x in xs}); projs = sorted({x["project"] for x in xs})
            # 2026-12-14 resume: ask only for the projects master's config defines (v11.2.2's configs have no
            # webkit-touch; asking for it failed the whole WebKit leg on 12-09). A project master lacks stays "not on master".
            # 2026-12-15: a config that spreads webkit-2287.config (which maps playwright.config's projects) names no
            # project itself, so the text read is the config with every local config it imports, followed down.
            def cfgtext(name, seen=()):
                fp = os.path.join(M, "tests-visual", name if name.endswith(".ts") else name + ".ts")
                if fp in seen or not os.path.exists(fp): return ""
                t = open(fp).read()
                return t + "".join(cfgtext(m, seen + (fp,)) for m in re.findall(r'from\s+["\']\./([\w.-]+)["\']', t))
            ctext = cfgtext(cfgm)
            projs = [p for p in projs if re.search(r"name:\s*['\"]" + re.escape(p) + r"['\"]", ctext)]
            if not projs: print("no project master defines:", e, fi); continue
            rx = "|".join(re.escape(t) for t in titles)
            jo = os.path.join(OUT, f"{k:02d}-{e}-{fi.replace('/', '_')}.json")
            if os.path.exists(jo) and os.path.getsize(jo) > 0: print("read", jo); continue
            fl = ["--exclusive", "webkit"] if e == "webkit" and os.environ.get("WK_HELD") != "1" else []
            cmd = [G, *fl, "--timeout", "60", "--", "bash", os.path.join(H, "m15m", "dev15m.sh"), M, "5596", "--", "sh", "-c", 'cd "$0" && exec "$@"', M, "node", "node_modules/@playwright/test/cli.js", "test", "-c", f"tests-visual/{cfgm}", fi, "-g", rx,
                   *[f"--project={p}" for p in projs], "--workers=1", "--retries=0", "--reporter=list,json", f"--output={M}/.pw-out"]
            env = {**os.environ, "NODE_OPTIONS": "" if e == "webkit" else f"--require {H}/m15/gpu15.cjs", "GPU14_LOG": f"{L}/m15m/renderer-g14.log", "GLASS_UI_DEMO_URL": "http://127.0.0.1:5596", "PLAYWRIGHT_JSON_OUTPUT_NAME": jo, "RO_LOOP_WEBKIT": "1"}
            with open(jo[:-5] + ".log", "w") as lg:
                lg.write(f"== v11.4.0's tree {e} {cfgm} {fi} {projs} load {os.getloadavg()[0]:.1f}\n"); lg.flush()
                r = subprocess.run(cmd, cwd=M, env=env, stdout=lg, stderr=subprocess.STDOUT)
            print(e, fi, "rc", r.returncode)
            if r.returncode == 75: sys.exit(75)
    elif act == "compare":
        mres = {}
        for f in glob.glob(os.path.join(OUT, "*.json")):
            for p, fi, ln, ti, st in results(f): mres[(p, fi, ti)] = st
        counted = 0
        for (e, c, fi), xs in gs.items():
            print(f"== {e} {fi}")
            for x in xs:
                m = mres.get((x["project"], x["file"], x["title"]))
                v = "the tenth's own spec (no master)" if fi.startswith("m10-g14") else ("not on master" if m is None else ("master fails too" if m in ("failed", "timedOut", "interrupted") else f"master {m}: a failure the snapshot lacks"))
                if m is not None and m not in ("failed", "timedOut", "interrupted"): counted += 1
                print(f"   {x['project']:22} :{x['line']} tip {x['status']} | {v} | {x['title'][:100]}")
        print(f"tip failures {len(fails)}; failures master's snapshot lacks: {counted}")
        print("== master's earlier webkit-touch snapshot (aeb6f3ee7), printed (RU-184)")
        for f in sorted(glob.glob(os.path.join(L, "m9m-g14-master-webkit-*.log"))):
            for l in open(f):
                if re.search(r"✘|^\s+\d+ (failed|passed)", l): print("  ", os.path.basename(f), l.rstrip()[:160])
