"""fit_daraksha.py <base> <cure>: daraksha's world-spring lines (through `--page-ease`) at each
of its lengths: v11.1.1, as 11.1.2 leaves them, the world spring on its own clock, and each
bezier at the line's length, by round 7's fit metrics (tools/round7/fit.py)."""
import sys, importlib.util
spec = importlib.util.spec_from_file_location("fit", sys.argv[3] if len(sys.argv) > 3 else "tools/round7/fit.py")
fit = importlib.util.module_from_spec(spec); spec.loader.exec_module(fit)
base, cure = fit.stops(sys.argv[1]), fit.stops(sys.argv[2])
eases = dict(fit.EASES); eases["daraksha's cubic-bezier(0.22, 1, 0.36, 1)"] = fit.bez(0.22, 1, 0.36, 1)
print("| length | cure | largest gap | mean gap | in 16.7 ms | half at | 0.9 at |")
print("| --- | --- | --- | --- | --- | --- | --- |")
for ms in (382, 229, 191, 180):
    ref = fit.curve(lambda x: fit.lin(base["world"], x), ms)
    rows = [("v11.1.1", ref), ("11.1.2 as it stands", fit.curve(lambda x: fit.lin(cure["world"], x), ms)),
            ("own clock, 720 ms", fit.curve(lambda x: fit.lin(cure["world"], x), 720))]
    rows += [(k, fit.curve(f, ms)) for k, f in eases.items()]
    for name, g in rows:
        gap, mean, win, h, n = fit.metrics(g, ref, max(ms, 720))
        print(f"| {ms} ms | {name} | {gap:.3f} | {mean:.3f} | {win:.3f} | {h} | {n} |")
