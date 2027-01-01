/**
 * The base size at `el`, in px: `--ui-base-size` as a page sets it (`14px`, `1.1rem`), else
 * the root's font size. Every `rem` in glass's sheets reads the same value
 * (`vite.base-size.ts`), so a length script compares against one is read here.
 */
export function baseSizePx(el: HTMLElement, style: CSSStyleDeclaration = getComputedStyle(el)): number {
    const set = /^([\d.]+)(px|rem)$/.exec(style.getPropertyValue("--ui-base-size").trim());
    if (set?.[2] === "px") return Number(set[1]);
    const root = parseFloat(getComputedStyle(el.ownerDocument.documentElement).fontSize) || 16;
    return set ? Number(set[1]) * root : root;
}
