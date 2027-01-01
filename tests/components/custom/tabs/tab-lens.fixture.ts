// A segmented strip of four, whose page can take its value away and give it back.

import "../../presentations/presentations.fixture.css";
import { createApp, h, ref } from "vue";
import { SegmentedTabs } from "@glass/components/tabs";

const options = ["a", "b", "c", "d"].map((value) => ({ value, label: `Place ${value}` }));
export const value = ref("a");

/** `empties`: a choice leaves the strip with no value. */
export function mount(empties: boolean): void {
    const el = document.createElement("div");
    document.body.append(el);
    const choose = (to: string): void => void (value.value = empties ? "" : to);
    createApp({
        render: () =>
            h("div", { style: "padding: 60px" }, [
                h(SegmentedTabs, { modelValue: value.value, "onUpdate:modelValue": choose, options, ariaLabel: "Places" }),
            ]),
    }).mount(el);
}
