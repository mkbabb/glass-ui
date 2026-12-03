# rim-registered.py: row 52b's rim, fifth cut, run in a tree's root on a branch at w52b~1
# (round 2's fill and rim, with this round's clock). rim/diag2.mjs read the rim jumping in
# WebKit only when the pick lands while the hover's fill transition, on a registered
# colour, is still running, with or without a var() in the border; and tweening when the
# state moves a registered rim that the transition list carries. So the rim takes the
# fill's own route: a registered colour, set by the defined skin from its rim, moved by the
# selected state, and tweened on the engage clock.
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
   Neither inherits: each control resolves its own. */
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
    ("""       recolours the rim or the label (a selected toggle item) changes them on the
       same clock as the fill, so the three never part. The Select trigger's
       `transition-control` lists the fill on the same clock. */""",
     """       recolours the rim or the label (a selected toggle item) changes them on the
       same clock as the fill, so the three never part. The rim moves the way the fill
       does, as `--control-surface-rim`, a registered colour the defined skin paints the
       border from (glass/defined.css): WebKit drops a border-colour transition that
       starts while the hover's fill is still moving, and tweens the registered colour.
       The Select trigger's `transition-control` lists the fill on the same clock. */"""),
    ("""            background-color var(--engage-control-engage-release) var(--ease-standard),
            border-color var(--engage-control-engage-release) var(--ease-standard),
            color var(--engage-control-engage-release) var(--ease-standard);
    }""",
     """            --control-surface-rim var(--engage-control-engage-release) var(--ease-standard),
            background-color var(--engage-control-engage-release) var(--ease-standard),
            color var(--engage-control-engage-release) var(--ease-standard);
    }
    /* A control surface that is on (a selected toggle item) draws its rim at 55% ink,
       so the selection reads in dark as well as light. */
    .control-surface[data-state="on"] {
        --control-surface-rim: color-mix(in oklab, var(--foreground) 55%, transparent);
    }"""),
])
edit("src/styles/glass/defined.css", [
    ("""    /* Per-family plate mapping — form controls read the shared
       --control-surface-bg REST register; a control surface reads its registered fill,
       which its hover moves (glass/control-surfaces.css). */""",
     """    /* Per-family plate mapping — form controls read the shared
       --control-surface-bg REST register; a control surface reads its registered fill,
       which its hover moves, and paints this tier's rim through its registered rim,
       which a selected state moves (glass/control-surfaces.css). */"""),
    ("""    .control-surface {
        --glass-defined-plate: var(--control-surface-fill);
    }""",
     """    .control-surface {
        --glass-defined-plate: var(--control-surface-fill);
        --control-surface-rim: var(--glass-border-defined);
        border-color: var(--control-surface-rim);
    }"""),
])
edit("src/components/toggle-group/styles.css", [
    ("""       second look in dark, so the on-state also recolours the register's border to
       55% ink: a state recolour of the rim the register draws, never a border of its
       own. One rule, both themes.""",
     """       second look in dark, so the on-state also takes the register's on rim, 55% ink
       (glass/control-surfaces.css): the rim the register draws, never a border of its
       own. One rule, both themes."""),
    ("""        border-color: color-mix(in oklab, var(--foreground) 55%, transparent);
        color: var(--foreground);""",
     """        color: var(--foreground);"""),
])
edit("tests/components/ui/toggle-group/ToggleGroup.test.ts", [
    ("""    // The selected chip reads at a glance in both themes: a 20% ink fill and a 55%
    // ink rim at the item's one weight; the unselected chip is untouched.
    it("the selected chip carries fill and rim in one rule for both themes", () => {""",
     """    // The selected chip reads at a glance in both themes: a 20% ink fill (the lane's)
    // and a 55% ink rim (the register's on rim) at the item's one weight; the
    // unselected chip is untouched.
    it("the selected chip carries its fill, and the register its on rim, for both themes", () => {"""),
    ("""        expect(on).toContain("border-color: color-mix(in oklab, var(--foreground) 55%, transparent)");""",
     """        // the rim is the register's on rim, a registered colour (control-surfaces.css)
        const register = readFileSync("src/styles/glass/control-surfaces.css", "utf8").replace(/\\/\\*[\\s\\S]*?\\*\\//g, "").replace(/\\s+/g, " ");
        expect(register).toContain('.control-surface[data-state="on"] { --control-surface-rim: color-mix(in oklab, var(--foreground) 55%, transparent); }');"""),
    ("""        for (const leg of ["--control-surface-fill", "background-color", "border-color", "color"])
            expect(body).toContain(`${leg} var(--engage-control-engage-release) var(--ease-standard)`);""",
     """        for (const leg of ["--control-surface-fill", "--control-surface-rim", "background-color", "color"])
            expect(body).toContain(`${leg} var(--engage-control-engage-release) var(--ease-standard)`);
        // the rim is a registered colour the defined skin paints the border from, so it
        // tweens in WebKit while the hover's fill is still moving
        expect(register).toMatch(/@property --control-surface-rim\\s*\\{\\s*syntax: "<color>";/);
        const skin = readFileSync("src/styles/glass/defined.css", "utf8").replace(/\\/\\*[\\s\\S]*?\\*\\//g, "").replace(/\\s+/g, " ");
        expect(skin).toContain(".control-surface { --glass-defined-plate: var(--control-surface-fill); --control-surface-rim: var(--glass-border-defined); border-color: var(--control-surface-rim); }");"""),
])
