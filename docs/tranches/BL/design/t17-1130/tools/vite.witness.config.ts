// Builds the lane's witness page against one tree's src (T17_TREE) into T17_OUT.
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

const tree = process.env.T17_TREE as string;
const out = process.env.T17_OUT as string;

export default defineConfig({
    root: resolve(tree, "t17w"),
    base: "./",
    resolve: { alias: { "@glass": resolve(tree, "src") } },
    plugins: [tailwindcss(), vue()],
    build: {
        cssTarget: ["chrome120", "edge120", "firefox114", "safari16.4", "ios16.4"],
        outDir: out,
        emptyOutDir: true,
    },
    logLevel: "warn",
});
