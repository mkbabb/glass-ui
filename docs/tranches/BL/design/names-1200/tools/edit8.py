from ed import *
import subprocess
subprocess.check_call(["git","-C",str(R),"rm","-q","src/components/metric/MetricRow.vue","src/components/metric/MetricStack.vue"])
I="src/components/metric/index.ts"
for a in ('export { default as MetricRow } from "./MetricRow.vue";\n','export { default as MetricStack } from "./MetricStack.vue";\n','    MetricDensity,\n','    MetricRowProps,\n','    MetricStackProps,\n'): sub(I,a,'')
Y="src/components/metric/types.ts"
sub(Y,'export type MetricDensity = "default" | "compact";\n','')
s=(R/Y).read_text(); (R/Y).write_text(s[:s.index("export interface MetricRowProps")].rstrip()+"\n")
sub(Y," * readout. `row` is the term/reading split a `<MetricStack>` subgrid aligns on."," * readout. `row` puts the term at the start and the reading at the end, and a page's own\n * grid can align several rows by handing them its columns.")
C="src/components/metric/styles.css"
sub(C,"   Metric — the numeric-readout atom + its two layout composers\n","   Metric — the numeric-readout atom\n")
sub(C,"""posture is what `MetricCell.vue` was a whole component for; the `row` posture
   is what `MetricRow.vue` was. Both re-implemented the atom's readout markup
   verbatim, so the family carried three copies of one thing.""","""posture is what `MetricCell.vue` was a whole component for. A stack of rows is
   the page's own grid.""")
cut(C,"    /* ── The two layout composers","    .metric[data-posture=\"row\"] > .metric__reading {","    /* ── The ROW posture — the reading at the end of the line ───────────────────── */\n")
s=(R/C).read_text(); i=s.index("    @container metric-stack"); (R/C).write_text(s[:i].rstrip()+"\n}\n")
D="src/components/metric/README.md"
sub(D,"One static numeric-readout atom, plus two layout composers, at\n`@mkbabb/glass-ui/metric`.","One static numeric-readout atom, at `@mkbabb/glass-ui/metric`.")
cut(D,'\n<MetricStack density="compact">','```\n\n`Metric` is')
cut(D,"`MetricRow` and `MetricStack` are pure","Finite numbers including","A stack of labelled readings is the page's own grid: give each `posture=\"row\"` readout the\ngrid's columns with `grid-template-columns: subgrid`.\n\n")
sub("src/components/metric/Metric.vue","","",0) if False else None
rx("scripts/data/surface.json",r'        "MetricRow",\n        "MetricStack",\n','')
P="tests/public-surface.spec.ts"
sub(P,'            "MetricRow",\n            "MetricStack",\n','')
sub("tests/styles/component-sheets.test.ts",'        "components/metric/MetricRow.vue",\n        "components/metric/MetricStack.vue",\n','')
rx("DESIGN.md",r"\*\*Worked example—Metric ledger geometry\.\*\* [^\n]*","**Worked example—Metric ledger geometry.** A ledger's page owns the shared responsive grid, and each `Metric` with `posture=\"row\"` reads its columns through subgrid. Product-specific phase tint and tabular columns are the page's own.")
V="demo/stories/data/metric.vue"
sub(V,'import { Metric, MetricRow, MetricStack } from "@glass/components/metric";','import { Metric } from "@glass/components/metric";')
sub(V,'''                    <MetricStack density="compact" class="metric-ledger">
                        <MetricRow>
                            <Metric posture="row" label="Latency" :value="42.8" unit="ms" />
                        </MetricRow>
                        <MetricRow>
                            <Metric posture="row" label="Uptime" :value="99.9" unit="%" />
                        </MetricRow>
                    </MetricStack>''','''                    <div class="metric-ledger">
                        <Metric posture="row" label="Latency" :value="42.8" unit="ms" />
                        <Metric posture="row" label="Uptime" :value="99.9" unit="%" />
                    </div>''')
sub(V,'''.metric-ledger {
    inline-size: 14rem;
}''','''/* One grid for the ledger, its two columns shared by every row. */
.metric-ledger {
    display: grid;
    grid-template-columns: minmax(7rem, 1fr) minmax(0, auto);
    gap: 1rem;
    inline-size: 14rem;
}

.metric-ledger > * {
    display: grid;
    grid-column: 1 / -1;
    grid-template-columns: subgrid;
}''')
Q="tests/components/metric.contract.test.ts"
sub(Q,"const { Metric, MetricRow, MetricStack } = MetricSurface;","const { Metric } = MetricSurface;")
cut(Q,"    // BORN-RED at HEAD (SL-2). The family shipped FOUR","        expect(Object.keys(MetricSurface)","    // A cell and a row are postures of the one readout; a stack of rows is the page's grid.\n    it(\"publishes ONE atom\", () => {\n")
sub(Q,'            "MetricRow",\n            "MetricStack",\n            "coalesceMetric",','            "coalesceMetric",')
s=(R/Q).read_text(); i=s.index("    // BORN-RED at HEAD. `MetricRow` rendered")
s=s[:i]+'''    it("the row posture carries its label, context and reading, with no box of its own", () => {
        const label = "Extraordinarily long checkpoint description";
        const metric = mount(Metric, {
            props: { posture: "row", context: "Current window", label, value: 12048, unit: "events" },
        });
        expect(metric.attributes("data-posture")).toBe("row");
        expect(metric.get(".metric__label").text()).toBe(label);
        expect(metric.get(".metric__context").text()).toBe("Current window");
        expect(metric.get(".metric__value").text()).toBe("12048");
        const sheet = readFileSync("src/components/metric/styles.css", "utf8");
        expect(sheet).not.toMatch(/metric-(stack|row)\\b/);
    });
});
'''
if "readFileSync" not in s.split("describe(")[0]: s='import { readFileSync } from "node:fs";\n'+s
(R/Q).write_text(s)
