import { deepActive, shown } from "../focus";

/** A mark in a chart takes focus as a button does. */
type Stop = HTMLElement | SVGElement;

/** Whether Tab can land on it: shown, and not in a region that is closed, inert or off. */
function takesTab(el: Element): el is Stop {
    if (!(el instanceof HTMLElement || el instanceof SVGElement) || el.tabIndex < 0) return false;
    if (el.matches(":disabled") || el.closest("[inert]")) return false;
    return shown(el);
}

function edge(container: Element, from: "first" | "last"): Stop | undefined {
    const all = [...container.querySelectorAll("*")];
    return (from === "first" ? all : all.reverse()).find(takesTab);
}

const answered = new WeakSet<Event>();

/**
 * Tab goes round inside an overlay: from its last stop to its first, and back. reka's focus
 * scope does the same, but counts a control in a closed region as a stop, and focus can't
 * land there, so at that edge Tab was lost. Put it on the overlay's own `keydown`. It works
 * before or after reka's: once focus has gone round, neither finds it at the edge it left.
 */
export function loopTab(event: KeyboardEvent): void {
    if (event.key !== "Tab" || event.altKey || event.ctrlKey || event.metaKey) return;
    // One overlay drawn inside another: the inner one answers.
    if (answered.has(event)) return;
    answered.add(event);
    const container = event.currentTarget as HTMLElement;
    const at = deepActive();
    if (!at || at !== edge(container, event.shiftKey ? "first" : "last")) return;
    event.preventDefault();
    const to = edge(container, event.shiftKey ? "last" : "first");
    if (!to || to === at) return;
    to.focus({ preventScroll: true });
    if (to instanceof HTMLInputElement) to.select();
}
