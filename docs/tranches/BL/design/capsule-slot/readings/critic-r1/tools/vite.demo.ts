// The demo's dev server over this tree, with its own Vite cache (never the main checkout's).
import { resolve } from "node:path";
import { mergeConfig } from "vite";
import base from "../vite.config";
export default mergeConfig(base, {
    root: resolve(__dirname, ".."),
    cacheDir: resolve(__dirname, "../.vite-critic-demo"),
    server: { port: 5471, strictPort: true, host: "localhost" },
});
