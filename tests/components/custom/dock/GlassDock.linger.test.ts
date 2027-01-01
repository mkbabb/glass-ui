// The linger: a dock a hover or a focus opened folds 2.4 s after the pointer and focus leave
// it (question 32's default, VEHICLES question 4); a dock a finger's tap, a mount open or a host's
// `expand()` opened keeps the six-second idle window (11.2.1's wait by dwell is out), and one a
// mouse's click opened is pinned. A pointer resting
// on it, or the keyboard's focus resting in it or in a menu of its own, holds it open.
// Focus is the keyboard's where the keyboard put it since the dock last folded: where
// Tab, an arrow, Home or End moved it, where another key moved it on from focus the
// keyboard already had, or a field a key typed into (a modifier alone or a shortcut is
// no key). An open menu of its own starts the wait again, however the
// pointer reached it; a hint does not. A dock mounted open that neither has reached
// keeps the six-second idle window.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";
import {
    useDockState,
    type UseDockStateReturn,
} from "@glass/components/dock/composables/useDockState";
import { DOCK_COLLAPSE_DELAY_MS, DOCK_HOVER_LINGER_MS, HOVER_INTENT_MS } from "@glass/components/dock/constants";

/* The wait by the open's cause: 2.4 s for a dock a hover or a focus opened, the six-second
   idle window for one a tap, a mount open or a host's `expand()` opened. 11.2.1's growing
   wait and its own cases are out; its keyboard, portal and Escape cases stand. */
const LINGER = DOCK_HOVER_LINGER_MS;

const undo: Array<() => void> = [];

/** A key the reader pressed: focus that moves after it is the keyboard's. */
const key = () => window.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" }));

/** A mouse press on `el`, released and clicked: focus after it is not the keyboard's. */
async function press(el: Element) {
    const o = { bubbles: true, composed: true, isPrimary: true, pointerType: "mouse" };
    el.dispatchEvent(new PointerEvent("pointerdown", o));
    el.dispatchEvent(new PointerEvent("pointerup", o));
    el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    await nextTick();
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
    for (const u of undo.splice(0)) u();
    document.body.innerHTML = "";
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.restoreAllMocks();
});

function mountDock(collapse: "closed" | "open" = "closed", persistentFace = false) {
    const w = mount(GlassDock, {
        props: { collapse },
        slots: {
            default: () => [
                h(DockControl, { "aria-label": "Options" }, () => "o"),
                h(DockControl, { "aria-label": "More" }, () => "m"),
                h("input", { "aria-label": "Find" }),
            ],
            ...(persistentFace
                ? { persistent: () => h("button", { "aria-label": "Home" }, "H") }
                : { collapsed: () => h("span", "…") }),
        },
        attachTo: document.body,
    });
    undo.push(() => w.unmount());
    const root = w.element as HTMLElement;
    const vm = w.vm as unknown as {
        keepOpen: () => void;
        release: () => void;
        collapse: () => void;
        expand: () => void;
    };
    const expanded = () => w.classes().includes("expanded");
    // RU-3's move test reads client coordinates against the page-wide record, so each
    // enter is a move to a point the page has not seen.
    const enter = async () => {
        root.dispatchEvent(new MouseEvent("mouseenter"));
        root.dispatchEvent(
            new MouseEvent("pointermove", { bubbles: true, clientX: 1 + Math.random() * 999, clientY: 10 }),
        );
        await nextTick();
    };
    const leave = () =>
        root.dispatchEvent(
            new MouseEvent("mouseleave", { relatedTarget: document.body }),
        );
    const wait = async (ms: number) => {
        vi.advanceTimersByTime(ms);
        await nextTick();
    };
    const hoverOpen = async () => {
        await enter();
        await wait(HOVER_INTENT_MS + 1);
        expect(expanded(), "the hover opened it").toBe(true);
    };
    const control = () => root.querySelector<HTMLElement>("[aria-label=Options]")!;
    const seat = (label: string) =>
        root.querySelector<HTMLElement>(`[aria-label=${label}]`)!;
    /** Tab onto the folded face: it opens and hands focus to its first control. */
    const focusOpen = async () => {
        key();
        root.querySelector<HTMLElement>("[id$='-summary']")!.focus();
        await nextTick();
        await nextTick();
        expect(expanded(), "focus opened it").toBe(true);
        expect(document.activeElement, "focus is on its control").toBe(control());
    };
    /** An overlay of its own, teleported out of the dock and stamped with its role's
     *  register, as glass writes it. It is open until its element is removed. */
    const overlay = (reveal: "menu" | "tooltip") => {
        const id = root.querySelector("[id$='-full']")!.id.replace(/-full$/, "");
        const el = document.body.appendChild(document.createElement("div"));
        el.setAttribute("data-glass-dock-portal", "");
        el.setAttribute("data-glass-dock-owner", id);
        el.setAttribute("data-glass-reveal", reveal);
        return el;
    };
    /** A menu of its own with one item. */
    const menuItem = () => overlay("menu").appendChild(document.createElement("button"));
    const outside = document.body.appendChild(document.createElement("button"));
    return {
        w,
        root,
        vm,
        expanded,
        enter,
        leave,
        wait,
        hoverOpen,
        control,
        seat,
        focusOpen,
        overlay,
        menuItem,
        outside,
    };
}

/** Open at `ms - 50` after the leave, folded at `ms + 50`. */
async function foldsAt(d: ReturnType<typeof mountDock>, ms: number) {
    await d.wait(ms - 50);
    expect(d.expanded(), `open ${ms - 50} ms after the leave`).toBe(true);
    await d.wait(100);
    expect(d.expanded(), `folded ${ms + 50} ms after the leave`).toBe(false);
}

/** `useDockState` on a bare host, with `(hover: hover)` and the root's `:hover` set by
 *  hand (happy-dom tracks no hover). No `collapseDelay`: the linger's path. */
function bareDock(resting: { v: boolean }, attachTo: Element = document.body) {
    vi.spyOn(window, "matchMedia").mockImplementation(
        (q: string) =>
            ({ matches: q === "(hover: hover)", media: q }) as MediaQueryList,
    );
    let handle!: UseDockStateReturn;
    const Host = defineComponent({
        setup() {
            const rootEl = ref<HTMLElement | null>(null);
            handle = useDockState({ rootEl });
            return () => h("div", { ref: rootEl }, [h("button", { id: "in" }, "x")]);
        },
    });
    const w = mount(Host, { attachTo });
    const root = w.element as HTMLElement;
    const matches = root.matches.bind(root);
    Object.defineProperty(root, "matches", {
        value: (s: string) => (s === ":hover" ? resting.v : matches(s)),
    });
    undo.push(() => w.unmount());
    return { handle, root };
}

it("coming back within the wait cancels it, and the next leave starts it whole", async () => {
    const d = mountDock();
    await d.hoverOpen();
    d.leave();
    await d.wait(LINGER - 100);
    await d.enter();
    await d.wait(10_000);
    expect(d.expanded(), "the pointer came back; open 10 s later").toBe(true);
    d.leave();
    await foldsAt(d, LINGER);
});

it("focus resting in it holds it when the last hold lets go; its leaving starts the linger", async () => {
    const d = mountDock();
    await d.focusOpen();
    await d.wait(1000);
    d.vm.keepOpen();
    await d.wait(1000);
    d.vm.release();
    await d.wait(10_000);
    expect(d.expanded(), "focus never left; open 10 s after the release").toBe(true);
    d.outside.focus();
    await foldsAt(d, LINGER);
});

it("focus resting in a menu of its own holds it; leaving the menu for the page folds it", async () => {
    const d = mountDock();
    const item = d.menuItem();
    await d.focusOpen();
    item.focus();
    d.vm.keepOpen();
    d.vm.release();
    await d.wait(10_000);
    expect(d.expanded(), "focus in its menu; open 10 s after the release").toBe(true);
    d.outside.focus();
    item.parentElement!.remove();
    await d.wait(DOCK_COLLAPSE_DELAY_MS + 50);
    expect(d.expanded(), "folded within the longest wait").toBe(false);
});

it("the focus a press leaves on a control does not hold it", async () => {
    const d = mountDock();
    await d.hoverOpen();
    // An engine that focuses a pressed button.
    await press(d.control());
    d.control().focus();
    d.leave();
    await foldsAt(d, LINGER);
});

for (const [label, init] of [
    ["Meta", { key: "Meta", metaKey: true }],
    ["Shift", { key: "Shift", shiftKey: true }],
    ["Meta+S", { key: "s", metaKey: true }],
    ["Ctrl+S", { key: "s", ctrlKey: true }],
    ["Alt+S", { key: "s", altKey: true }],
] as const)
    it(`${label} after a mouse press leaves the focus the pointer's`, async () => {
        const d = mountDock();
        await d.hoverOpen();
        await press(d.control());
        d.control().focus();
        d.leave();
        await d.wait(150);
        window.dispatchEvent(new KeyboardEvent("keydown", init));
        await d.wait(LINGER - 200);
        expect(d.expanded(), "open just before the linger ends").toBe(true);
        await d.wait(100);
        expect(d.expanded(), "folded just after it").toBe(false);
    });

it("a key pressed while an earlier dock was mounted is forgotten once no dock is", async () => {
    mountDock();
    key();
    undo.pop()!();
    const d = mountDock();
    await d.hoverOpen();
    d.control().focus();
    d.leave();
    await foldsAt(d, LINGER);
});

it("focus that left through a menu of its own is not counted in a later opening", async () => {
    const d = mountDock();
    const item = d.menuItem();
    await d.focusOpen();
    item.focus();
    d.outside.focus();
    item.parentElement!.remove();
    d.vm.collapse();
    await nextTick();
    expect(d.expanded()).toBe(false);
    await d.hoverOpen();
    d.vm.keepOpen();
    d.leave();
    await d.wait(10_000);
    d.vm.release();
    await foldsAt(d, LINGER);
});

it("the last hold's release, with the pointer gone, starts the linger of its dwell", async () => {
    const d = mountDock();
    await d.hoverOpen();
    await d.wait(2000);
    d.vm.keepOpen();
    d.leave();
    await d.wait(3000);
    expect(d.expanded(), "the hold keeps it open").toBe(true);
    d.vm.release();
    await foldsAt(d, LINGER);
});

it("the focus an overlay hands back to its trigger after a mouse closed it does not cancel the linger", async () => {
    const d = mountDock();
    await d.hoverOpen();
    await d.wait(1000);
    d.vm.keepOpen();
    const item = d.menuItem();
    d.leave();
    await d.wait(2000);
    await press(item);
    item.parentElement!.remove();
    d.vm.release();
    // The overlay's close returns focus to its trigger, which may show a ring.
    d.control().focus();
    expect(d.control().matches(":focus-visible"), "the returned focus shows a ring").toBe(true);
    await foldsAt(d, LINGER);
});

it("after a pointer pick, the ringed focus a select hands back holds nothing once the pointer leaves", async () => {
    const d = mountDock();
    await d.hoverOpen();
    await d.wait(1000);
    d.vm.keepOpen();
    const item = d.menuItem();
    item.focus();
    await press(item);
    item.parentElement!.remove();
    d.vm.release();
    d.control().focus();
    expect(d.control().matches(":focus-visible"), "the returned focus shows a ring").toBe(true);
    d.leave();
    await foldsAt(d, LINGER);
});

it("an open menu of its own that takes no hold keeps it open; it folds a linger after the menu closes", async () => {
    const d = mountDock();
    await d.hoverOpen();
    await d.wait(1000);
    const item = d.menuItem();
    // The pointer leaves the dock for the page on its way into the menu.
    d.leave();
    await d.wait(5000);
    expect(d.expanded(), "its menu is open").toBe(true);
    await press(item);
    item.parentElement!.remove();
    await d.wait(LINGER);
    expect(d.expanded(), "folded within a linger of the close").toBe(false);
});

it("a pointer that leaves onto a menu of its own folds within a wait of its close", async () => {
    const d = mountDock();
    await d.hoverOpen();
    await d.wait(1000);
    const menu = d.overlay("menu");
    d.root.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: menu }));
    await d.wait(3000);
    expect(d.expanded(), "open while it is").toBe(true);
    menu.remove();
    await d.wait(LINGER);
    expect(d.expanded(), "folded within a wait of its close").toBe(false);
});

// A glass hint opens on any focus its control takes that a press on that control did not
// cause, so the focus a menu, select or popover hands back after a pointer pick opens it,
// and it stays open while that focus stays.
it("a hint that focus handed back opened does not keep the dock open past the longest wait", async () => {
    const d = mountDock();
    await d.hoverOpen();
    await d.wait(1000);
    d.overlay("tooltip");
    d.leave();
    await d.wait(DOCK_COLLAPSE_DELAY_MS + 50);
    expect(d.expanded(), "folded 6,050 ms after the leave").toBe(false);
});

it("a hint that focus handed back opened does not hold the dock: the leave folds it by the dwell", async () => {
    const d = mountDock();
    await d.hoverOpen();
    await d.wait(1000);
    d.overlay("tooltip");
    d.leave();
    await foldsAt(d, LINGER);
});

it("a pointer that leaves onto a hint of its own folds by the dwell, with the hint still open", async () => {
    const d = mountDock();
    await d.hoverOpen();
    await d.wait(1000);
    const hint = d.overlay("tooltip");
    d.root.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: hint }));
    await foldsAt(d, LINGER);
});

it("a linger that lapses under a resting pointer folds nothing; the leave starts it again", () => {
    const resting = { v: true };
    const { handle } = bareDock(resting);
    handle.onMouseEnter();
    handle.expand();
    vi.advanceTimersByTime(2000);
    handle.keepOpen();
    handle.release();
    vi.advanceTimersByTime(8000);
    expect(handle.expanded.value, "a resting pointer holds it").toBe(true);
    resting.v = false;
    handle.onMouseLeave();
    // `expand()` opened it: the idle window, not a hover's wait.
    vi.advanceTimersByTime(DOCK_COLLAPSE_DELAY_MS - 50);
    expect(handle.expanded.value, "open just before the linger ends").toBe(true);
    vi.advanceTimersByTime(100);
    expect(handle.expanded.value, "folded just after it").toBe(false);
});

it("keyboard focus in a dock inside a shadow root holds it too", () => {
    const host = document.body.appendChild(document.createElement("div"));
    const shadow = host.attachShadow({ mode: "open" });
    const container = shadow.appendChild(document.createElement("div"));
    const { handle, root } = bareDock({ v: false }, container);
    key();
    const button = root.querySelector<HTMLElement>("#in")!;
    handle.onMouseEnter();
    handle.expand();
    button.focus();
    handle.onMouseLeave();
    vi.advanceTimersByTime(10_000);
    expect(handle.expanded.value, "focus inside the shadow root holds it").toBe(true);
    button.blur();
    vi.advanceTimersByTime(DOCK_COLLAPSE_DELAY_MS + 50);
    expect(handle.expanded.value, "folded once focus has gone").toBe(false);
});

it("a dock a host's expand() opened folds after the idle window, with no pointer or focus on it", async () => {
    const d = mountDock();
    d.vm.expand();
    await nextTick();
    expect(d.expanded(), "expand() opened it").toBe(true);
    await foldsAt(d, DOCK_COLLAPSE_DELAY_MS);
});

it("a dock no pointer or focus has reached keeps the idle window on its release", async () => {
    const d = mountDock("open");
    d.vm.keepOpen();
    await d.wait(10_000);
    d.vm.release();
    await foldsAt(d, DOCK_COLLAPSE_DELAY_MS);
});

it("a dock mounted open folds six seconds after mount, and six after a visit's leave", async () => {
    const a = mountDock("open");
    await foldsAt(a, DOCK_COLLAPSE_DELAY_MS);
    const b = mountDock("open");
    await b.wait(1000);
    b.root.dispatchEvent(new MouseEvent("mouseenter"));
    await b.wait(200);
    b.leave();
    await foldsAt(b, DOCK_COLLAPSE_DELAY_MS);
});

// THE KEYBOARD'S FOCUS, as a whole: focus holds the dock only where the keyboard put
// it since the dock last folded.
const keyOn = (el: Element, k: string) =>
    el.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true }));
/** An app switch: the window loses focus, then gives it back to `el`. */
function refocus(el: Element) {
    window.dispatchEvent(new FocusEvent("blur"));
    el.dispatchEvent(new FocusEvent("focusin", { bubbles: true, composed: true }));
}

for (const k of ["PageDown", " ", "Enter", "ArrowDown", "k"])
    it(`${k === " " ? "Space" : k} over the focus a press left places nothing`, async () => {
        const d = mountDock();
        await d.hoverOpen();
        await press(d.control());
        d.control().focus();
        d.leave();
        await d.wait(150);
        keyOn(d.control(), k);
        await foldsAt(d, LINGER - 150);
    });

it("a key that moves focus makes it the keyboard's, after a press too", async () => {
    const d = mountDock();
    await d.hoverOpen();
    await press(d.control());
    d.control().focus();
    key();
    d.seat("More").focus();
    d.leave();
    await d.wait(10_000);
    expect(d.expanded(), "the keyboard moved focus; open 10 s later").toBe(true);
    d.outside.focus();
    await foldsAt(d, LINGER);
});

it("a field a key types into holds it, however focus reached it", async () => {
    const d = mountDock();
    await d.hoverOpen();
    const field = d.seat("Find");
    await press(field);
    field.focus();
    keyOn(field, "a");
    field.dispatchEvent(new InputEvent("beforeinput", { bubbles: true }));
    d.leave();
    await d.wait(10_000);
    expect(d.expanded(), "typing; open 10 s after the leave").toBe(true);
    d.outside.focus();
    await foldsAt(d, LINGER);
});

it("a pointer's press ends the keyboard's hold, even on the focus it had", async () => {
    const d = mountDock();
    await d.focusOpen();
    await d.enter();
    await press(d.control());
    d.leave();
    await d.wait(DOCK_COLLAPSE_DELAY_MS + 50);
    expect(d.expanded(), "folded within the longest wait of the leave").toBe(false);
});

it("the window giving focus back places nothing, and keeps the keyboard's", async () => {
    const a = mountDock();
    await a.hoverOpen();
    await press(a.control());
    a.control().focus();
    keyOn(a.control(), "PageDown");
    refocus(a.control());
    a.leave();
    await foldsAt(a, LINGER);
    undo.pop()!();
    const b = mountDock();
    await b.focusOpen();
    refocus(b.control());
    await b.enter();
    b.leave();
    await b.wait(10_000);
    expect(b.expanded(), "the keyboard's focus came back; open 10 s later").toBe(true);
});

// A dock whose folded face is its persistent seat hands focus to that seat when it
// folds from inside. The hand-off is the dock's own: it neither opens nor holds it.
it("the fold's hand-off to the persistent seat does not open it again", async () => {
    const d = mountDock("closed", true);
    await d.hoverOpen();
    await press(d.control());
    d.control().focus();
    d.leave();
    await foldsAt(d, LINGER);
    await d.wait(100);
    expect(document.activeElement, "focus handed to Home").toBe(d.seat("Home"));
    expect(d.expanded(), "still folded after the hand-off").toBe(false);
});

it("Escape hands focus to the persistent seat and stays folded; then the dwell", async () => {
    const d = mountDock("closed", true);
    key();
    d.seat("Home").focus();
    // Vue drops an event at an ancestor whose listener is as old as the event, and fake
    // timers stand the clock still: the clock moves on before the Escape.
    await d.wait(100);
    key();
    d.control().focus();
    expect(document.activeElement, "Tab took focus into its face").toBe(d.control());
    keyOn(d.control(), "Escape");
    await d.wait(50);
    await d.wait(50);
    expect(document.activeElement, "focus handed to Home").toBe(d.seat("Home"));
    expect(d.expanded(), "Escape folded it, and it stays folded").toBe(false);
    await d.hoverOpen();
    await d.wait(1000);
    d.leave();
    await foldsAt(d, LINGER);
});

it("a key pressed with focus parked on the persistent seat places nothing", async () => {
    const d = mountDock("closed", true);
    await d.hoverOpen();
    d.control().focus();
    d.leave();
    await d.wait(DOCK_COLLAPSE_DELAY_MS + 50);
    expect(document.activeElement, "focus handed to Home").toBe(d.seat("Home"));
    keyOn(d.seat("Home"), "PageDown");
    await d.hoverOpen();
    await d.wait(1000);
    d.leave();
    await foldsAt(d, LINGER);
});

it("focus the keyboard puts on the persistent seat holds it until it folds", async () => {
    const d = mountDock("closed", true);
    key();
    d.seat("Home").focus();
    await nextTick();
    expect(d.expanded(), "focus on Home opened it").toBe(true);
    await d.enter();
    d.leave();
    await d.wait(10_000);
    expect(d.expanded(), "the keyboard's focus on Home; open 10 s later").toBe(true);
    d.vm.collapse();
    await d.wait(50);
    await d.hoverOpen();
    d.leave();
    await foldsAt(d, LINGER);
});

// An overlay's close moves focus to its control by code, after Escape or Enter. That
// focus is the keyboard's only if the focus it left was.
it("Escape closing a menu a click opened hands back focus that holds nothing", async () => {
    const d = mountDock();
    await d.hoverOpen();
    await d.wait(1000);
    await press(d.control());
    const item = d.menuItem();
    item.focus();
    keyOn(item, "Escape");
    item.parentElement!.remove();
    d.control().focus();
    d.leave();
    await foldsAt(d, LINGER);
});

it("Escape closing a menu the keyboard opened hands back focus that holds", async () => {
    const d = mountDock();
    await d.focusOpen();
    keyOn(d.control(), "Enter");
    const item = d.menuItem();
    item.focus();
    keyOn(item, "Escape");
    item.parentElement!.remove();
    d.control().focus();
    await d.wait(10_000);
    expect(d.expanded(), "the keyboard's focus came back; open 10 s later").toBe(true);
    d.outside.focus();
    await foldsAt(d, LINGER);
});

it("an arrow in a menu a click opened makes the focus it hands back the keyboard's", async () => {
    const d = mountDock();
    await d.hoverOpen();
    await press(d.control());
    const menu = d.overlay("menu");
    const [a, b] = [0, 1].map(() => menu.appendChild(document.createElement("button")));
    a.focus();
    keyOn(a, "ArrowDown");
    b.focus();
    keyOn(b, "Enter");
    menu.remove();
    d.control().focus();
    d.leave();
    await d.wait(10_000);
    expect(d.expanded(), "the keyboard picked; open 10 s after the leave").toBe(true);
    d.outside.focus();
    await foldsAt(d, LINGER);
});

it("Escape with the keyboard's focus on the persistent seat folds it at once", async () => {
    const d = mountDock("closed", true);
    key();
    d.seat("Home").focus();
    await d.wait(100);
    expect(d.expanded(), "Tab onto Home opened it").toBe(true);
    keyOn(d.seat("Home"), "Escape");
    await d.wait(50);
    expect(d.expanded(), "folded 50 ms after Escape").toBe(false);
    expect(document.activeElement, "focus stays on Home").toBe(d.seat("Home"));
    await d.hoverOpen();
    d.leave();
    await foldsAt(d, LINGER);
});

// The trailing persistent region takes the face's Escape as the leading one does, alone
// and beside a capsule.
async function trailingEscape(capsule: boolean) {
    const w = mount(GlassDock, {
        props: { collapse: "closed" },
        slots: {
            default: () => [
                h(DockControl, { "aria-label": "Options" }, () => "o"),
                h(DockControl, { "aria-label": "More" }, () => "m"),
            ],
            collapsed: () => h("span", "…"),
            "persistent-end": () => h("button", { "aria-label": "End" }, "E"),
            ...(capsule ? { capsule: () => h("button", { "aria-label": "Cap" }, "C") } : {}),
        },
        attachTo: document.body,
    });
    undo.push(() => w.unmount());
    const end = (w.element as HTMLElement).querySelector<HTMLElement>("[aria-label=End]")!;
    const expanded = () => w.classes().includes("expanded");
    key();
    end.focus();
    vi.advanceTimersByTime(100);
    await nextTick();
    expect(expanded(), "Tab onto End opened it").toBe(true);
    keyOn(end, "Escape");
    vi.advanceTimersByTime(50);
    await nextTick();
    expect(expanded(), "folded 50 ms after Escape").toBe(false);
    return end;
}

it("Escape with the keyboard's focus on the trailing persistent seat folds it at once", async () => {
    const end = await trailingEscape(false);
    expect(document.activeElement, "focus stays on End").toBe(end);
});

it("Escape on the trailing persistent seat beside a capsule folds it at once", async () => {
    await trailingEscape(true);
});
