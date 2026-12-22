// Untracked: a private dep cache, so this tree never writes into the linked node_modules.
import { mergeConfig } from "vite";
import base from "./vite.config";

export default mergeConfig(base, { cacheDir: ".vite-diag" });
