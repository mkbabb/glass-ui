// The run's reach on the test page's run (run-press.browser.test.ts): the composable alone,
// in a component mounted off the page, on the `.dock-run` the page already holds.
//
// W-I.8 S1 (RU-222): the run says where its offset goes and when a hand holds it; the dock's
// carrier is the one writer. The page has no dock, so the fixture stands a writer in for the
// carrier: a 250 ms glide, stopped where it is by `halt`. The carrier's own travel is read on
// the dock (dock-host.browser.test.ts) and by the harness on the build.

import { computed, createApp, defineComponent, ref } from "vue";
import { useDockRun } from "@glass/components/dock/composables/useDockRun";

export function mount(): void {
    const run = document.querySelector<HTMLElement>(".dock-run");
    const runEl = ref(run);
    const statusEl = ref(document.querySelector<HTMLElement>("[role=status]"));
    const orientation = computed(() => "horizontal" as const);
    let frame = 0;
    const stop = () => {
        cancelAnimationFrame(frame);
        frame = 0;
    };
    const carry = {
        aim(to: number, land: () => void) {
            stop();
            if (!run) return land();
            const from = run.scrollLeft;
            const t0 = performance.now();
            const step = (now: number) => {
                const k = Math.min(1, (now - t0) / 250);
                run.scrollLeft = from + (to - from) * k;
                if (k < 1) frame = requestAnimationFrame(step);
                else {
                    frame = 0;
                    land();
                }
            };
            frame = requestAnimationFrame(step);
        },
        halt: stop,
        stand: () => {},
        resume: () => {},
        travels: () => false,
        over: () => false,
        seat(to: number) {
            stop();
            if (run) run.scrollLeft = to;
        },
    };
    const Run = defineComponent({
        setup() {
            useDockRun({ runEl, statusEl, orientation, carry });
            return () => null;
        },
    });
    createApp(Run).mount(document.createElement("div"));
}
