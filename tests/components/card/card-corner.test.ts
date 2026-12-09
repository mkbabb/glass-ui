// `corner="room"`: a Card over the page takes the room's corner, 24 px, on the radius relay.
import { mount } from "@vue/test-utils";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import postcss from "postcss";
import { describe, expect, it } from "vitest";
import { Card } from "@glass/components/card";

const decls = (selector: string): Record<string, string> => {
    const out: Record<string, string> = {};
    postcss
        .parse(readFileSync(resolve(__dirname, "../../../src/components/card/styles.css"), "utf8"))
        .walkRules((rule) => {
            if (rule.selector === selector) rule.walkDecls((d) => void (out[d.prop] = d.value));
        });
    return out;
};

describe("Card corner", () => {
    it("stamps data-corner only for the room, and keeps its tier", () => {
        expect(mount(Card).attributes("data-corner")).toBeUndefined();
        expect(mount(Card, { props: { corner: "card" } }).attributes("data-corner")).toBeUndefined();
        const room = mount(Card, { props: { corner: "room", tier: "floating" } });
        expect(room.attributes("data-corner")).toBe("room");
        expect(room.classes()).toEqual(expect.arrayContaining(["card", "glass-floating"]));
        expect(mount(Card, { props: { corner: "room" } }).classes()).toContain("glass-resting");
    });

    it("publishes the room's corner on the relay and draws its own from it", () => {
        expect(decls(".card")["border-radius"]).toBe("var(--radius-card)");
        expect(decls('.card[data-corner="room"]')).toEqual({
            "--radius-ctx": "var(--radius-3xl)",
            "--radius-inset": "var(--card-pad)",
            "border-radius": "var(--radius-ctx)",
        });
    });
});
