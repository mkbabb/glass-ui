# rim-register.py: row 52b's rim, third cut, run in a tree's root on its w52b branch
# after rim-notation.py. The rim page (rim/exp2.mjs) reads why WebKit held the selected
# rim in one frame: the ink is `light-dark()`, and WebKit does not interpolate a
# border colour computed from it. The fill tweens because the register paints it from a
# registered colour, which computes to a plain colour. So the register paints its rim
# the same way, and the on-state rim goes back to the fill's notation.
import pathlib

def edit(path, pairs):
    p = pathlib.Path(path)
    s = p.read_text()
    for old, new in pairs:
        assert s.count(old) == 1, (path, old[:80])
        s = s.replace(old, new)
    p.write_text(s)

edit("src/styles/glass/control-surfaces.css", [
    ("""/* The control surface's fill, registered so a change to it interpolates. It does not
   inherit: each control resolves its own. */
@property --control-surface-fill {
    syntax: "<color>";
    inherits: false;
    initial-value: transparent;
}""",
     """/* The control surface's fill and rim, registered so a change to either interpolates.
   Neither inherits: each control resolves its own. A registered colour computes to a
   plain colour, and WebKit tweens a state's colour only from one: from a colour that
   still holds the `light-dark()` ink, a selected item's rim changed in one frame. */
@property --control-surface-fill {
    syntax: "<color>";
    inherits: false;
    initial-value: transparent;
}
@property --control-surface-rim {
    syntax: "<color>";
    inherits: false;
    initial-value: transparent;
}"""),
    ("""        --control-surface-fill: var(--control-surface-bg);
        background-color: var(--control-surface-fill);
        border: 1px solid var(--control-surface-border);""",
     """        --control-surface-fill: var(--control-surface-bg);
        --control-surface-rim: var(--control-surface-border);
        background-color: var(--control-surface-fill);
        border: 1px solid var(--control-surface-rim);"""),
])
edit("src/components/toggle-group/styles.css", [
    ("""       own. It is written in the resting rim's own notation (`--glass-border-floating`,
       a relative colour), so a pick tweens from one to the other: WebKit does not
       interpolate that rim toward an oklab mix and swapped it in one frame. One rule,
       both themes.""",
     """       own. One rule, both themes."""),
    ("""        border-color: rgb(from var(--foreground) r g b / 0.55);""",
     """        border-color: color-mix(in oklab, var(--foreground) 55%, transparent);"""),
])
edit("tests/components/ui/toggle-group/ToggleGroup.test.ts", [
    ("""        // the rim in the resting rim's own notation (--glass-border-floating), so it tweens
        expect(on).toContain("border-color: rgb(from var(--foreground) r g b / 0.55)");""",
     """        expect(on).toContain("border-color: color-mix(in oklab, var(--foreground) 55%, transparent)");"""),
    ("""        for (const leg of ["--control-surface-fill", "background-color", "border-color", "color"])
            expect(body).toContain(`${leg} var(--engage-control-engage-release) var(--ease-standard)`);""",
     """        for (const leg of ["--control-surface-fill", "background-color", "border-color", "color"])
            expect(body).toContain(`${leg} var(--engage-control-engage-release) var(--ease-standard)`);
        // the rim it recolours from is a registered colour, as the fill is, so WebKit
        // tweens it from the `light-dark()` ink
        expect(register).toMatch(/@property --control-surface-rim\\s*\\{\\s*syntax: "<color>";/);
        expect(body).toContain("border: 1px solid var(--control-surface-rim)");"""),
])
