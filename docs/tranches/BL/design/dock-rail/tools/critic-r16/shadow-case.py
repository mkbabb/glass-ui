# shadow-case.py <test file> (the round-16 critic): adds a case to the fade's unit test, a site's own box-shadow in
# the dock root's style (a `style` attribute on GlassDock) through a fold, and one written during the fade.
import sys
p = sys.argv[1]; s = open(p).read()
anchor = """    it("keeps the overlap's look as its ease showed it when a change that is not a change back lets it go", () => {"""
case = """    it("leaves a box-shadow in the dock root's own style, set before the change or during the fade", () => {
        const d = fold();
        d.root.style.setProperty("box-shadow", "0 0 0 3px rgb(0, 160, 0)");
        frame();
        d.change("folded");
        let frameCount = 0;
        while (copies(d.root) > 0 && frameCount < 60) {
            frame();
            frameCount++;
        }
        frame();
        expect(d.root.style.getPropertyValue("box-shadow")).toBe("0 0 0 3px rgb(0, 160, 0)");
        d.change("open");
        frame();
        frame();
        d.root.style.setProperty("box-shadow", "none");
        d.root.style.setProperty("box-shadow", "0 0 0 1px rgb(0, 0, 160)");
        frameCount = 0;
        while (copies(d.root) > 0 && frameCount < 60) {
            frame();
            frameCount++;
        }
        frame();
        expect(d.root.style.getPropertyValue("box-shadow")).toBe("0 0 0 1px rgb(0, 0, 160)");
    });

"""
assert s.count(anchor) == 1
open(p, 'w').write(s.replace(anchor, case + anchor))
