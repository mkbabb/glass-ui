// What a dock says of a press: once, by the dock that holds the seat, with the name the seat
// ends with (useDockRun, `announce`). The order an engine gives a press's focus and click is
// read in run-status.browser.test.ts.

import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { h, nextTick, ref } from "vue";
import DockControl from "@glass/components/dock/DockControl.vue";
import GlassDock from "@glass/components/dock/GlassDock.vue";

beforeEach(() => void vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] }));
afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
});

function docks() {
    const on = ref(false);
    const shown = ref(true);
    const wrapper = mount(
        () =>
            h(GlassDock, { collapse: "open" }, () => [
                h(DockControl, { id: "outer", "aria-label": "Outer" }, () => "o"),
                h(GlassDock, { collapse: "open" }, () => [
                    h(DockControl, { id: "play", "aria-label": on.value ? "Pause" : "Play", onClick: () => (on.value = !on.value) }, () => "p"),
                    shown.value ? h(DockControl, { id: "leave", "aria-label": "Leave", onClick: () => (shown.value = false) }, () => "l") : null,
                ]),
            ]),
        { attachTo: document.body },
    );
    const nodes = [...document.querySelectorAll(".dock-run-status")];
    const said = async (id: string) => {
        for (const node of nodes) node.textContent = "";
        document.querySelector<HTMLElement>(`#${id}`)!.click();
        await nextTick();
        vi.advanceTimersByTime(0);
        return nodes.map((node) => node.textContent);
    };
    return { wrapper, said };
}

it("a press in a dock inside another is said by the inner one, with the name the seat ends with", async () => {
    const { wrapper, said } = docks();
    await nextTick();
    const [a, b] = [await said("play"), await said("play")];
    expect([...a].sort()).toEqual(["", "Pause"]);
    expect([...b].sort()).toEqual(["", "Play"]);
    expect((await said("outer")).sort()).toEqual(["", "Outer"]);
    wrapper.unmount();
});

it("a seat its press takes off the page is not named, and nothing is said after the dock goes", async () => {
    const { wrapper, said } = docks();
    await nextTick();
    expect(await said("leave")).toEqual(["", ""]);
    document.querySelector<HTMLElement>("#play")!.click();
    wrapper.unmount();
    expect(vi.getTimerCount()).toBe(0);
});
