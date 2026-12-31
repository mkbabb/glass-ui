// The dock layer-switcher APG a11y contract (proof:dock-a11y-contract).
//
// The switcher carries the APG tabs contract (role=tablist/tab + aria-selected + roving
// tabindex + Arrow/Home/End + a travelling indicator). retired the reka
// `ui/tabs` substrate; the switcher is now driven by the library's ONE headless selection
// engine `useSelectionGroup` (roving + role-per-mode ARIA + the ONE traveling-indicator
// writer, Safari-identical). This test asserts the RENDERED roles/attributes — NOT just
// mount success — per the glass-ui-binding-verification discipline: a stale binding
// silently no-ops and only a rendered-attr assertion catches it.
//
// Bite-check (hard gate): flip `aria-selected` back to `aria-pressed`
// (in the component or here) → the SELECTED-NOT-PRESSED assertion reddens.

import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockLayerGroup from "@glass/components/dock/DockLayerGroup.vue";
import DockLayer from "@glass/components/dock/DockLayer.vue";
import DockCrossfade from "@glass/components/dock/DockCrossfade.vue";

/**
 * Mount a `<GlassDock>` (so the dock context — keepOpen/release — is provided)
 * wrapping a `<DockLayerGroup>` with two `<DockLayer>` panes. The group's
 * `active` v-model starts at "a".
 */
async function mountSwitcher(withThirdFace = false) {
    const active = ref("a");
    const Host = defineComponent({
        setup() {
            return () =>
                h(GlassDock, { collapse: "open" }, () => [
                    h(
                        DockLayerGroup,
                        {
                            active: active.value,
                            "onUpdate:active": (v: string) => (active.value = v),
                        },
                        () => [
                            h(DockLayer, { id: "a", label: "Assets" }, () =>
                                h("button", { class: "pane-a-btn" }, "in-a"),
                            ),
                            h(DockLayer, { id: "b", label: "Layers" }, () =>
                                h("button", { class: "pane-b-btn" }, "in-b"),
                            ),
                            ...(withThirdFace
                                ? [
                                      h(
                                          DockLayer,
                                          { id: "c", label: "Libraries" },
                                          () =>
                                              h(
                                                  "button",
                                                  { class: "pane-c-btn" },
                                                  "in-c",
                                              ),
                                      ),
                                  ]
                                : []),
                        ],
                    ),
                ]);
        },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    // Expand the dock so the `.dock-layer--full` (which holds the DockLayerGroup)
    // is interactive; flush so the registered layers (DockLayer onMounted) make
    // `layers.length > 1` and the switcher's `v-if` paints.
    const dockVm = wrapper.findComponent(GlassDock).vm as unknown as {
        expand: () => void;
    };
    dockVm.expand();
    await nextTick();
    await nextTick();
    // The dock reads itself in its first frame; let that pass before a face is swapped.
    if (vi.isFakeTimers()) await vi.advanceTimersByTimeAsync(1200);
    return { wrapper, active };
}

describe("dock switcher a11y contract (APG tabs)", () => {
    // A face's fade is the sheet's, so a test ends it by hand: `fades` holds each one's end.
    const fades: Array<() => void> = [];
    let getAnimations: typeof HTMLElement.prototype.getAnimations;
    beforeEach(() => {
        vi.useFakeTimers();
        fades.length = 0;
        getAnimations = HTMLElement.prototype.getAnimations;
        HTMLElement.prototype.getAnimations = function (this: HTMLElement) {
            if (!this.matches(".dock-face")) return [];
            return [{ finished: new Promise<void>((end) => fades.push(end)) }] as unknown as Animation[];
        };
    });
    afterEach(() => {
        HTMLElement.prototype.getAnimations = getAnimations;
        vi.useRealTimers();
    });

    it("1. ROLES — the switcher is role=tablist with role=tab triggers", async () => {
        const { wrapper } = await mountSwitcher();
        const tablist = wrapper.find('[role="tablist"]');
        expect(tablist.exists()).toBe(true);
        expect(tablist.classes()).toContain("dock-layer-switcher");
        const tabs = wrapper.findAll('[role="tab"]');
        expect(tabs).toHaveLength(2);
        for (const t of tabs) expect(t.classes()).toContain("dock-layer-tab");
    });

    it("inherits a vertical dock as a horizontal switcher", async () => {
        const active = ref("a");
        const wrapper = mount(defineComponent({
            setup: () => () =>
                h(GlassDock, { orientation: "vertical" }, () =>
                    h(
                        DockLayerGroup,
                        {
                            active: active.value,
                            "onUpdate:active": (value: string) =>
                                (active.value = value),
                        },
                        () => [
                            h(DockLayer, { id: "a", label: "A" }, () => "A"),
                            h(DockLayer, { id: "b", label: "B" }, () => "B"),
                        ],
                    ),
                ),
        }));
        await nextTick();
        await nextTick();

        expect(wrapper.get(".dock-layer-group").classes()).toContain("vertical");
        expect(wrapper.get('[role="tablist"]').attributes("aria-orientation")).toBe(
            "horizontal",
        );
    });

    it("2. SELECTED-NOT-PRESSED — aria-selected on the active tab; NO aria-pressed anywhere", async () => {
        const { wrapper } = await mountSwitcher();
        const tabs = wrapper.findAll('[role="tab"]');
        // Exactly one selected, and it is the first (active = "a").
        const selected = tabs.filter(
            (t) => t.attributes("aria-selected") === "true",
        );
        expect(selected).toHaveLength(1);
        expect(tabs[0].attributes("aria-selected")).toBe("true");
        expect(tabs[1].attributes("aria-selected")).toBe("false");
        // The hand-rolled TOGGLE attr must be GONE from the whole switcher.
        expect(wrapper.find('[aria-pressed]').exists()).toBe(false);
    });

    it("3. ROVING-TABINDEX — exactly one tab is the tab stop (0), the others -1", async () => {
        const { wrapper } = await mountSwitcher();
        // reka's RovingFocus seats the tab stop on the active item when focus
        // ENTERS the group (the APG single-tab-stop contract — the group is one
        // stop; arrow keys move WITHIN it). Simulate the Tab-in (focus the active
        // trigger) then assert exactly one `tabindex=0`, the rest `-1`.
        const tabs = wrapper.findAll('[role="tab"]');
        await tabs[0].trigger("focus");
        await wrapper.vm.$nextTick();
        const after = wrapper.findAll('[role="tab"]');
        const zeros = after.filter((t) => t.attributes("tabindex") === "0");
        const negs = after.filter((t) => t.attributes("tabindex") === "-1");
        expect(zeros).toHaveLength(1);
        expect(negs).toHaveLength(after.length - 1);
        // The focused/active tab is the single tab stop.
        expect(after[0].attributes("tabindex")).toBe("0");
        expect(after[0].attributes("aria-selected")).toBe("true");
    });

    it("4. KEYBOARD — ArrowDown/Home/End move selection (reka APG handler)", async () => {
        // The DEFAULT (horizontal-group) switcher is a COLUMN of stacked
        // tabs, so reka's orientation is now "vertical" (the switcher's visual axis), and
        // the APG keyboard for a vertical tablist is Up/Down (the correct mapping for
        // a column switcher). A vertical-group ROW switcher uses Left/Right.
        const { wrapper } = await mountSwitcher();
        const tabs = wrapper.findAll('[role="tab"]');
        await tabs[0].trigger("focus");
        await tabs[0].trigger("keydown", { key: "ArrowDown" });
        await wrapper.vm.$nextTick();
        const after = wrapper.findAll('[role="tab"]');
        // ArrowDown selects/focuses the next tab (b).
        expect(after[1].attributes("aria-selected")).toBe("true");
        expect(after[1].attributes("tabindex")).toBe("0");

        await after[1].trigger("keydown", { key: "Home" });
        await wrapper.vm.$nextTick();
        const home = wrapper.findAll('[role="tab"]');
        expect(home[0].attributes("aria-selected")).toBe("true");
    });

    it("5. FOCUS-VISIBLE — switcher tab carries the .dock-layer-tab class (the dock.css focus-ring selector)", async () => {
        const { wrapper } = await mountSwitcher();
        // jsdom/happy-dom paint no :focus-visible; assert the structural class the
        // dock.css `.dock-layer-switcher [role="tab"]:focus-visible` rule targets.
        const tabs = wrapper.findAll('[role="tab"]');
        expect(tabs.length).toBeGreaterThan(0);
        for (const t of tabs) expect(t.classes()).toContain("dock-layer-tab");
    });

    it("6. KEEP-OPEN — focusing a switcher tab calls keepOpen; leaving the switcher calls release", async () => {
        const { wrapper } = await mountSwitcher();
        const tablist = wrapper.find('[role="tablist"]');
        const dockVm = wrapper.findComponent(GlassDock).vm as unknown as Record<
            string,
            unknown
        >;

        // focusin on the switcher acquires the keep-open token (dock stays expanded).
        await tablist.trigger("focusin");
        expect(dockVm.isHeld).toBe(true);

        // focusout with relatedTarget OUTSIDE the switcher releases it.
        const outside = document.createElement("button");
        document.body.appendChild(outside);
        await tablist.trigger("focusout", { relatedTarget: outside });
        expect(dockVm.isHeld).toBe(false);
        outside.remove();
    });

    it("7. ARIA-HIDDEN — the inactive .dock-face carries aria-hidden=true", async () => {
        const { wrapper } = await mountSwitcher();
        const hosts = wrapper.findAll(".dock-face");
        expect(hosts).toHaveLength(2);
        const active = hosts.find((h) => h.classes().includes("is-active"));
        const inactive = hosts.find((h) => !h.classes().includes("is-active"));
        expect(active?.attributes("aria-hidden")).toBeUndefined();
        expect(inactive?.attributes("aria-hidden")).toBe("true");
    });

    it("8. TRAVELLING-INDICATOR — the .dock-layer-tab-indicator rides the ONE selection-indicator writer", async () => {
        const { wrapper } = await mountSwitcher();
        // The reka `ui/tabs` substrate is retired; the switcher is driven
        // by the ONE headless selection engine `useSelectionGroup`, and the travelling
        // indicator is a PLAIN `.dock-layer-tab-indicator` element carrying the
        // `useSelectionIndicator` writer's inline style (Safari-identical, no anchor
        // branch). Unlike the geometry-gated reka element, this plain div always renders,
        // so assert the element EXISTS with an inline style attribute (its transform/
        // opacity/size are 0 in happy-dom; the painted placement rides).
        const indicator = wrapper.find(".dock-layer-tab-indicator");
        expect(indicator.exists()).toBe(true);
        expect(indicator.attributes("style")).toBeDefined();
        expect(indicator.attributes("aria-hidden")).toBe("true");
    });

    it("keeps entering and leaving faces co-present until the leaving one has faded", async () => {
        const { wrapper, active } = await mountSwitcher();

        active.value = "b";
        await nextTick();
        await nextTick();

        const face = (pane: string) => wrapper.get(`.pane-${pane}-btn`).element.closest<HTMLElement>(".dock-face")!;
        const [entering, leaving] = [face("b"), face("a")];
        // The sheet fades both (crossfade.css); the leaving face stands, inert, until its own
        // fade has run, and no opacity is written from script.
        expect(entering.classList).toContain("is-active");
        expect(entering.hasAttribute("inert")).toBe(false);
        expect(leaving.classList).toContain("is-leaving");
        expect(leaving.hasAttribute("inert")).toBe(true);
        expect(entering.style.opacity + leaving.style.opacity).toBe("");

        await vi.advanceTimersByTimeAsync(80);
        expect(leaving.classList).toContain("is-leaving");
        fades.splice(0).forEach((end) => end());
        await vi.advanceTimersByTimeAsync(1);
        expect(wrapper.find(".dock-face.is-leaving").exists()).toBe(false);
        wrapper.unmount();
    });

    it("preserves the partially entered face across a distinct third switch", async () => {
        const { wrapper, active } = await mountSwitcher(true);

        active.value = "b";
        await nextTick();
        await vi.advanceTimersByTimeAsync(24);
        active.value = "c";
        await nextTick();
        await nextTick();
        const face = (pane: string) => wrapper.get(`.pane-${pane}-btn`).element.closest<HTMLElement>(".dock-face")!;
        // The partly entered face leaves from where the sheet's transition has it: it keeps its
        // element, and only its class changes. The first face, already out, is let go.
        expect(face("a").classList).not.toContain("is-leaving");
        expect(face("b").classList).toContain("is-leaving");
        expect(face("c").classList).toContain("is-active");
        fades.splice(0).forEach((end) => end());
        await vi.advanceTimersByTimeAsync(1);
        expect(wrapper.find(".dock-face.is-leaving").exists()).toBe(false);
        expect(face("c").classList).toContain("is-active");
        wrapper.unmount();
    });

    /* The focus-transfer-on-dissolve assert. The post-swap
       focus re-home lives in the ONE crossfade slot
       (`DockCrossfade.transferFocusOnDissolve`): when a layer swap dissolves the
       previously-active face, a focus that lived inside it is orphaned for keyboard/AT
       users; the crossfade slot re-homes focus to the revealed successor host
       (`tabindex="-1"` landing pad) AFTER it is un-inert.

       Born-RED witness: revert `DockCrossfade.transferFocusOnDissolve` → after the swap
       `document.activeElement` stays inside the now-`[inert]` leaving face (or is `body`),
       never re-homed. Uses real timers so the `await nextTick()` + `.focus()` lands. */
    it("9. FOCUS-ORPHAN — focus is re-homed to the revealed active host after a swap", async () => {
        vi.useRealTimers();
        const { wrapper, active } = await mountSwitcher();

        // Focus a control inside the active pane (pane "a").
        const paneABtn = wrapper.find(".pane-a-btn").element as HTMLButtonElement;
        paneABtn.focus();
        expect(document.activeElement).toBe(paneABtn);

        // Swap to pane "b". The prior pane ("a") goes `[inert]` + `aria-hidden`;
        // its focused button is orphaned — the shipped watch must re-home focus
        // to the revealed host ("b").
        active.value = "b";
        await nextTick();
        await nextTick();
        await new Promise((r) => setTimeout(r, 0));
        await nextTick();

        const hosts = wrapper.findAll(".dock-face");
        const activeHost = hosts.find((h) => h.classes().includes("is-active"));
        expect(activeHost).toBeTruthy();
        const activeHostEl = activeHost!.element as HTMLElement;

        // Focus must NOT be orphaned in the now-inert leaving pane.
        const orphaned =
            document.activeElement === null ||
            document.activeElement === document.body ||
            !!document.activeElement?.closest?.("[inert]");
        expect(orphaned).toBe(false);
        // …and it lands on the revealed active host (the tabindex=-1 re-home target).
        expect(document.activeElement).toBe(activeHostEl);
        expect(activeHostEl.getAttribute("tabindex")).toBe("-1");

        wrapper.unmount();
    });
});

// The tab↔panel linkage (W2-A dock leg). The switcher's role=tab buttons must
// `aria-controls` the matching `.dock-face`, and each face must be a
// `role="tabpanel"` with a stable id + `aria-labelledby` back to its tab — the APG
// tablist↔tabpanel pair, modelled on SegmentedTabs' `option.controls` precedent.
// RED before the fix: the switcher buttons carry no `aria-controls` and the faces carry
// no `role="tabpanel"`/`id`/`aria-labelledby`.
describe("dock switcher tab↔panel linkage (APG tablist↔tabpanel)", () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it("10. LINKAGE — each tab aria-controls its tabpanel face; each face aria-labelledby its tab", async () => {
        const { wrapper } = await mountSwitcher();
        const tabs = wrapper.findAll('[role="tab"]');
        const panels = wrapper.findAll('[role="tabpanel"]');
        expect(tabs).toHaveLength(2);
        expect(panels).toHaveLength(2);

        const panelEls = panels.map((p) => p.element as HTMLElement);
        for (const tab of tabs) {
            const controls = tab.attributes("aria-controls");
            const tabId = tab.attributes("id");
            expect(controls, "tab carries aria-controls").toBeTruthy();
            expect(tabId, "tab carries an id").toBeTruthy();
            const panel = panelEls.find((el) => el.id === controls);
            expect(panel, `a tabpanel with id ${controls} exists`).toBeTruthy();
            // The face points BACK to its tab — the two-way APG linkage.
            expect(panel!.getAttribute("aria-labelledby")).toBe(tabId);
        }
    });

    it("11. NO-DANGLE — a DockLayer in a bare DockCrossfade (no switcher) is NOT a tabpanel", async () => {
        // The controlled-no-switcher case (a consumer composes <DockCrossfade> directly):
        // there is no tablist, so a face must NOT become a tabpanel — a dangling
        // aria-labelledby to a tab that does not exist is worse than no role.
        const wrapper = mount(
            defineComponent({
                setup: () => () =>
                    h(DockCrossfade, { active: "a" }, () => [
                        h(DockLayer, { id: "a", label: "A" }, () => "A"),
                        h(DockLayer, { id: "b", label: "B" }, () => "B"),
                    ]),
            }),
            { attachTo: document.body },
        );
        await nextTick();
        await nextTick();

        const faces = wrapper.findAll(".dock-face");
        expect(faces.length).toBeGreaterThan(0);
        for (const f of faces) {
            expect(f.attributes("role")).toBeUndefined();
            expect(f.attributes("aria-labelledby")).toBeUndefined();
        }
        wrapper.unmount();
    });
});
