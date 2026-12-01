"""steps33.py <base> <cure>: the largest change in 16.7 and in 33.3 ms of the world spring over
daraksha's four lengths, and of the dock spring over keyframes' glide, on v11.1.1 and as 11.1.2
leaves them (engine-free, round 7's fit module)."""
import sys, importlib.util
spec = importlib.util.spec_from_file_location("fit", "tools/round7/fit.py")
src = open(spec.origin).read().replace("\nmain()\n", "\n")
fit = {}; exec(compile(src, spec.origin, "exec"), fit)
base, cure = fit["stops"](sys.argv[1]), fit["stops"](sys.argv[2])
def step(pts, length, win):
    g = lambda t: fit["lin"](pts, min(1.0, t / length))
    return max(abs(g(k * 0.5 + win) - g(k * 0.5)) for k in range(int(length * 2) + 1))
print("| row | length | v11.1.1: 16.7 ms, 33.3 ms | 11.1.2 as it stands: 16.7 ms, 33.3 ms |")
print("| --- | --- | --- | --- |")
for row, ms in (("world", 382), ("world", 229), ("world", 191), ("world", 180)):
    print(f"| {row} | {ms} ms | {step(base[row], ms, 16.7):.3f}, {step(base[row], ms, 33.3):.3f} | {step(cure[row], ms, 16.7):.3f}, {step(cure[row], ms, 33.3):.3f} |")
print()
print("| cure | length | 16.7 ms, 33.3 ms |")
print("| --- | --- | --- |")
eo = fit["EASES"]["--ease-out"]
for ms in (382, 229, 191, 180):
    g = lambda t, ms=ms: eo(min(1.0, t / ms))
    s = lambda win: max(abs(g(k * 0.5 + win) - g(k * 0.5)) for k in range(int(ms * 2) + 1))
    print(f"| --ease-out | {ms} ms | {s(16.7):.3f}, {s(33.3):.3f} |")
for ms in (382, 229, 191, 180):
    print(f"| own clock, 720 ms (the {ms} ms line) | 720 ms | {step(cure['world'], 720, 16.7):.3f}, {step(cure['world'], 720, 33.3):.3f} |")
    break
