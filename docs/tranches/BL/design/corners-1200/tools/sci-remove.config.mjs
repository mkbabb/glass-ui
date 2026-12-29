// sci-remove.config.mjs: sci's own remove tests, read-only at its worktree, with this lane's Chip in the published one's
// place and the letter's one edit (`mode="removable"` becomes `removable`) made in memory. SCI_REF=chip runs it on the lane's
// Chip; SCI_REF=none on the one sci has installed. Run it by tools/sci-remove.sh.
import { pathToFileURL } from "node:url";
const SCI = "/Users/mkbabb/Programming/.u-build/grades-sci", HERE = new URL(".", import.meta.url).pathname;
const vue = (await import(pathToFileURL(`${SCI}/node_modules/@vitejs/plugin-vue/dist/index.mjs`))).default;
const lane = process.env.SCI_REF !== "none";
export default {
    root: SCI,
    cacheDir: process.env.SCI_CACHE,
    plugins: [
        { name: "letter", enforce: "pre", transform: (s, id) => (lane && id.endsWith("/tool/row/PlaceField.vue") ? s.replace('mode="removable"', "removable") : undefined) },
        vue(),
    ],
    resolve: {
        dedupe: ["vue", "reka-ui", "@vueuse/core"],
        alias: [
            { find: /^@\//, replacement: `${SCI}/dashboards/` },
            ...(lane ? [{ find: /^@mkbabb\/glass-ui\/chip$/, replacement: `${HERE}../trees/t/src/components/chip/index.ts` }] : []),
        ],
    },
    server: { fs: { strict: false } },
    test: {
        environment: "happy-dom",
        globals: true,
        server: { deps: { inline: [/@mkbabb[\\/]/, /trees\/t\/src/] } },
        include: ["tests/unit/eddiediff/{owed,polish,repair-s1,repair-r1}.spec.ts"],
    },
};
