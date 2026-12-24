from ed import *
Q="tests/components/custom/constellation/constellationField.test.ts"
sub(Q,"    DEFAULT_WELL_CONFIG,\n    WARP_RESPONSE,\n    WARP_ZETA,\n","    DEFAULT_WELL_CONFIG,\n")
sub(Q,'import { DEFAULT_PALETTE } from "@glass/components/constellation/constants";\n','import { DEFAULT_PALETTE } from "@glass/components/constellation/constants";\nimport {\n    springPreset,\n    type SpringPresetName,\n} from "@glass/composables/motion/spring/springPresets";\n')
sub(Q,"""the per-frame |x−target| gap. `response`/`zeta` ride field.warpCfg (the
     * tokenised override seam). Still""","""the per-frame |x−target| gap. `spring` rides field.warpCfg, and with none the
     * warp takes its default. Still""")
sub(Q,"""    function warpGapTrace(
        response: number,
        zeta: number,
        frames: number,
    ):""","""    function warpGapTrace(
        spring: SpringPresetName | undefined,
        frames: number,
    ):""")
sub(Q,"        field.warpCfg = { response, zeta };\n","        if (spring) field.warpCfg = { spring };\n")
sub(Q,"        const response = 0.55;\n        const f = settleFrames(response); // ≈ 31\n        const { gap, startGap } = warpGapTrace(response, 1.0, f + 12);","        const { response, dampingFraction } = springPreset(\"world\");\n        expect(dampingFraction).toBe(1);\n        const f = settleFrames(response); // ≈ 27\n        const { gap, startGap } = warpGapTrace(undefined, f + 12);")
cut(Q,'    it("warp-settle-SCALES-with-response','    // ── gravity-well ───','''    it("a named spring reaches the integrator: `snappy` closes sooner than the default", () => {
        const fast = warpGapTrace("snappy", 60).gap;
        const slow = warpGapTrace(undefined, 60).gap;
        expect(springPreset("snappy").response).toBeLessThan(springPreset("world").response);
        expect(fast[8]!).toBeLessThan(slow[8]!);
        // and the default IS `world`, frame for frame
        expect(warpGapTrace("world", 60).gap).toEqual(slow);
    });

''')
P="src/components/easing/strokeY.ts"
sub(P,"            if (draws && nx > px && x >= px && x <= nx) {","            if (draws && nx === px && x === px && found !== null) found = ny;\n            if (draws && nx > px && x >= px && x <= nx) {")
Z="tests/components/easing.contract.test.ts"
s=(R/Z).read_text(); k='    it("leaves no configurator on disk, in the barrel, or in any importer", () => {'
assert s.count(k)==1
s=s.replace(k,'''    it("sits the marker on the stroke it is given, at `progress`, and draws none without one", async () => {
        const picker = useEasingPicker();
        const wrapper = mount(EasingCurve, {
            props: { strokes: [{ d: picker.bezierPathD.value, tone: "ink" }] },
        });
        const dot = () => wrapper.find('[data-slot="easing-curve-travel"]');
        expect(dot().exists()).toBe(false);
        for (const x of [0, 0.2, 0.5, 0.8, 1]) {
            await wrapper.setProps({ progress: x });
            expect(Number(dot().attributes("cx"))).toBe(x);
            // The path is written to a few decimals; the reading is as close as the ink.
            expect(Number(dot().attributes("cy"))).toBeCloseTo(1 - picker.easingFn.value(x), 2);
        }
        // A staircase: each tread, then the riser it lands on.
        picker.mode.value = "steps";
        for (const term of picker.terms) {
            picker.term.value = term;
            await wrapper.setProps({ strokes: [{ d: picker.stepPathD.value, tone: "ink" }] });
            for (const x of [0.1, 0.25, 0.6, 1]) {
                await wrapper.setProps({ progress: x });
                expect(Number(dot().attributes("cy")), `${term} at ${x}`).toBeCloseTo(
                    1 - picker.easingFn.value(x),
                    2,
                );
            }
        }
        wrapper.unmount();
    });

'''+k)
(R/Z).write_text(s)
