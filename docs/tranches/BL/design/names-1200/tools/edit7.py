from ed import *
import subprocess
subprocess.check_call(["git","-C",str(R),"rm","-q","src/composables/motion/reveal/useLiquidReveal.ts"])
cut("src/composables/motion/index.ts","// iOS-style bloom-from-source-rect open primitive.","// External-CTA-to-dock morph.")
sub("src/composables/motion/index.ts","// kf `ElementMorph` + `springTimingFunction` substrate useLiquidReveal activates,\n// driven FORWARD (the reveal's inverse): an EXTERNAL CTA","// kf `ElementMorph` + `springTimingFunction` substrate `useElementMorph` runs: an EXTERNAL CTA")
sub("scripts/data/surface.json",'        "useLiquidReveal",\n',"")
sub("src/styles/glass/reveal.css","The `useLiquidReveal` JS leaf is the\n   source-rect REFINEMENT (the dialog-from-button / dock-from-pill bloom); this CSS\n   recipe is the everywhere floor.","A surface that blooms from its\n   trigger's own rect plays `useElementMorph` (`./motion`) over it.")
sub("src/styles/glass/liquid-enter.css","     • TRIGGER— `useLiquidReveal` (the JS source-rect bloom).","     • TRIGGER— `useElementMorph` from the trigger's rect (the JS source-rect bloom).")
sub("src/composables/motion/morph/useDockCtaReceive.ts","Where `useLiquidReveal` blooms a surface FROM a trigger onto its OWN\n// settled rect (the open), this morphs","Where a surface that opens blooms FROM a trigger onto its OWN\n// settled rect, this morphs")
sub("src/composables/motion/morph/useElementMorph.ts","and the room-sized bloom its `useLiquidReveal` leaf defaults to. */","and the room-sized bloom of a surface that opens from its trigger. */")
X="tests/components/_shared/shadow-root.fixture.ts"
sub(X,'import { useLiquidReveal } from "@glass/composables/motion/reveal/useLiquidReveal";','import { useElementMorph } from "@glass/composables/motion/morph/useElementMorph";')
sub(X,"reveal = useLiquidReveal(surface, { trigger: source }).reveal;",'reveal = useElementMorph(surface, {\n            source,\n            destination: "self",\n            preset: "bloom",\n            channels: { opacity: true, blur: 4 },\n        }).play;')
sub("docs/design/affordance-map.md","(`glass/reveal.css` + `useLiquidReveal`)","(`glass/reveal.css`)")
sub("docs/design/affordance-map.md","`glass/reveal.css`·`useLiquidReveal.ts` —","`glass/reveal.css` —")
sub("tests/styles/stacked-url-filter.test.ts","// useLiquidReveal.ts, useDockCtaReceive.ts)","// useDockCtaReceive.ts)")
sub("src/composables/motion/index.ts","substrate `useElementMorph` runs: an EXTERNAL CTA flies + reshapes from its\n// own rect ONTO","substrate `useElementMorph` runs: an EXTERNAL CTA\n// flies + reshapes from its own rect ONTO")
