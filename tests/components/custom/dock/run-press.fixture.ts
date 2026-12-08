// The run's reach on the test page's run (run-press.browser.test.ts): the composable alone,
// in a component mounted off the page, on the `.dock-run` the page already holds.

import { computed, createApp, defineComponent, ref } from "vue";
import { useDockRun } from "@glass/components/dock/composables/useDockRun";

export function mount(): void {
    const runEl = ref(document.querySelector<HTMLElement>(".dock-run"));
    const statusEl = ref(document.querySelector<HTMLElement>("[role=status]"));
    const orientation = computed(() => "horizontal" as const);
    const Run = defineComponent({
        setup() {
            useDockRun({ runEl, statusEl, orientation });
            return () => null;
        },
    });
    createApp(Run).mount(document.createElement("div"));
}
