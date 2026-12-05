# shadow-write-case.py (round 17) <test file> <out test file>: a copy of the fade's unit test with three readings of
# the dock root's own box-shadow written by the page while a fade runs (a write, a write with !important, a removal),
# each written as a line starting "R17 " to $R17_OUT; for one run, then removed. A reading of the residual, not a case of the row.
import sys
src, out = sys.argv[1:]; s = open(src).read()
anchor = """    it("keeps the overlap's look as its ease showed it when a change that is not a change back lets it go", () => {"""
case = """    for (const how of ["write", "important", "remove"] as const) {
        it(`reads the root's box-shadow the page sets during the fade (${how})`, () => {
            const d = fold();
            frame();
            d.change("folded");
            frame();
            frame();
            const before = [d.root.style.getPropertyValue("box-shadow"), d.root.style.getPropertyPriority("box-shadow")];
            if (how === "remove") d.root.style.removeProperty("box-shadow");
            else d.root.style.setProperty("box-shadow", "0 0 0 1px rgb(0, 0, 160)", how === "important" ? "important" : "");
            const during = [d.root.style.getPropertyValue("box-shadow"), d.root.style.getPropertyPriority("box-shadow"), copies(d.root)];
            let frameCount = 0;
            while (copies(d.root) > 0 && frameCount < 60) {
                frame();
                frameCount++;
            }
            frame();
            const after = [d.root.style.getPropertyValue("box-shadow"), d.root.style.getPropertyPriority("box-shadow")];
            appendFileSync(String(process.env.R17_OUT), "R17 " + JSON.stringify({ how, before, during, after }) + "\\n");
        });
    }

"""
assert s.count(anchor) == 1
s = s.replace(anchor, case + anchor)
open(out, 'w').write('import { appendFileSync } from "node:fs";\n' + s)
