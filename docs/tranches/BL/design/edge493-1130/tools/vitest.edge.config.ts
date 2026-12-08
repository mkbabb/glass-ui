// The tree's own vitest config with its cache in the tree (.cache/vite), never in the
// shared node_modules the tree links to. Copied into the tree as vitest.edge.config.ts
// to run row 53's unit test (tests/styles/dock-static-edge.test.ts) on a tree.
import { fileURLToPath } from "node:url";
import { mergeConfig } from "vitest/config";
import base from "./vitest.config";

export default mergeConfig(base, { cacheDir: fileURLToPath(new URL("./.cache/vite", import.meta.url)) });
