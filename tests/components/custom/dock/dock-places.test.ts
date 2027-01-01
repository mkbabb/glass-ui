// What is a place in a dock, as the fold, the ink and the lens read it (dockPlaces.ts).
import { mount } from "@vue/test-utils";
import { expect, it } from "vitest";
import { h, nextTick, ref } from "vue";
import { DockControl, DockSeparator, GlassDock } from "@glass/components/dock";
import { chosenOf, SEATS } from "@glass/components/dock/composables/dockPlaces";

type Seat = [name: string, attrs?: Record<string, unknown>] | "|";
const on = { active: true };
const off = { active: false };
const page = { "aria-current": "page" };

it.each<[string, Seat[], string[], string | undefined]>([
    ["switches and a button", [["Grid", on], ["Frame", off], ["More"]], [], undefined],
    ["one tool that is off", [["Find"], ["Table", off]], [], undefined],
    ["two switches on", [["Grid", on], ["Frame", on], ["Ink", off]], [], undefined],
    ["a set of one on", [["Map", on], ["Table", off]], ["Map", "Table"], "Map"],
    ["a set, and a button past a line", [["Map", off], ["Table", on], "|", ["More"]], ["Map", "Table"], "Table"],
    ["a tool alone past a line", [["Map", on], "|", ["More"]], [], undefined],
    ["pages, a switch and a menu", [["Home", page], ["Work"], ["Sound", off], ["Menu", { "aria-haspopup": "menu" }]], ["Home", "Work"], "Home"],
])("%s", async (_name, seats, places, chosen) => {
    const w = mount(GlassDock, { props: { collapse: false }, slots: { default: () => seats.map((s, i) => (s === "|" ? h(DockSeparator, { key: i }) : h(DockControl, { key: i, "aria-label": s[0], ...s[1] }))) } });
    await nextTick();
    const names = (els: Element[]) => els.map((el) => el.getAttribute("aria-label"));
    expect(names([...w.element.querySelectorAll("[data-dock-place]")])).toEqual(places);
    expect(chosenOf([...(w.element as HTMLElement).querySelectorAll<HTMLElement>(`.dock-run :is(${SEATS})`)])?.getAttribute("aria-label")).toBe(chosen);
});

it("follows a switch that turns", async () => {
    const second = ref(false);
    const w = mount(() => h(GlassDock, { collapse: false }, () => [h(DockControl, { ...on }), h(DockControl, { active: second.value })]));
    await nextTick();
    expect(w.element.querySelectorAll("[data-dock-place]")).toHaveLength(2);
    second.value = true;
    await nextTick();
    await nextTick();
    expect(w.element.querySelectorAll("[data-dock-place]")).toHaveLength(0);
});
