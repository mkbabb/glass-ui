// Builds the marks harness pages (the A/B sheet at ab/, and on the cure the fold's fixture at
// proto/challenge/) from one tree (MARKS_TREE) into MARKS_OUT, so a probe reads a static build
// and the tree is free for other work.
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

const tree = process.env.MARKS_TREE as string;
const out = process.env.MARKS_OUT as string;
const fold = process.env.MARKS_FOLD === "1";

export default defineConfig({
    root: tree,
    base: "/",
    plugins: [tailwindcss(), vue()],
    build: {
        cssTarget: ["chrome120", "edge120", "firefox114", "safari16.4", "ios16.4"],
        outDir: out,
        emptyOutDir: true,
        rollupOptions: {
            input: {
                ab: resolve(tree, "ab/index.html"),
                ...(fold ? { fold: resolve(tree, "proto/challenge/index.html") } : {}),
            },
        },
    },
    logLevel: "warn",
});
