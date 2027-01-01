/* W-TOGGLE-ROW (#84) — the toggle-group lane's own battery.
 *
 * Three checks, one per lane gate: G-TOGGLE-ROLE · G-TOGGLE-REGISTER ·
 * G-TOGGLE-WRAP. Each is the node-readable HALF of its gate. G-TOGGLE-WRAP's other
 * half is a measurement — `scrollWidth == clientWidth` at 1440 and 402, every item
 * rect inside the group box, the item corner spelled `9999px` on both engines — and
 * that half is a browser-seat probe owed to the π row (P1/P2). It is deliberately
 * NOT faked here: jsdom returns the unresolved `var()` text for every one of those
 * properties, so a jsdom "measurement" of them convicts nothing.
 *
 * SEATS +0. Nothing here claims a §B.5 seat name. Per-lane born-RED gates are
 * component close-battery rows, not standing roster gates (CWT-3 §5 + `:1871`;
 * TERMINAL-ROSTER E-7 extended to tier-3) — the same acceptance class the card
 * (#79), button (#80), picker (#81) and binary-triad (#83) batteries ride.
 *
 * THE LANE IS STATED ONCE and every check is scoped to it. A lane gate that ranges
 * over the library convicts other rows' files and can only be greened by editing
 * them.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { mount } from "@vue/test-utils";
import { defineComponent, Fragment, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";

const ROOT = process.cwd();
const read = (p: string) => readFileSync(resolve(ROOT, p), "utf8");

const LANE_SHEET = "src/components/toggle-group/styles.css";
const LANE_SFCS = [
    "src/components/toggle-group/ToggleGroup.vue",
    "src/components/toggle-group/ToggleGroupItem.vue",
];
const LANE_TS = [
    "src/components/toggle-group/context.ts",
    "src/components/toggle-group/index.ts",
];

/* Strip comments so a defect NAMED in prose is never counted as a defect SHIPPED.
 * This lane's sheet carries the derivation of every deletion in it — including the
 * literal spellings of the tokens that were struck — so a gate reading raw text
 * would convict the record of the cure. */
const code = (p: string) => read(p).replace(/\/\*[\s\S]*?\*\//g, "");
const markup = (p: string) =>
    read(p)
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/\/\*[\s\S]*?\*\//g, "");
/* The forced-colors arm legitimately restates material: the system palette replaces
 * every colour, so it is the one place a law is written twice on purpose. */
const withoutForcedColors = (css: string) =>
    css.replace(/@media \(forced-colors: active\)\s*\{[\s\S]*?\n {4}\}/g, "");

function mountGroup(type: "single" | "multiple", modelValue: string | string[]) {
    return mount(ToggleGroup, {
        props: { type, modelValue },
        slots: {
            default: `
                <ToggleGroupItem value="one">One</ToggleGroupItem>
                <ToggleGroupItem value="two">Two</ToggleGroupItem>
                <ToggleGroupItem value="three">Three</ToggleGroupItem>
            `,
        },
        global: { components: { ToggleGroupItem } },
        attachTo: document.body,
    });
}

describe("W-TOGGLE-ROW — the selection row", () => {
    /* G-TOGGLE-ROLE — a one-of-N chooser announces as one, and the activation law
     * that makes the keyboard match the announcement.
     *
     * BORN-RED AT HEAD, measured by the predecessor of this very file (which asserted
     * the defect as the contract): `role="group"` on the host in BOTH cardinalities ·
     * `aria-pressed` on every item in BOTH cardinalities · `radiogroup` count 0 ·
     * `role="radio"` count 0 · `aria-checked` count 0. Twenty of the twenty-one live
     * external mounts are single-select choosers, so the library announced twenty
     * one-of-N questions as N independent yes/no buttons.
     *
     * MUTATION BITES: restore reka's `ToggleGroupRoot` → RED (it writes `role="group"`
     * unconditionally and `aria-pressed` from `Toggle.js`) · hard-code `radiogroup` in
     * both modes → RED on the multiple arm · flatten `activation` to `"automatic"` →
     * RED on the multiple-arrow assertion, because the engine's `select()` TOGGLES
     * membership in multiple mode, so arrows would flip every item they crossed. */
    it("G-TOGGLE-ROLE · single announces as a radiogroup, multiple as toggles", () => {
        const single = mountGroup("single", "one");
        const host = single.get('[data-slot="toggle-group"]');
        expect(host.attributes("role")).toBe("radiogroup");
        expect(single.findAll('[role="radio"]')).toHaveLength(3);
        expect(
            single.findAll("button").map((b) => b.attributes("aria-checked")),
        ).toEqual(["true", "false", "false"]);
        expect(single.find("[aria-pressed]").exists()).toBe(false);
        single.unmount();

        const multiple = mountGroup("multiple", ["one", "three"]);
        expect(multiple.get('[data-slot="toggle-group"]').attributes("role")).toBe(
            "group",
        );
        expect(multiple.find('[role="radio"]').exists()).toBe(false);
        expect(multiple.find("[aria-checked]").exists()).toBe(false);
        expect(
            multiple.findAll("button").map((b) => b.attributes("aria-pressed")),
        ).toEqual(["true", "false", "true"]);
        multiple.unmount();
    });

    it("G-TOGGLE-ROLE · the activation arm — arrows select in single, only move in multiple", async () => {
        const single = mountGroup("single", "one");
        await nextTick();
        const singleItems = single.findAll("button");
        singleItems[0]!.element.focus();
        await singleItems[0]!.trigger("keydown", { key: "ArrowRight" });
        await nextTick();
        expect(document.activeElement).toBe(singleItems[1]!.element);
        expect(single.emitted("update:modelValue")?.at(-1)).toEqual(["two"]);
        single.unmount();

        const multiple = mountGroup("multiple", ["one"]);
        await nextTick();
        const multiItems = multiple.findAll("button");
        multiItems[0]!.element.focus();
        await multiItems[0]!.trigger("keydown", { key: "ArrowRight" });
        await nextTick();
        expect(document.activeElement).toBe(multiItems[1]!.element);
        // The model is UNTOUCHED: manual activation in multiple mode.
        expect(multiple.emitted("update:modelValue")).toBeUndefined();
        multiple.unmount();
    });

    it("a single group with manual activation moves focus on an arrow and chooses on Enter", async () => {
        const wrapper = mount(ToggleGroup, {
            props: { type: "single", modelValue: "one", activation: "manual" },
            slots: {
                default: `
                    <ToggleGroupItem value="one">One</ToggleGroupItem>
                    <ToggleGroupItem value="two">Two</ToggleGroupItem>
                    <ToggleGroupItem value="three">Three</ToggleGroupItem>
                `,
            },
            global: { components: { ToggleGroupItem } },
            attachTo: document.body,
        });
        await nextTick();
        const items = wrapper.findAll("button");
        items[0]!.element.focus();
        await items[0]!.trigger("keydown", { key: "ArrowRight" });
        await nextTick();
        expect(document.activeElement).toBe(items[1]!.element);
        expect(wrapper.emitted("update:modelValue")).toBeUndefined();
        await items[1]!.trigger("keydown", { key: "Enter" });
        await items[1]!.trigger("click");
        await nextTick();
        expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual(["two"]);
        wrapper.unmount();
    });

    /* The items may be the slot of a component inside the group, which a move redraws
     * without redrawing the group. */
    const LIST = '<ToggleGroupItem v-for="v in order" :key="v" :value="v">{{ v }}</ToggleGroupItem>';
    const seats = {
        "in the group": LIST,
        "in a wrapper component": `<Wrapper>${LIST}</Wrapper>`,
        "in a TransitionGroup": `<TransitionGroup tag="div">${LIST}</TransitionGroup>`,
    };
    for (const [seat, list] of Object.entries(seats))
        for (const type of ["single", "multiple"] as const)
            it(`after a keyed reorder ${seat} the keys walk the new order, ${type}`, async () => {
                const order = ref(["one", "two", "three"]);
                const model = ref<string | string[]>(type === "single" ? "one" : []);
                const wrapper = mount(
                    defineComponent({
                        components: {
                            ToggleGroup,
                            ToggleGroupItem,
                            Wrapper: defineComponent({ template: "<div><slot /></div>" }),
                        },
                        setup: () => ({ order, model, type }),
                        template: `<ToggleGroup :type="type" v-model="model">${list}</ToggleGroup>`,
                    }),
                    { attachTo: document.body, global: { stubs: { TransitionGroup: false } } },
                );
                await nextTick();
                order.value = ["two", "one", "three"];
                await nextTick();
                const items = wrapper.findAll("button");
                expect(items.map((b) => b.text())).toEqual(["two", "one", "three"]);
                items[0]!.element.focus();
                for (const [key, at] of [["ArrowRight", 1], ["ArrowRight", 2], ["Home", 0], ["End", 2]] as const) {
                    await wrapper.get("button:focus").trigger("keydown", { key });
                    await nextTick();
                    expect(document.activeElement).toBe(items[at]!.element);
                    // One tab stop, on the item the key reached.
                    expect(wrapper.findAll('button[tabindex="0"]').map((b) => b.element)).toEqual([items[at]!.element]);
                }
                expect(model.value).toEqual(type === "single" ? "three" : []);
                wrapper.unmount();
            });

    it("a control beside an item keeps its own keys", async () => {
        const wrapper = mount(ToggleGroup, {
            props: { type: "single", modelValue: "a" },
            slots: {
                default:
                    '<ToggleGroupItem value="a">A</ToggleGroupItem><input data-beside /><ToggleGroupItem value="b">B</ToggleGroupItem>',
            },
            global: { components: { ToggleGroupItem } },
            attachTo: document.body,
        });
        await nextTick();
        const beside = wrapper.get<HTMLInputElement>("[data-beside]");
        beside.element.focus();
        for (const key of ["ArrowRight", "ArrowDown", "Home", "End"])
            await beside.trigger("keydown", { key });
        expect(document.activeElement).toBe(beside.element);
        expect(wrapper.emitted("update:modelValue")).toBeUndefined();
        wrapper.unmount();
    });

    it("G-TOGGLE-ROLE · the group stamps its own orientation and one invalid grammar", () => {
        const wrapper = mount(ToggleGroup, {
            props: { type: "single", orientation: "vertical", invalid: true },
            slots: { default: '<ToggleGroupItem value="a">A</ToggleGroupItem>' },
            global: { components: { ToggleGroupItem } },
        });
        const host = wrapper.get('[data-slot="toggle-group"]');
        // D-13 by construction: reka wrote `data-orientation` only from
        // `RovingFocusGroup`, so `rovingFocus: false` silently dropped it and a
        // vertical group laid out horizontally. This component stamps its own prop.
        expect(host.attributes("data-orientation")).toBe("vertical");
        expect(host.attributes("data-invalid")).toBe("true");
        expect(host.attributes("aria-invalid")).toBe("true");
        wrapper.unmount();
    });

    /* The disabled axis, both seats. Born-RED at the CURE, not at HEAD: the first cut
     * of this row wrote `props.disabled ?? group.disabled.value`, and Vue casts an
     * absent Boolean prop to `false` rather than `undefined`, so the nullish chain
     * short-circuited and a disabled GROUP left every item live. Caught on live paint
     * (`button.disabled === false`, opacity 1, `pointer-events: auto` on the demo's
     * disabled group), never by a type. */
    it("either seat disables — a disabled group reaches every item", () => {
        const wrapper = mount(ToggleGroup, {
            props: { type: "single", disabled: true },
            slots: {
                default:
                    '<ToggleGroupItem value="a">A</ToggleGroupItem><ToggleGroupItem value="b">B</ToggleGroupItem>',
            },
            global: { components: { ToggleGroupItem } },
        });
        expect(
            wrapper
                .findAll("button")
                .map((b) => b.attributes("disabled") !== undefined),
        ).toEqual([true, true]);
        wrapper.unmount();

        const perItem = mount(ToggleGroup, {
            props: { type: "single" },
            slots: {
                default:
                    '<ToggleGroupItem value="a">A</ToggleGroupItem><ToggleGroupItem value="b" disabled>B</ToggleGroupItem>',
            },
            global: { components: { ToggleGroupItem } },
        });
        expect(
            perItem
                .findAll("button")
                .map((b) => b.attributes("disabled") !== undefined),
        ).toEqual([false, true]);
        perItem.unmount();
    });

    /* THE ITEM'S IDENTITY IS LIVE, NOT FROZEN. Born-RED at the CURE, like the
     * disabled case above: the first cut wrote `value: props.value` into the registry
     * entry, capturing the scalar at setup while the template kept painting
     * `props.value`. An item whose value changes after mount therefore PAINTED the new
     * identity and COMMITTED the old one — `select(entry.value)` is the write path, and
     * it read the captured copy. Measured RED against those bytes before the cure: the
     * model landed `"a"` where the item had said `"b"` since the tick after mount.
     *
     * The cure is a getter, which is the same shape the `disabled` line beside it
     * already had, and it also restores reactivity to the derived `options` array (a
     * computed reading `entry.value` now tracks the prop). */
    it("the item's value is LIVE — a post-mount value change commits the new value", async () => {
        const itemValue = ref("a");
        const model = ref<string | string[] | undefined>(undefined);
        const wrapper = mount(
            defineComponent({
                components: { ToggleGroup, ToggleGroupItem },
                setup: () => ({ itemValue, model }),
                template: `
                    <ToggleGroup type="single" v-model="model">
                        <ToggleGroupItem :value="itemValue">A</ToggleGroupItem>
                        <ToggleGroupItem value="z">Z</ToggleGroupItem>
                    </ToggleGroup>`,
            }),
            { attachTo: document.body },
        );
        await nextTick();

        itemValue.value = "b";
        await nextTick();

        const first = wrapper.findAll("button")[0]!;
        // The paint already says `b` — `aria-checked` is keyed off the live prop.
        expect(first.attributes("aria-checked")).toBe("false");
        await first.trigger("click");
        await nextTick();
        expect(model.value).toBe("b");
        expect(first.attributes("aria-checked")).toBe("true");
        wrapper.unmount();
    });

    /* G-TOGGLE-REGISTER — zero register-owned declarations in the lane; the chassis
     * is COMPOSED by class name, never copied by value; reka is gone.
     *
     * BORN-RED AT HEAD (measured off `git show HEAD:` bytes, not read off the spec):
     * SIX copied declarations — `backdrop-filter` ×2 (`:33`, `:86`), the 3-leg
     * `box-shadow` (`:34-37`), `border-color`/`background` from the
     * `--control-surface-*` cohort (`:84`, `:85`), the hover `background` (`:90`) —
     * PLUS ONE cross-namespace token, `--tab-track-recess-ink` at `:37`, which was the
     * library's only reach from one component's namespace into another's. Neither
     * `.control-surface` nor `.glass-control-edge` was composed; both SFCs imported
     * `reka-ui`.
     *
     * MUTATION BITES: paste any leg back → RED · drop any of the three composed class
     * names from the item → RED · re-import reka in either SFC → RED. */
    it("G-TOGGLE-REGISTER · the lane declares no register-owned material", () => {
        const css = withoutForcedColors(code(LANE_SHEET));
        for (const owned of [
            "backdrop-filter",
            "--glass-rim-",
            "--glass-bg-",
            "--control-surface-bg:",
            "--control-surface-rim",
            "--tab-",
        ]) {
            expect(
                css,
                `${owned} is the register's to declare, not this lane's`,
            ).not.toContain(owned);
        }
        // This lane authors ZERO border values (both foremen, ratified): the item's
        // perimeter is `.control-surface`'s. The forced-colors arm and the invalid
        // arm write `border-color` against the system/destructive palette, which is
        // a STATE recolour of a border the register owns, never a border of its own.
        expect(css).not.toMatch(/^\s*border:/m);
    });

    it("G-TOGGLE-REGISTER · the item composes the chassis and reka is gone", () => {
        const item = markup("src/components/toggle-group/ToggleGroupItem.vue");
        for (const composed of [
            "control-surface",
            "glass-control-edge",
            "focus-ring",
        ]) {
            expect(item, `the item must compose .${composed}`).toContain(composed);
        }
        // U/B7 §4.2: a toggle press carries no scale, so the item composes no
        // `.tap-squish` (the press rung it used to reconcile is gone with it).
        expect(item).not.toContain("tap-squish");
        for (const file of [...LANE_SFCS, ...LANE_TS]) {
            expect(code(file), `${file} still reaches for reka`).not.toContain(
                "reka-ui",
            );
        }
    });

    /* G-TOGGLE-WRAP (node half) — the row wraps and the group has no silhouette.
     *
     * BORN-RED AT HEAD: `display: inline-flex` with no `flex-wrap` and
     * `white-space: nowrap` on the item, inside a demo `overflow-x: auto` parent —
     * 224px of a 552px strip shown, 59% hidden, three of five options invisible,
     * `mask-image: none`. The group also painted a corner:
     * `border-radius: var(--radius-ctx)` over `--radius-ctx: calc(var(--radius-pill) +
     * var(--radius-inset))`, which computes to the `10003px` sentinel in Chromium and
     * `3.4e38px` in Safari.
     *
     * SPEC FIGURE CORRECTED, and it matters for the mutation bite: CWT-3 D-5 records
     * `calc(var(--radius-pill) + 0.25rem)` ×2 LIVE. Measured at HEAD it is ZERO
     * literal sites and ONE relay-spelled site — BK #23 W-RADIUS-ROLE re-expressed the
     * pad on `--radius-inset`/`--radius-ctx` on 2026-08-05, after CWT-3 was written.
     * The computed value was unchanged by that cure (the sentinel still resolved), so
     * the defect D-5 names was live at HEAD; only its spelling had moved. This cut
     * retires it by deleting the surface, which is also how the ⊕⁷ atlas A-6
     * concentric identity discharges: with no track there is no concentric pair, and
     * no `--radius-concentric` token was ever minted to retire.
     *
     * MUTATION BITES: restore `nowrap` or drop `flex-wrap` → RED · re-add any
     * `+ 0.25rem` / `+ var(--radius-inset)` corner → RED · give the group back a
     * `background`/`border-radius` → RED. */
    // The selected chip reads at a glance in both themes: a 20% ink fill (the lane's)
    // and a 55% ink rim (the register's on rim) at the item's one weight; the
    // unselected chip is untouched.
    it("the selected chip carries its fill and its weight, and the register its on rim under more contrast", () => {
        const css = withoutForcedColors(code(LANE_SHEET));
        const on = css.match(/\.toggle-group__item:is\(\[aria-checked="true"\], \[aria-pressed="true"\]\)\s*\{([^}]*)\}/)?.[1] ?? "";
        // the choice is the ARIA's: a trigger round an item writes its own `data-state` on it
        expect(css).not.toContain("[data-state=");
        // the fill is the background colour, so a site's own replaces it; a site's
        // `--toggle-tint` stands in for the ink
        expect(on).toContain("--_on-fill: 20%;");
        expect(on.replace(/\s+/g, " ")).toContain("background-color: color-mix( in oklab, var(--toggle-tint, var(--control-tint)) calc(var(--_on-fill) + var(--_on-step)), transparent );");
        expect(on).not.toContain("--control-surface-fill");
        expect(on).toContain("color: var(--_on-ink);");
        // the rim is the register's on rim, a registered colour (control-surfaces.css)
        const register = readFileSync("src/styles/glass/control-surfaces.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ");
        expect(register).toContain('.toggle-group__item:is([aria-checked="true"], [aria-pressed="true"]) { --control-surface-rim: color-mix( in oklab, var(--_on-rim, var(--foreground)) 55%, transparent ); }');
        expect(register).toContain("@media not (prefers-contrast: more) { .toggle-group__item.control-surface[data-state] { --control-surface-rim: transparent; } }");
        expect(register).not.toMatch(/\[data-state="(?:on|off)"\]/);
        // the weight is a stroke, so a chosen word keeps its width
        expect(on).not.toContain("font-weight");
        expect(on).toContain("-webkit-text-stroke-color: var(--_on-ink);");
        // dark takes a lighter fill and lifts the inks
        const dark = css.match(/\.dark\)[^{]*aria-pressed="true"\]\)\s*\{([^}]*)\}/)?.[1] ?? "";
        expect(dark.trim()).toMatch(/^--_on-fill: 13%;\s*--_on-ink:[^;]*;\s*--_on-rim: var\(--_on-ink\);$/);
    });

    // A pick recolours fill, rim and label at once; the register the item composes
    // tweens all three on the one engage clock, so the rim never jumps while the fill
    // eases.
    it("the selected chip's fill, rim and label share one clock", () => {
        const register = readFileSync("src/styles/glass/control-surfaces.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
        const at = register.indexOf(".control-surface {");
        const body = register.slice(register.indexOf("{", at) + 1, register.indexOf("}", at)).replace(/\s+/g, " ");
        for (const leg of ["--control-surface-fill", "--control-surface-rim", "background-color", "color"])
            expect(body).toContain(`${leg} var(--engage-control-engage-release) var(--ease-standard)`);
        // the rim is a registered colour the defined skin paints the border from, so it
        // tweens in WebKit while the hover's fill is still moving
        expect(register).toMatch(/@property --control-surface-rim\s*\{\s*syntax: "<color>";/);
        const skin = readFileSync("src/styles/glass/defined.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ");
        expect(skin).toContain(".control-surface { background-color: var(--control-surface-bg, var(--input-on-glass)); background-image: linear-gradient( var(--control-surface-fill), var(--control-surface-fill) ); --control-surface-rim: var(--glass-border-defined); border-color: var(--control-surface-rim); }");
    });

    it("G-TOGGLE-WRAP · the row wraps and the group paints no silhouette", () => {
        const css = withoutForcedColors(code(LANE_SHEET));
        expect(css).toContain("flex-wrap: wrap");
        // One declaration holds a label to one line: a group's `shape="line"`.
        for (const rule of (css.match(/[^{}]+\{[^}]*\}/g) ?? []).filter((r) => r.includes("nowrap")))
            expect(rule.trim()).toMatch(/^\.toggle-group\[data-shape="line"\] \.toggle-group__item > :not\(svg\)/);
        expect(css).not.toContain("inline-flex;\n        inline-size");
        // No corner, no plate, no scroller — all three died with the track.
        expect(css).not.toContain("--radius-ctx");
        expect(css).not.toContain("--radius-inset");
        expect(css).not.toMatch(/var\(--radius-pill\)\s*\+/);
        expect(css).not.toContain("scroll-padding-inline");
        expect(css).not.toContain("overscroll-behavior-inline");
        expect(css).not.toContain("safe center");
        // The item reads the law of one row, the Button's corner.
        expect(css).toContain("border-radius: min(var(--radius-control), var(--_row-end))");
        // Rules whose selector ENDS at the group host — a descendant rule
        // (`.toggle-group[data-size="sm"] .toggle-group__item`) paints the item and
        // is not the group's silhouette.
        const groupRules =
            css.match(/\.toggle-group(?:\[[^\]]*\])*\s*\{[^}]*\}/g) ?? [];
        expect(groupRules.length).toBeGreaterThan(0);
        for (const rule of groupRules) {
            expect(rule, `the group may not paint: ${rule}`).not.toMatch(
                /background|border-radius|box-shadow|backdrop-filter/,
            );
            // The one pad a group owns is its focus ring's room, read from the token.
            for (const pad of rule.match(/padding[^;]*;/g) ?? [])
                expect(pad).toBe("padding: var(--focus-ring-reach);");
        }
    });

    it("G-TOGGLE-WRAP · the deleted surface is gone from the public type too", () => {
        const barrel = code("src/components/toggle-group/index.ts");
        for (const dead of [
            "ToggleGroupVariant",
            "ToggleGroupSize",
            "ToggleGroupValue",
            "ToggleGroupEmits",
            "ToggleGroupSlotProps",
            "TOGGLE_GROUP_KEY",
        ]) {
            expect(barrel, `${dead} was deleted, not aliased`).not.toContain(dead);
        }
        // Five exports, clean break, no shim. Read off the `export` clauses so the
        // `from "./ToggleGroup.vue"` specifiers are not counted as surface.
        const exported = new Set(
            [...barrel.matchAll(/(?:default as|type)\s+(ToggleGroup\w*)/g)].map(
                (m) => m[1],
            ),
        );
        expect([...exported].sort()).toEqual([
            "ToggleGroup",
            "ToggleGroupItem",
            "ToggleGroupItemProps",
            "ToggleGroupProps",
            "ToggleGroupShape",
        ]);
    });

    /* The ⊕⁷ o19 A-18 salvage: the indicator SEAT is the library's, the PAINT is the
     * consumer's. The slot renders inside the pill, so whatever the consumer puts in
     * it inherits the hover lift and press squish and no motion authority leaves the
     * library. Both orientations, because it is a child of the item and the item does
     * not know which axis its group is on. */
    it("the item exposes a consumer-painted indicator slot carrying its selected state", () => {
        const wrapper = mount(ToggleGroup, {
            props: { type: "single", modelValue: "b" },
            slots: {
                default: `
                    <ToggleGroupItem value="a">
                        <template #indicator="{ selected }"><i data-mark="a">{{ selected }}</i></template>
                        A
                    </ToggleGroupItem>
                    <ToggleGroupItem value="b">
                        <template #indicator="{ selected }"><i data-mark="b">{{ selected }}</i></template>
                        B
                    </ToggleGroupItem>`,
            },
            global: { components: { ToggleGroupItem } },
        });
        expect(wrapper.get("[data-mark='a']").text()).toBe("false");
        expect(wrapper.get("[data-mark='b']").text()).toBe("true");
        wrapper.unmount();
    });

    /* The tile and the held line. What they paint is read in a browser; here, that the
     * group's one declaration reaches the items, and what each form does to the slot. */
    it("shape=cell makes every item a tile, one inside another element included", async () => {
        const wrapper = mount(ToggleGroup, {
            props: { type: "single", shape: "cell", modelValue: "a" },
            slots: {
                default:
                    '<ToggleGroupItem value="a">A</ToggleGroupItem><div><ToggleGroupItem value="b">B</ToggleGroupItem></div>',
            },
            global: { components: { ToggleGroupItem } },
            attachTo: document.body,
        });
        await nextTick();
        const items = wrapper.findAll("button");
        expect(items.map((b) => b.attributes("data-shape"))).toEqual(["cell", "cell"]);
        expect(wrapper.get('[data-slot="toggle-group"]').attributes("data-shape")).toBe("cell");
        // Every arrow moves among tiles.
        items[0]!.element.focus();
        await items[0]!.trigger("keydown", { key: "ArrowDown" });
        expect(document.activeElement).toBe(items[1]!.element);
        wrapper.unmount();
    });

    it("shape=line gives bare text a span to end in an ellipsis, and leaves an element as it is", () => {
        const wrapper = mount(ToggleGroup, {
            props: { type: "single", shape: "line" },
            slots: {
                default:
                    '<ToggleGroupItem value="a"><svg /> Bare</ToggleGroupItem><ToggleGroupItem value="b"><b>Own</b></ToggleGroupItem>',
            },
            global: { components: { ToggleGroupItem } },
        });
        const [a, b] = wrapper.findAll("button");
        expect(a!.find("span").text()).toBe("Bare");
        expect(b!.html()).not.toContain("<span");
        expect(a!.attributes("data-shape")).toBeUndefined();
        wrapper.unmount();
    });

    it("shape=line draws its labels again when the site replaces them", async () => {
        const labels = ref(["Yes", "No"]);
        const items = {
            text: '<ToggleGroupItem v-for="(l, i) in labels" :key="i" :value="i">{{ l }}</ToggleGroupItem>',
            span: '<ToggleGroupItem v-for="(l, i) in labels" :key="i" :value="i"><span>{{ l }}</span></ToggleGroupItem>',
            nested: '<ToggleGroupItem v-for="(l, i) in labels" :key="i" :value="i"><b><i>{{ l }}</i></b></ToggleGroupItem>',
            branch: '<ToggleGroupItem v-for="(l, i) in labels" :key="i" :value="i"><template v-if="l">{{ l }}</template></ToggleGroupItem>',
        };
        const templates = Object.values(items).map((item) =>
            mount(
                defineComponent({
                    components: { ToggleGroup, ToggleGroupItem },
                    setup: () => ({ labels }),
                    template: `<ToggleGroup type="single" shape="line">${item}</ToggleGroup>`,
                }),
            ),
        );
        const rendered = mount(
            defineComponent(() => () => {
                const now = labels.value;
                return h(ToggleGroup, { type: "single", shape: "line" }, {
                    default: () => now.map((l, i) => h(ToggleGroupItem, { key: i, value: i }, { default: () => l })),
                });
            }),
        );
        const all = [...templates, rendered];
        const read = () => all.map((w) => w.findAll("button").map((b) => b.text()).join());
        expect(read()).toEqual(all.map(() => "Yes,No"));
        const kept = all.map((w) => w.get("button").element);
        labels.value = ["Oui", "Non"];
        await nextTick();
        expect(read()).toEqual(all.map(() => "Oui,Non"));
        expect(all.map((w) => w.get("button").element)).toEqual(kept);
        all.forEach((w) => w.unmount());
    });

    it("shape=line gives text its span inside a fragment too", () => {
        const Forward = defineComponent({
            components: { ToggleGroupItem },
            template: '<ToggleGroupItem value="w"><slot /></ToggleGroupItem>',
        });
        const wrapper = mount(
            defineComponent({
                components: { ToggleGroup, ToggleGroupItem, Forward },
                template: `
                    <ToggleGroup type="single" shape="line">
                        <Forward>Forwarded</Forward>
                        <ToggleGroupItem value="x"><template v-if="true">Branch {{ 1 }}</template></ToggleGroupItem>
                        <ToggleGroupItem value="y"><template v-for="n in 2" :key="n">{{ n }}</template></ToggleGroupItem>
                    </ToggleGroup>`,
            }),
        );
        expect(wrapper.findAll("button").map((b) => b.findAll(":scope > span").map((s) => s.text()))).toEqual([
            ["Forwarded"],
            ["Branch 1"],
            ["12"],
        ]);
        wrapper.unmount();
    });

    /* A fragment a render function or JSX makes holds raw children until Vue mounts it. */
    it("shape=line holds a fragment's raw children, and an empty one costs nothing", async () => {
        const icon = () => h("svg");
        const Bare = () => "From a component";
        const cases: [string, () => any, string[]][] = [
            ["an empty child", () => h(Fragment, null, [null, "Yes"]), ["Yes"]],
            ["a string", () => h(Fragment, null, ["Yes"]), ["Yes"]],
            ["a number and words", () => h(Fragment, null, [3, " guests"]), ["3 guests"]],
            ["zero", () => h(Fragment, null, [0]), ["0"]],
            ["false and undefined", () => h(Fragment, null, [false, undefined, "Yes", true]), ["Yes"]],
            ["an array", () => h(Fragment, null, [["Yes", [", ", null, "both"]]]), ["Yes, both"]],
            ["a fragment in a fragment", () => h(Fragment, null, [h(Fragment, null, [null, "Yes"])]), ["Yes"]],
            ["an icon between words", () => h(Fragment, null, ["Yes", icon(), "No"]), ["Yes", "No"]],
            ["an icon in a fragment", () => [h(Fragment, null, [icon(), null]), "Yes"], ["Yes"]],
            ["an element", () => h(Fragment, null, [null, h("b", "Yes")]), []],
            ["a component", () => h(Fragment, null, [h(Bare)]), []],
            ["nothing", () => h(Fragment, null, [null]), []],
            ["a fragment with no children", () => ["Yes", h(Fragment)], ["Yes"]],
            ["null alone", () => null, []],
        ];
        for (const [name, label, spans] of cases) {
            const draw = (shape?: "line") =>
                mount({
                    render: () =>
                        h(ToggleGroup, { type: "single", shape }, () => h(ToggleGroupItem, { value: "a" }, label)),
                });
            const [line, unset] = [draw("line"), draw()];
            expect(line.findAll("button > span").map((s) => s.text()), name).toEqual(spans);
            expect(line.get("button").element.textContent, name).toBe(unset.get("button").element.textContent);
            line.unmount();
            unset.unmount();
        }
    });

    it("shape=line follows a raw child that comes, goes and changes", async () => {
        const icon = ref(false);
        const label = ref<string | null>("Yes");
        const wrapper = mount({
            render: () => {
                const [on, text] = [icon.value, label.value];
                return h(ToggleGroup, { type: "single", shape: "line" }, () =>
                    h(ToggleGroupItem, { value: "a" }, () => h(Fragment, null, [on ? h("svg") : null, text])),
                );
            },
        });
        const button = wrapper.get("button").element;
        const read = () => [...button.children].map((e) => e.textContent || e.tagName.toLowerCase()).join();
        const seen = [read()];
        for (const step of [() => (icon.value = true), () => (label.value = "Oui"), () => (icon.value = false), () => (label.value = null), () => (label.value = "Non")]) {
            step();
            await nextTick();
            seen.push(read());
        }
        expect(seen).toEqual(["Yes", "svg,Yes", "svg,Oui", "Oui", "", "Non"]);
        expect(wrapper.get("button").element).toBe(button);
        wrapper.unmount();
    });

    it("a group with no shape stamps none", () => {
        const wrapper = mountGroup("single", "one");
        expect(wrapper.get('[data-slot="toggle-group"]').attributes("data-shape")).toBeUndefined();
        expect(wrapper.find("[data-shape]").exists()).toBe(false);
        wrapper.unmount();
    });
});
