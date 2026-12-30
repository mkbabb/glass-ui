// 11.4.1's demo with the cure put in at load: the host-style observer ignores the morph's own per-frame write.
import base from "/Users/mkbabb/Programming/.glass-release-1141/vite.config";
const b = base as { plugins: unknown[] };
const FROM = "            hostStyle = new MutationObserver(() => {";
const TO = `            const withoutMorph = (style: string | null) => (style ?? "").replace(/--dock-morph-t:[^;]*;?\\s*/, "").trim();
            hostStyle = new MutationObserver((records) => {
                const now = withoutMorph(root.getAttribute("style"));
                if (records.every((r) => r.attributeName === "style" && withoutMorph(r.oldValue) === now)) return;`;
export default { ...b, root: "/Users/mkbabb/Programming/.glass-release-1141", cacheDir: new URL("./cache/after", import.meta.url).pathname, optimizeDeps: { entries: ["index.html"], exclude: ["@mkbabb/glass-ui"] },
    plugins: [{ name: "cure", enforce: "pre", transform(code: string, id: string) { if (!id.includes("dockMorphMeasure.ts")) return; const n = code.replace(FROM, TO).replace('attributes: true, attributeFilter: ["style", "class"] }', 'attributes: true, attributeOldValue: true, attributeFilter: ["style", "class"] }'); if (n === code || !n.includes("attributeOldValue")) throw new Error("cure did not apply"); return n; } }, ...b.plugins] };
