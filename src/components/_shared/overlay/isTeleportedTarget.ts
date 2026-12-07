/**
 * Detect whether a DOM target is inside a dock-owned teleported overlay.
 *
 * Dock-owned popovers/selects/menus mark their teleported content with
 * `data-glass-dock-portal` and `data-glass-dock-owner`. That keeps click-away
 * logic scoped to the owning dock instead of depending on Reka internals,
 * ARIA roles, or broad class names.
 *
 * It lives HERE, beside `overlayContentAttrs()`, because this predicate and that
 * writer are two halves of one contract: the reader parsed an attribute pair
 * that five hand-written call sites in five different files were each spelling
 * for themselves. Sitting in `dock/` it was a reader with no visible writer.
 */
export function isTeleportedTarget(
    target: EventTarget | Event | null,
    ownerId?: string,
): boolean {
    const portal = portalOf(target);
    if (!portal) return false;
    if (!ownerId) return true;
    return portal.getAttribute("data-glass-dock-owner") === ownerId;
}

/**
 * The portal holding `target`. Given the event, the portal is read from its composed
 * path, so a press inside a shadow root, which `document` sees retargeted to the
 * outermost host, still finds the portal it landed in. Given a node (a `relatedTarget`),
 * it walks up from the node.
 */
function portalOf(target: EventTarget | Event | null): Element | null {
    if (typeof Event !== "undefined" && target instanceof Event) {
        for (const node of target.composedPath()) {
            if (node instanceof Element && node.hasAttribute("data-glass-dock-portal")) return node;
        }
        return null;
    }
    return target instanceof Element ? target.closest("[data-glass-dock-portal]") : null;
}
