# g14_15.py wait | run <tree> <label> <engine> <round> | judge: the fifteenth pass, H.3 (RU-446 as amended M14-4). `run`, inside a guarded
# run: starts at a load of 6 or under (`wait`, outside any lock, waits for it; over it the round is given back, exit 86), starts the tree's dev server (m13m/dev13m.sh), and runs the
# tests that failed on the fourteenth's tip and are open: Chromium's 32 film and fade tests (release-11-1-1.config.ts) and
# release-10-1-1.spec.ts's sheet test; WebKit's release-11-1-1.spec.ts "closed and reopened mid-exit" pair. The flags of
# m14/gpu.cjs go on both trees (gpu15.cjs, which patches the Playwright the tree itself loads). `judge`: per test the
# failures of five on each tree; a fault if the tip fails two or more of five more than the published tree; and the
# rounds' totals, RED if the tip's mean is over the published tree's worst (R14-6, M14-4). Logs: logs/m15/g14/.
import glob, json, os, re, subprocess, sys, time
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); L = os.path.join(H, "..", "logs", "m15", "g14"); os.makedirs(L, exist_ok=True)
sys.path.insert(0, os.path.join(H, "m14m"))
import g14snap14m as S
MX = os.path.join(H, "m15", "q", "g14", "max")
MAX = float(open(MX).read()) if os.path.exists(MX) else 6.0  # the start load the ruling asks; a higher one in q/g14/max reads rounds the ruling does not judge, each with its load printed
def sets(eng):
    g = {}
    for x in S.tipfails():
        if x["engine"] != eng: continue
        if x["file"].startswith("release-11-1-1") or x["file"] == "release-10-1-1.spec.ts": g.setdefault((x["cfg"], x["file"]), []).append((x["project"], x["title"]))
    return g
if sys.argv[1] == "wait":
    while os.getloadavg()[0] > MAX: time.sleep(5)
    sys.exit(0)
if sys.argv[1] == "run":
    tree, lab, eng, rnd = sys.argv[2:6]; t0 = time.time()
    # the locks are shared: they are held at most a minute for the load, then given back and the round taken again (86)
    while os.getloadavg()[0] > MAX and time.time() - t0 < 60: time.sleep(5)
    if os.getloadavg()[0] > MAX: print("the load rose while the lock was awaited; taken again"); sys.exit(86)
    print(f"{lab} {eng} round {rnd}: start load {os.getloadavg()[0]:.2f} after {time.time() - t0:.0f} s"); rc = 0
    for k, ((cfg, spec), xs) in enumerate(sorted(sets(eng).items())):
        rx = "|".join(sorted({re.escape(t).replace("'", ".").replace('"', ".") for _, t in xs})); out = f"{L}/{lab}.{eng}.{k}.r{rnd}.json"
        env = {**os.environ, "PLAYWRIGHT_JSON_OUTPUT_NAME": out, "GLASS_UI_DEMO_URL": "http://127.0.0.1:5594", "NODE_OPTIONS": "" if eng == "webkit" else f"--require {H}/m15/gpu15.cjs", "GPU14_LOG": f"{L}/renderer.log"}
        cmd = ["bash", f"{H}/m13m/dev13m.sh", tree, "5594", "--", "bash", "-c", 'cd "$0" && node node_modules/@playwright/test/cli.js test -c "tests-visual/$1" "$2" -g "$3" "${@:4}" --workers=1 --retries=0 --reporter=list,json --output="$0/.pw-out"', tree, cfg, spec, rx] + [f"--project={p}" for p in sorted({p for p, _ in xs})]
        with open(out[:-5] + ".log", "w") as f: subprocess.run(cmd, stdout=f, stderr=f, env=env)
        r = S.results(out); print(f"  {spec}: {len(r)} read, {sum(1 for x in r if x[4] not in ('passed', 'skipped'))} failed"); rc |= not r
    print(f"  end load {os.getloadavg()[0]:.2f}"); sys.exit(1 if rc else 0)
bad = 0
for eng in ("chromium", "webkit"):
    want = {(sp, p, t) for (c, sp), xs in sets(eng).items() for p, t in xs}; F, N, tot = {}, {}, {}
    for f in sorted(glob.glob(f"{L}/*.{eng}.*.r*.json")):
        lab, rnd = os.path.basename(f).split(".")[0], f.rsplit(".r", 1)[1][:-5]; tot.setdefault(lab, {}).setdefault(rnd, 0)
        for p, fi, ln, ti, st in S.results(f):
            key = (fi, p, ti)
            if key not in want: continue
            N[(lab, key)] = N.get((lab, key), 0) + 1
            if st not in ("passed", "skipped"): F[(lab, key)] = F.get((lab, key), 0) + 1; tot[lab][rnd] += 1
    if not tot: continue
    print(f"== {eng}: {len(want)} tests; failures a round {({k: list(v.values()) for k, v in tot.items()})}")
    for k in sorted(want):
        a, b = F.get(("tip", k), 0), F.get(("pub", k), 0); x = a - b >= 2; bad += x
        if a or b: print(f"  {k[0]} {k[1]}: {k[2][:90]} | the tip {a} of {N.get(('tip', k), 0)}, published {b} of {N.get(('pub', k), 0)}{' -> A FAULT' if x else ''}")
    if "tip" in tot and "pub" in tot:
        m, w = sum(tot["tip"].values()) / len(tot["tip"]), max(tot["pub"].values()); print(f"  pooled: the tip's mean round {m:.1f}, the published tree's worst {w} -> {'RED' if m > w else 'GREEN'}"); bad += m > w
print("no fault by test or pooled" if not bad else f"{bad} faults")
