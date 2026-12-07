/**
 * A trigger's box at rest, for the overlay it opens to be placed against.
 *
 * A press shrinks a dock trigger about its centre (`scale`, controls/triggers.css), and a
 * Select, a menu or a popover opens on that press. Placed against the trigger's painted
 * box, the overlay moved with the press and again when it let go. The box at rest is the
 * painted box with the trigger's own `scale` undone about its `transform-origin`, so the
 * overlay holds still through the press and the trigger keeps its squish. A trigger with
 * no scale is read as it paints. One object per trigger, so the overlay is not re-placed
 * for a new reference on every render.
 */
export interface RestingAnchor {
    readonly contextElement: Element;
    getBoundingClientRect(): DOMRect;
}

const anchors = new WeakMap<Element, RestingAnchor>();

export function restingAnchor(trigger: Element | null | undefined): RestingAnchor | undefined {
    if (!trigger) return undefined;
    let anchor = anchors.get(trigger);
    if (!anchor) {
        anchor = { contextElement: trigger, getBoundingClientRect: () => restBox(trigger) };
        anchors.set(trigger, anchor);
    }
    return anchor;
}

function restBox(el: Element): DOMRect {
    const box = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    const [sx = 1, sy = sx] = (style.scale ?? "none").split(" ").map(Number);
    if (!(sx > 0 && sy > 0) || (sx === 1 && sy === 1)) return box;
    // The origin as a share of the border box, which `transform-origin` is measured in.
    const [ox, oy] = style.transformOrigin.split(" ").map(Number.parseFloat);
    const width = Number.parseFloat(style.width) || box.width / sx;
    const height = Number.parseFloat(style.height) || box.height / sy;
    const fx = style.boxSizing === "border-box" && width > 0 ? ox / width : 0.5;
    const fy = style.boxSizing === "border-box" && height > 0 ? oy / height : 0.5;
    const restWidth = box.width / sx;
    const restHeight = box.height / sy;
    return new DOMRect(
        box.left - (restWidth - box.width) * fx,
        box.top - (restHeight - box.height) * fy,
        restWidth,
        restHeight,
    );
}
