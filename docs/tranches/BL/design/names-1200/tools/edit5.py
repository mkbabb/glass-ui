from ed import *
P="src/styles/tokens/scale-paper.css"
cut(P,"    /* Reads the house `--focus-ring-color` (off the shadcn","    /* The clear gap between a control's edge")
sub(P,"    /* The destructive twin of --focus-ring-shadow. The\n       aria-invalid ring","    /* The aria-invalid ring")
s=(R/P).read_text(); i=s.index("    /* The aria-invalid ring"); j=s.index("*/",i)
s=s[:i]+"""    /* The aria-invalid ring is ONE register: every form control (Input/Textarea/
       NumberField via `.input-pill`, SelectTrigger, ComboboxInput)
       reads `box-shadow: var(--invalid-ring)` instead of re-spelling the recipe
       inline. ONE geometry (the focus ring's `--focus-ring-width`), ONE tint knob
       (`--invalid-ring-tint`, the documented retint axis), resolving
       `var(--destructive)` so a dark `--destructive` re-anchor flows through. A
       consumer retints every invalid ring library-wide from a single
       `:root { --invalid-ring-tint: … }` override. """+s[j:]
(R/P).write_text(s)
sub(P,"""    /* The selection-control STATE register (the `--focus-ring-shadow`
       / `--invalid-ring` precedent: one named register""","""    /* The selection-control STATE register (the `--invalid-ring` precedent: one
       named register""")
cut("src/styles/theme/bridges.css","    /* The warm focus-ring box-shadow bridged","    /* ═══════════════════════════════════════════════\n       Blur →")
sub("src/styles/tokens/manifest.ts",'"--shadow-card", "--shadow-dock", "--shadow-modal", "--focus-ring-shadow",','"--shadow-card", "--shadow-dock", "--shadow-modal",')
sub("src/styles/tokens/color-radius.css","`.focus-ring`/`--focus-ring-shadow` reader + the input-fold","`.focus-ring` reader + the input-fold")
sub("src/styles/tokens/sizing.css","    --dock-ring: var(--focus-ring-shadow);","    --dock-ring: 0 0 0 var(--focus-ring-width) color-mix(in srgb, var(--focus-ring-color) 30%, transparent),\n        0 0 8px color-mix(in srgb, var(--focus-ring-color) 15%, transparent);")
B="src/styles/utilities/base.css"
sub(B,"""on those grounds. The retired
       `--focus-ring-shadow` recipe carried a 0.30 ring measuring 1.91:1
       plus an 8px bloom whose whole job was rescuing it — the bloom is gone with the
       thing it was rescuing, and its own mass spread over 8px was sub-edge (1.17:1)
       anyway. No rule in the library reads `--focus-ring-shadow` now; it stays defined
       for sites that read it. */""","""on those grounds. */""")
sub("src/styles/glass/control-surfaces.css","""        /* The shared destructive ring register (the
           --focus-ring-shadow sibling). The byte-identical""","""        /* The shared destructive ring register. The byte-identical""")
s=(R/"src/styles/glass/overlay-plate.css").read_text(); assert s.count("~~`outline: none;\n           box-shadow: var(--focus-ring-shadow);`~~")==1
(R/"src/styles/glass/overlay-plate.css").write_text(s.replace("~~`outline: none;\n           box-shadow: var(--focus-ring-shadow);`~~","~~`outline: none` with a shadow ring~~"))
sub("src/components/_shared/disclosure/disclosure.css","The 30% `--focus-ring-shadow`\n       measured about 2:1, and its","A 30% shadow ring\n       measured about 2:1, and its")
sub("demo/shell/dock-nav.css","    border-radius: var(--radius-sm);\n    box-shadow: var(--focus-ring-shadow);","    border-radius: var(--radius-sm);\n    outline: var(--focus-ring-width) solid var(--focus-ring-color);\n    outline-offset: var(--focus-ring-offset);")
sub("demo/shell/AppShell.vue"," focus-visible:shadow-[var(--focus-ring-shadow)]"," focus-ring")
D="DESIGN.md"
rx(D,r"\| Focus-visible                 \| Ring \+ glow                        \| `--focus-ring-shadow`[^|]*\|","| Focus-visible                 | An outline outside the edge        | "+"`--focus-ring-width` of `--focus-ring-color`, `--focus-ring-offset` clear of the edge".ljust(143)+" |")
sub(D,"atomic `:focus-visible { box-shadow: var(--focus-ring-shadow) }`","atomic `:focus-visible { outline: var(--focus-ring-width) solid var(--focus-ring-color) }` at `--focus-ring-offset`")
sub(D,"- Focus-visible: `box-shadow: var(--focus-ring-shadow)`","- Focus-visible: the `.focus-ring` outline")
sub(".published-roster","theme --shadow-focus-ring\n","")
A="tests/components/a11y/focus-visible.test.ts"
s=(R/A).read_text(); i=s.index("    // The 30 % shadow ring measured 1.91:1;"); j=s.index("    const files = (dir"); s=s[:i]+"    // The 30 % shadow ring measured 1.91:1, so its token and its aliases are gone.\n"+s[j:]
i=s.index('    it("no rule under src reads var(--focus-ring-shadow)"'); s=s[:i]+'''    it("no sheet under src or demo names the shadow ring", () => {
        const named = [...files("src"), ...files("demo")].filter((f) =>
            /--focus-ring-shadow|shadow-focus-ring/.test(
                // The dock's own notes stay with the dock.
                read(f).replace(/\\/\\*[\\s\\S]*?\\*\\//g, ""),
            ),
        );
        expect(named).toEqual([]);
    });

    it("the house ring stands `--focus-ring-offset` clear of the edge", () => {
        const rule = read("src/styles/utilities/base.css")
            .replace(/\\/\\*[\\s\\S]*?\\*\\//g, "")
            .match(/\\.focus-ring:focus-visible\\s*\\{([^}]*)\\}/)![1]
            .replace(/\\s+/g, " ")
            .trim();
        expect(rule).toBe(
            "outline: var(--focus-ring-width) solid var(--focus-ring-color); outline-offset: var(--focus-ring-offset);",
        );
    });
});
'''
s=s.replace("                // The dock's own notes stay with the dock.\n","")
(R/A).write_text(s)
