from ed import *
import subprocess
B="src/components/button/Button.vue"
sub(B,'    pressVar: "--glass-btn-press-t",\n','    pressVar: null,\n')
sub(B,'        interactiveGlass.value && "glass-capsule-hover",\n','')
cut(B,"const interactiveGlass = computed(","const hostAttrs = computed(")
P="src/composables/motion/spring/useLiquidPress.ts"
sub(P,"""     * `"--press-t"`. Button passes `"--glass-btn-press-t"`, which only a surface
     * armed with `.glass-specular-track` reads (glass/material.css); the dock
     * control passes `"--dock-press-t"`.
     */
    pressVar?: string;""","""     * `"--press-t"`; the dock control passes `"--dock-press-t"`. `null` writes none:
     * a Button's press is its scale and its `:active` tone.
     */
    pressVar?: string | null;""")
sub(P,'const pressVar = options.pressVar ?? "--press-t";','const pressVar = options.pressVar === undefined ? "--press-t" : options.pressVar;')
sub(P,"""        const style: CSSProperties = {
            // The ONE press drive scalar the coupled brightness/specular leg reads. The
            // var NAME is consumer-chosen so a surface routes it onto its own gleam token.
            [pressVar]: t.toFixed(4),
        } as CSSProperties;
""","""        // The ONE press drive scalar the coupled brightness/specular leg reads. The
        // var NAME is consumer-chosen so a surface routes it onto its own gleam token.
        const style = (pressVar ? { [pressVar]: t.toFixed(4) } : {}) as CSSProperties;
""")
M="src/styles/glass/material.css"
sub(M,"""

           The press-COUPLED magnitude. The specular reads the ONE
           `--glass-btn-press-t` spring drive, which an armed surface's own press
           spring may write (`useLiquidPress`), so on RELEASE — after the binary CSS
           `:active` lets go — the gleam SETTLES with the spring instead of snapping to
           rest. `--glass-btn-press-t` defaults 0 (property-regs.css), so an unwritten
           surface reads `max(rest, 0.16*0) = rest`. The `<number> * <number>` calc is
           engine-safe (NOT a registered var nested in an hsl() alpha — the
           Chromium-computes-to-0 class the `opacity` path deliberately avoids). */
        --specular-intensity: max(
            var(--glass-specular-intensity-rest, 0),
            calc(
                var(--glass-specular-intensity-active, 0.16) *
                    var(--glass-btn-press-t, 0)
            )
        );""",""" On release it settles by the opacity transition below. */
        --specular-intensity: var(--glass-specular-intensity-rest, 0);""")
sub(M,"""The rest rung re-reads the (dark)
           token here so a dark `:root` override resolves. The
           dark arm mirrors the base press-couple `max()` so the `--glass-btn-press-t`
           release-settle is NOT dropped in dark (the base opacity floor + the neutral
           box-shadow hairline are inherited unchanged). */
        --specular-intensity: max(
            var(--glass-specular-intensity-rest, 0),
            calc(
                var(--glass-specular-intensity-active, 0.16) *
                    var(--glass-btn-press-t, 0)
            )
        );""","""The rest rung re-reads the (dark)
           token here so a dark `:root` override resolves. */
        --specular-intensity: var(--glass-specular-intensity-rest, 0);""")
S="src/styles/tokens/property-regs-specular.css"
cut(S,"/* The press DRIVE scalar. ONE typed","/* The floating-chrome COLLAPSE fraction.")
sub(S,"DRIVE @property registrations (glass-btn-press-t, the native","DRIVE @property registrations (the native")
sub("src/styles/tokens/motion-registers.css","(the tap; useLiquidPress + --glass-btn-press-t)","(the tap; useLiquidPress)")
# the class
sub("src/components/chip/chipVariants.ts",'"glass-chip--interactive glass-capsule-hover focus-ring','"glass-chip--interactive focus-ring')
sub("src/components/toggle-group/ToggleGroupItem.vue"," * `.glass-control-edge` (the keyed two-stop warm rim), `.glass-capsule-hover` (names a\n * hover-answering capsule), `.focus-ring`. It does not"," * `.glass-control-edge` (the keyed two-stop warm rim), `.focus-ring`. It does not")
sub("src/components/toggle-group/ToggleGroupItem.vue","glass-control-edge glass-capsule-hover focus-ring","glass-control-edge focus-ring")
sub("src/components/select/SelectTrigger.vue",""") + `.glass-capsule-hover` (names a hover-answering capsule; the hover is
       the control surface's fill step, control-surfaces.css, the "ready to open" lift
       a flat cream pill lacks).""",""") and answers hover with the control surface's fill step
       (control-surfaces.css), the "ready to open" lift a flat cream pill lacks.""")
sub("src/components/select/SelectTrigger.vue","glass-control-edge glass-capsule-hover h-(","glass-control-edge h-(")
C="src/components/configurator/Configurator.vue"
sub(C,"scrim). `.glass-capsule-hover` names a\n                                // hover-answering capsule. `shadow-cartoon`\n                                // adds","scrim). `shadow-cartoon` adds")
sub(C,"glass-capsule glass-capsule-hover shadow-cartoon","glass-capsule shadow-cartoon")
G="src/styles/glass/glass-capsule.css"
sub(G,"   THREE states:\n","   TWO states:\n")
sub(G,"     · HOVER = .glass-capsule-hover     — names a hover-answering capsule; in a dock\n                                          it joins the content-box clip below.\n","")
sub(G,"— a ToggleGroupItem\n         (`glass-capsule-hover`) or a glass Button — and","— a ToggleGroupItem\n         or a glass Button — and")
sub("src/styles/glass.css","(`.glass-capsule` +\n   `.glass-capsule-track` + `.glass-capsule-hover`) the","(`.glass-capsule` +\n   `.glass-capsule-track`) the")
sub("src/styles/glass/control-edge.css","`.glass-control-edge`; the three that compose `.glass-capsule-hover` collide only\n   at `:hover`, which outranks both. */","`.glass-control-edge`. */")
# tests
T_="tests/components/button/Button.test.ts"
s=(R/T_).read_text()
i=s.index("            expect(\n                Number(\n                    (button.element"); j=s.index("            await button.trigger(\"blur\");")
s=s[:i]+'''            const drawn = () => Number.parseFloat((button.element as HTMLElement).style.scale || "1");
            expect(drawn()).toBeLessThan(0.975);
            // The press is the scale and the `:active` tone: it writes no custom property.
            expect(button.attributes("style")).not.toContain("--");

'''+s[j:]
i=s.index("            expect(\n                Number(\n                    (button.element"); j=s.index("        } finally {",i)
s=s[:i]+'            expect(drawn()).toBeGreaterThan(0.997);\n            expect(button.attributes("style") ?? "").not.toContain("--");\n'+s[j:]
s=s.replace('expect(link.classes()).toContain("glass-capsule-hover");','expect(link.classes()).toContain("glass-capsule");').replace('        expect(disabledLink.classes()).not.toContain("glass-capsule-hover");\n','')
(R/T_).write_text(s)
sub("tests/components/ui/toggle-group/ToggleGroup.test.ts",'            "glass-capsule-hover",\n','')
sub("tests/components/custom/configurator/Configurator.material.test.ts",'                "glass-capsule-hover",\n','')
sub("tests/gates/tabs-seam.test.ts",'            expect(sfc).not.toContain("glass-capsule-hover");\n','')
sub("tests/design/drive-tokens.test.ts","only `--glass-btn-press-t`\n// is registered there, `--dock-morph-t`","none\n// is registered there, `--dock-morph-t`")
rx("docs/design/tunable-anim.md",r"\| button press \| `--glass-btn-press-t`[^\n]*\n","")
# visual specs written for the pressed value: none of their Button selectors matches a mounted Button
subprocess.check_call(["git","-C",str(R),"rm","-q","tests-visual/press-unify.spec.ts"])
def droptest(p,start,indent):
    f=R/p; s=f.read_text(); i=s.index(start); i=s.rindex("\n",0,i)+1
    while True:
        k=s.rindex("\n",0,i-1)+1
        if s[k:i].strip().startswith("//"): i=k
        else: break
    j=s.index("\n"+indent+"});",i)+len("\n"+indent+"});\n")
    while s[j:j+1]=="\n": j+=1
    if s[j:j+1]=="}" or s[j:].lstrip().startswith("});"): i=len(s[:i].rstrip())+1
    f.write_text(s[:i]+s[j:])
I=" "*8
droptest("tests-visual/spring-ease.spec.ts",'test("(3) PRESS',I)
droptest("tests-visual/spring-ease.spec.ts",'test("(4) ABSORB',I)
droptest("tests-visual/spring-ease.spec.ts",'test("(6) PRM',I)
droptest("tests-visual/motion-one-clock.spec.ts",'test("(b) ABSORB',I)
droptest("tests-visual/affordance-map.spec.ts",'test("(c) PRESS-SQUISH',I)
droptest("tests-visual/affordance-map.spec.ts",'test("PRM — under reduce','')
droptest("tests-visual/button-glass.spec.ts",'test("(b) PRESS SQUISH',"    ")

V="tests-visual/spring-ease.spec.ts"
cut(V,"//   (3) BUTTON PRESS","//   (5) UNIVERSAL")
cut(V,"//   (6) PRM —","//\n// LOCAL-ONLY")
cut(V,"async function pressDown(","const ") if False else None
V="tests-visual/motion-one-clock.spec.ts"
cut(V,"//   (b) MID-FLIGHT","//   (c) PRM keeps")
cut("tests-visual/spring-ease.spec.ts","// Drive the press via a REAL","/** Read a `--spring-<name>`")
cut("tests-visual/affordance-map.spec.ts","// Drive the press via a REAL","async function setScheme")
cut("tests-visual/affordance-map.spec.ts","//   (c) PRESS-SQUISH","//   (d) THE REKA")
cut("tests-visual/button-glass.spec.ts","//   (b) PRESS SQUISH","//   (c) GLEAM TRACKS")
for V in ("tests-visual/spring-ease.spec.ts","tests-visual/affordance-map.spec.ts"):
    s=(R/V).read_text()
    if "Locator" not in s.replace("import type { Locator, Page }",""): (R/V).write_text(s.replace("import type { Locator, Page }","import type { Page }").rstrip()+"\n")
