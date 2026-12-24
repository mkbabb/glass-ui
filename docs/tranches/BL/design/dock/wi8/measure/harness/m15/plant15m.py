# plant15m.py <tree-dir> <plant>[+<plant>...] apply|revert|check, or - list: the fifteenth pass's plants (part H). m14m/plant14m.py's
# table, apply and revert, with the ones RULINGS-14 names added, and the ones it retires left out of the kept list (RETIRED).
import importlib.util, io, contextlib, os, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_argv = sys.argv; sys.argv = ["plant14m.py", "-", "none"]
_s = importlib.util.spec_from_file_location("plant14m", os.path.join(H, "m14m", "plant14m.py")); M = importlib.util.module_from_spec(_s)
with contextlib.redirect_stdout(io.StringIO()):
    try: _s.loader.exec_module(M)
    except SystemExit: pass
sys.argv = _argv
D = "src/components/dock/"
M.add("p15-slowx", "RU-441: the dock's clock slowed by a third (response 0.3 s to 0.4), so the exchange crosses 0.1 near 99 ms; this tree only, the judge's ceiling stays the tip's", [
    ("src/composables/motion/spring/springPresets.ts", 'name: "dock",\n        response: 0.3,', 'name: "dock",\n        response: 0.4,')])
M.add("p15-ringd", "RU-450: the run's reserve at 0, on both axes, so a current seat's ring has no room inside the run's clip", [
    (D + "styles/run.css", "        --dock-run-reserve-inline: round(up, var(--dock-ring-reserve), 1px);", "        --dock-run-reserve-inline: 0px;"),
    (D + "styles/run.css", "        --dock-run-reserve-block: round(up, var(--dock-ring-reserve), 1px);", "        --dock-run-reserve-block: 0px;")])
M.add("p15-turn1", "RU-442: the turn itself one row late: the exchange is marked where it is asked and the carrier takes it up one frame on (ru339-xlate1 defers the mark with it, so the reader cannot see it)", [
    (D + "composables/useDockBody.ts", "        const el = root();\n        if (!el || !el.isConnected) return;\n        Z = ", "        if (reason === \"exchange\" && raf !== null) {\n            performance.mark(\"dock:read\", { detail: { reason } });\n            requestAnimationFrame(() => sync(\"exchange-late\"));\n            return;\n        }\n        const el = root();\n        if (!el || !el.isConnected) return;\n        Z = ")])
M.add("p15-hc3", "RU-448 (hard cell 3): the carrier's re-place on a change of the root's box taken out", [
    (D + "composables/useDockBody.ts", "    function onResize(entries: ResizeObserverEntry[]): void {\n", "    function onResize(entries: ResizeObserverEntry[]): void {\n        if (entries) return;\n")])
M.add("p15-fresh", "diagnostic, no cure: the box at rest read again where every travel is asked, not only after a window resize (the cause of the stale place)", [
    (D + "composables/useDockBody.ts", "        if (!stale || raf !== null || travelling) return;", "        if (raf !== null || travelling) return;")])
# RU-448's race plant is a joined one: the race term out together with a53c70d69's other hunks
RACE = "s13-race+s13-guard+s13-waits"
RETIRED = ["g2-curve", "g4-scroll", "g6-overflow", "touchcure", "ru190-ends12", "ha3pitch", "ru194-atrest", "ru195-hasempty", "ru213-cross", "ru224-keep", "ru237-ignore", "ru273-squarefill", "ru273-squaremark",
           "ru311-mixtokens", "s12-crossbefore", "s12-facesunset", "s12-halt", "s12-legcross", "s12-rects", "s4-cureqhover", "ru346-ghosts", "ru324-nomin", "s14-arm", "s13-guard", "hc3", "s13-race"]
if __name__ == "__main__":
    src = open(os.path.join(H, "m14m", "plant14m.py")).read(); main = src[src.index('if __name__ == "__main__":'):]
    exec(compile(main, "plant14m-main", "exec"), M.__dict__ | {"__name__": "__main__"})
