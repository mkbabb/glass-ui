# One-off edit for the R-7 row: the cover reading looks for triggers in the hint's own
# root (a shadow root, where a site portals glass into one) as well as the page.
import sys
p = sys.argv[1] + "/src/components/tooltip/TooltipContent.vue"
s = open(p).read()
old = '''function coversTrigger(plate: HTMLElement): boolean {
    const box = plate.getBoundingClientRect();
    const own = tooltipRoot.trigger.value;
    for (const el of plate.ownerDocument.querySelectorAll("[data-grace-area-trigger]")) {
        if (el === own || own?.contains(el) || plate.contains(el)) continue;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (r.left < box.right && r.right > box.left && r.top < box.bottom && r.bottom > box.top)
            return true;
    }
    return false;
}'''
new = '''function coversTrigger(plate: HTMLElement): boolean {
    const box = plate.getBoundingClientRect();
    const own = tooltipRoot.trigger.value;
    // A hint portaled into a shadow root can lie over triggers in that root and in the page.
    const scopes = new Set<Document | ShadowRoot>([plate.ownerDocument]);
    const root = plate.getRootNode();
    if (root instanceof ShadowRoot) scopes.add(root);
    for (const scope of scopes) {
        for (const el of scope.querySelectorAll("[data-grace-area-trigger]")) {
            if (el === own || own?.contains(el) || plate.contains(el)) continue;
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) continue;
            if (r.left < box.right && r.right > box.left && r.top < box.bottom && r.bottom > box.top)
                return true;
        }
    }
    return false;
}'''
assert old in s, "coversTrigger not found"
open(p, "w").write(s.replace(old, new, 1))
print("fixed")
