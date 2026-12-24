from ed import *
Y="src/components/constellation/constellationTypes.ts"
s=(R/Y).read_text(); (R/Y).write_text(s.replace("export interface ConstellationNode {",'import type { SpringPresetName } from "../../composables/motion/spring/springPresets";\n\nexport interface ConstellationNode {',1))
Q="tests/components/custom/constellation/constellationField.test.ts"
s=(R/Q).read_text().replace("snappy","dock"); (R/Q).write_text(s)
sub("tests/components/easing.contract.test.ts",'import type { EasingPickerValue } from "@glass/components/easing/usePicker";','import { useEasingPicker, type EasingPickerValue } from "@glass/components/easing/usePicker";')
sub("demo/stories/motion/springs.stage.vue",'            :travel="value"\n','')
sub("src/components/constellation/constellationInteraction.ts","""// The CONFIG-DEFAULT constants (the gravity-well + wander cadence defaults the `--constellation-*` tokens override) live in the feature-dir constants
// home and ship""","""// The CONFIG-DEFAULT constants (the gravity-well + wander cadence defaults the
// `--constellation-*` tokens override) live in the feature-dir constants home and ship""")
sub("src/components/constellation/constellationInteraction.ts",""" * cadence) off a canvas's resolved custom properties once on mount,
 * via `parseFloat`, NOT per-frame""",""" * cadence) off a canvas's resolved custom properties once on mount, via
 * `parseFloat`, NOT per-frame""")
