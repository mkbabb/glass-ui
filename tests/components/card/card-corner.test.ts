// `corner="room"`: a Card over the page takes the room's padding and corner, on the radius relay.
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

    it("publishes its corner and its pad on the relay and draws its own corner from it", () => {
        const card = decls(".card");
        expect(card["--radius-ctx"]).toBe("var(--radius-card)");
        expect(card["--radius-inset"]).toBe("var(--card-pad)");
        expect(card["border-radius"]).toBe("var(--radius-ctx)");
        // Each corner is its pad and the mark: the room 20 and 8, a small card 8 and 8.
        expect(decls('.card[data-corner="room"]')["--radius-ctx"]).toBe("var(--radius-dialog)");
        expect(decls('.card[data-size="sm"]')["--radius-ctx"]).toBe("min(var(--radius-card), var(--radius-pill))");
        expect(decls('.card[data-corner="room"][data-size="sm"]')["--radius-ctx"]).toBe("var(--radius-card)");
    });

    it("pads the room one rung wider than the card, and a small room one rung down", () => {
        expect(decls('.card[data-corner="room"]')["--card-pad"]).toBe("var(--pad-room)");
        expect(decls('.card[data-corner="room"][data-size="sm"]')["--card-pad"]).toBe("var(--pad-plate)");
    });
});
