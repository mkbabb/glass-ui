# rim-longhands.py: row 52b's rim, fourth cut, run in a tree's root on a branch at w52b~1
# (round 2's fill and rim, with this round's clock). The rim pages and diag.mjs read the
# selected rim tweening in WebKit on a script pick and jumping on a pointer pick, whose
# hover runs the registered fill's transition as the pick lands. The register draws its
# border with the `border` shorthand holding a var(); WebKit drops the running border
# colour transition when a custom property animates on the element (diag2.mjs: the rim
# tweens with no var() in the border). So the register writes the border as longhands.
import pathlib

def edit(path, pairs):
    p = pathlib.Path(path)
    s = p.read_text()
    for old, new in pairs:
        assert s.count(old) == 1, (path, old[:80])
        s = s.replace(old, new)
    p.write_text(s)

edit("src/styles/glass/control-surfaces.css", [
    ("""       recolours the rim or the label (a selected toggle item) changes them on the
       same clock as the fill, so the three never part. The Select trigger's
       `transition-control` lists the fill on the same clock. */""",
     """       recolours the rim or the label (a selected toggle item) changes them on the
       same clock as the fill, so the three never part. The border is three longhands,
       not the `border` shorthand: WebKit drops a running border-colour transition when
       a custom property animates on the same element (the hover's fill, as a pick
       lands) if the border's colour came from a shorthand holding a var(). The Select
       trigger's `transition-control` lists the fill on the same clock. */"""),
    ("""        border: 1px solid var(--control-surface-border);""",
     """        border-width: 1px;
        border-style: solid;
        border-color: var(--control-surface-border);"""),
])
edit("tests/components/ui/toggle-group/ToggleGroup.test.ts", [
    ("""        for (const leg of ["--control-surface-fill", "background-color", "border-color", "color"])
            expect(body).toContain(`${leg} var(--engage-control-engage-release) var(--ease-standard)`);""",
     """        for (const leg of ["--control-surface-fill", "background-color", "border-color", "color"])
            expect(body).toContain(`${leg} var(--engage-control-engage-release) var(--ease-standard)`);
        // the border as longhands: WebKit drops the rim's transition while the hover's fill
        // animates if the colour came from a `border` shorthand holding a var()
        expect(body).toContain("border-color: var(--control-surface-border)");
        expect(body).not.toMatch(/(^|[;{ ])border: [^;]*var\\(/);"""),
])
