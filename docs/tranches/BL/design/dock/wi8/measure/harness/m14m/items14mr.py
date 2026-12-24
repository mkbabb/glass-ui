# items14mr.py: MEASURE-14 part M resumed (2026-12-23, after the reboot): the spool q/run2, one item for each WebKit plant leg
# of run1 (items 3408 to 3599) whose log the guard's refusal left unread ("NOT READ" at rc 75, or "guard REFUSED"), in run1's
# order. The refused log is moved to logs/m14m/refused-1222/ so the queue reads the item afresh, and the item's own exit code
# reaches the queue (run1's trailing ordering marker hid it): a refusal (75) stops the queue.
import glob, os, re
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); L = os.path.join(H, "..", "logs")
R1, R2, OLD = os.path.join(H, "m14m/q/run1/done"), os.path.join(H, "m14m/q/run2"), os.path.join(L, "m14m/refused-1222")
os.makedirs(R2, exist_ok=True); os.makedirs(OLD, exist_ok=True); n = 0
for f in sorted(os.listdir(R1)):
    m = re.match(r"(\d{4})-plant-webkit-(.+)\.item$", f)
    if not m or not 3400 <= int(m[1]) <= 3599: continue
    p = m[2]; lg = os.path.join(L, f"m14m-plant-{p}.webkit.txt")
    if os.path.exists(lg):
        t = open(lg).read()
        if "NOT READ" not in t and "guard REFUSED" not in t: continue
        os.rename(lg, os.path.join(OLD, os.path.basename(lg)))
    elif not os.path.exists(os.path.join(OLD, os.path.basename(lg))): print("no log at all:", p)
    open(os.path.join(R2, f), "w").write(f"raw 0 ../logs/m14m-plant-{p}.webkit.txt env PLANT_ENGINES=webkit bash m14m/plantrun14mm.sh '{p}'; rc=$?; : --exclusive webkit; exit $rc\n"); n += 1
open(os.path.join(R2, "END"), "w").write("END\n"); print(n, "items")
