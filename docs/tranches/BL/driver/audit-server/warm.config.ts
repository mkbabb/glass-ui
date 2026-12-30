// 11.4.1's demo with the three corner tokens set warm (design/warm-1230/RULING.md), for the owner's eye.
import base from "/Users/mkbabb/Programming/.glass-release-1141/vite.config";
const b = base as { plugins: unknown[] };
export default { ...b, root: "/Users/mkbabb/Programming/.glass-release-1141", cacheDir: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/audit-server/cache/warm", optimizeDeps: { entries: ["index.html"], exclude: ["@mkbabb/glass-ui"] },
    plugins: [...b.plugins, { name: "warm-corners", transformIndexHtml: () => [{ tag: "style", injectTo: "body", children: ":root{--radius-control:var(--radius-stadium)!important;--radius-surface:20px!important;--radius-mark:8px!important}" }] }] };
