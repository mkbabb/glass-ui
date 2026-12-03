// Copied into an archive tree as vite.critic.config.ts: the tree's own vite.config.ts with its dependency cache kept
// inside the tree (.vite-critic), so a dev server run from a tree whose node_modules is a symlink never writes the
// main checkout's node_modules/.vite.
import { mergeConfig } from "vite";
import base from "./vite.config";

export default mergeConfig(base, { cacheDir: ".vite-critic" });
