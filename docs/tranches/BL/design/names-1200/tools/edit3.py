from ed import *
sub("src/components/slider/Slider.vue","    loupe: false,\n","")
sub("src/components/slider/Slider.vue","        loupe: __________,\n        knob: ___________,\n        expand: ____________,\n","        knob: __________,\n        expand: ___________,\n")
cut("src/components/slider/types.ts","    /**\n     * @deprecated Does nothing: the lens","}\n")
P="tests/components/ui/slider/expand.test.ts"
sub(P,"// slider at rest with neither; `loupe` changes nothing. The root's box is the root's in\n// every case.","// slider at rest with neither. The root's box is the root's in either case.")
sub(P,'        ["with the loupe", { loupe: true }, true],\n',"")
import subprocess
subprocess.check_call(["git","-C",str(R),"mv","tests/components/ui/slider/Slider.loupe.test.ts","tests/components/ui/slider/Slider.held.test.ts"])
P="tests/components/ui/slider/Slider.held.test.ts"
sub(P,""" * A held Slider mounts no lens and no frost, with or without `loupe`, and is never
 * raised over the page by an inline z-index. `loupe` does nothing: the expanded view is
 * the held view, and its body floats in the top layer.""",""" * A held Slider mounts no lens and no frost, and is never raised over the page by an
 * inline z-index: the expanded view is the held view, and its body floats in the top
 * layer.""")
sub(P,'''        ["with loupe", { loupe: true }],
        ["with loupe, vertical", { loupe: true, orientation: "vertical" }],''','''        ["vertical", { orientation: "vertical" }],''')
sub(P,'            expect(root.hasAttribute("loupe")).toBe(false);\n',"")
H="tests-visual/release-10-1-5/harness.ts"
sub(H,"    // on-25 sets `loupe`, so a grasp on it raises the lens.\n","")
sub(H,'row("on-25", 25, quarters, { loupe: true })','row("on-25", 25, quarters)')
V="tests-visual/release-10-1-5.spec.ts"
sub(V,"is the thumb's centre at that value; the loupe's value point too","is the thumb's centre at that value")
sub(V,'on every axis; the loupe\'s value point is the thumb\'s centre", async ({\n    page,\n}) => {','on every axis", async ({ page }) => {')
cut(V,"\n    // The loupe: grasp the on-25 thumb",'});\n\ntest.describe("coarse phone, round 1"')
sub("tests/styles/slider-cursor-affordance.test.ts","`.slider-range`, `.slider-thumb` or `.glass-loupe`.","`.slider-range` or `.slider-thumb`.")
