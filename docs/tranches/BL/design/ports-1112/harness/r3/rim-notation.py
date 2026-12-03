# rim-notation.py: row 52b's rim in the resting rim's own notation, run in a tree's root
# on its w52b branch. The register draws the resting rim as a relative colour
# (`--glass-border-floating`, computed `color(srgb ... / 0.14)`); Playwright WebKit does
# not tween from it to the oklab colour a `color-mix(in oklab, ...)` computes, so the
# on-state rim takes the same notation and the pick tweens in both engines.
import pathlib

def edit(path, pairs):
    p = pathlib.Path(path)
    s = p.read_text()
    for old, new in pairs:
        assert s.count(old) == 1, (path, old[:80])
        s = s.replace(old, new)
    p.write_text(s)

edit("src/components/toggle-group/styles.css", [
    ("""       55% ink: a state recolour of the rim the register draws, never a border of its
       own. One rule, both themes.""",
     """       55% ink: a state recolour of the rim the register draws, never a border of its
       own. It is written in the resting rim's own notation (`--glass-border-floating`,
       a relative colour), so a pick tweens from one to the other: WebKit does not
       interpolate that rim toward an oklab mix and swapped it in one frame. One rule,
       both themes."""),
    ("""        border-color: color-mix(in oklab, var(--foreground) 55%, transparent);""",
     """        border-color: rgb(from var(--foreground) r g b / 0.55);"""),
])
edit("tests/components/ui/toggle-group/ToggleGroup.test.ts", [
    ("""        expect(on).toContain("border-color: color-mix(in oklab, var(--foreground) 55%, transparent)");""",
     """        // the rim in the resting rim's own notation (--glass-border-floating), so it tweens
        expect(on).toContain("border-color: rgb(from var(--foreground) r g b / 0.55)");"""),
])
