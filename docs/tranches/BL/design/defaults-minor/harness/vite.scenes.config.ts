import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { glassCssTarget } from "../vite.targets";
const T = resolve(__dirname, "..");
export default defineConfig({
    root: __dirname,
    logLevel: "warn",
    base: "/",
    publicDir: false,
    resolve: { alias: { "@glass": resolve(T, "src") } },
    plugins: [tailwindcss(), vue()],
    build: { cssTarget: glassCssTarget, outDir: process.env.OUT, emptyOutDir: true, chunkSizeWarningLimit: 9999 },
});
