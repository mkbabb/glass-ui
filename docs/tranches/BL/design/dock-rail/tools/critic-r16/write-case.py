# write-case.py <test file> (the round-16 critic): adds two cases to the fade's unit test, the page writing a seat's
# own filter into its style during the fade (in its first frame, and in its fourth), as a `:style` binding does.
import sys
p = sys.argv[1]; s = open(p).read()
anchor = """    it("keeps the overlap's look as its ease showed it when a change that is not a change back lets it go", () => {"""
case = """    for (const at of [1, 4]) {
        it(`leaves a filter the page writes into a seat's style in the fade's frame ${at}`, () => {
            const d = fold();
            frame();
            d.change("folded");
            for (let k = 0; k < at; k++) frame();
            // The page writes the seat's filter, as a `:style` binding does.
            d.icon.style.setProperty("filter", "grayscale(1)");
            let frameCount = 0;
            while (copies(d.root) > 0 && frameCount < 60) {
                frame();
                frameCount++;
            }
            frame();
            expect(d.icon.style.getPropertyValue("filter")).toBe("grayscale(1)");
        });
    }

"""
assert s.count(anchor) == 1
open(p, 'w').write(s.replace(anchor, case + anchor))
