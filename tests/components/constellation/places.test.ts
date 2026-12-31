// A constellation of a site's own places, live and still: the same places, and no other.
import { mount } from "@vue/test-utils";
import { afterEach, expect, it, vi } from "vitest";
import { nextTick } from "vue";
import { Constellation, StillConstellation, type ConstellationField } from "@glass/components/constellation";

const nodes = [[0.1, 0.5], [0.105, 0.5], [0.5, 0.5], [0.9, 0.2], [0.9, 0.21]] as const;
afterEach(() => vi.restoreAllMocks());

it("StillConstellation given a spacing thins in the order given and draws filled circles", async () => {
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 1000, 500));
    const w = mount(StillConstellation, { props: { nodes, aspect: 2, spacing: 60 }, attachTo: document.body });
    await nextTick();
    const dots = w.findAll("path[fill-opacity]").map((p) => p.attributes("d")).join("");
    expect(dots.match(/M/g)).toHaveLength(3);
    expect(w.html()).not.toContain("vector-effect");
    w.unmount();
});

it("Constellation takes the same places, and freeze shows them at once, each on its place", async () => {
    const ctx = new Proxy({}, { get: () => () => undefined, set: () => true });
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(ctx as never);
    const w = mount(Constellation, { props: { nodes, aspect: 1, fit: "slice", spacing: 60, freeze: true }, attachTo: document.body });
    const { field } = w.vm as unknown as { field: ConstellationField };
    await vi.waitFor(() => expect(field.nodes.length).toBeGreaterThan(0));
    const side = Math.max(field.w, field.h);
    for (const n of field.nodes)
        expect(nodes.some(([u, v]) => Math.hypot((field.w - side) / 2 + u * side - n.x, (field.h - side) / 2 + v * side - n.y) < 0.01)).toBe(true);
    w.unmount();
});
