// m3-O159.mjs <tree>: the 10.1.5 release spec's "m3 O-159" source check, replayed in node on a tree.
import { readFileSync } from "node:fs";
const root = new URL(`file://${process.argv[2]}/src/components/dock/`);
const props = readFileSync(new URL("composables/useDockShellProps.ts", root), "utf8");
const body = props.slice(props.indexOf("export interface DockProps {"), props.indexOf("/** The resolved shell-prop"));
const members = [...body.matchAll(/^ {4}(\w+)\?:/gm)].map((m) => m[1]).sort();
const readme = readFileSync(new URL("README.md", root), "utf8");
const table = readme.slice(readme.indexOf("## GlassDock props"), readme.indexOf("## Slots"));
const named = [...table.matchAll(/^\| `(\w+)` \|/gm)].map((m) => m[1]).sort();
const delay = readFileSync(new URL("constants.ts", root), "utf8").match(/DOCK_COLLAPSE_DELAY_MS = (\d+)/)[1];
console.log(`members ${members.length} named ${named.length} equal ${JSON.stringify(named) === JSON.stringify(members)} delay ${delay} readme names it ${readme.includes(`(${delay} ms)`)}`);
