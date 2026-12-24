// queue.mjs <label:groups ...>: several WebKit reads under one hold of the lock; a group already read is not read again.
import { spawnSync } from "node:child_process"; import fs from "node:fs"; const at = (p) => new URL(p, import.meta.url).pathname;
export const RED = "weight,status,enter,hold,press,parts,bound,throws,place,easing,states,route", ALL = "weight,status,enter,overlay,hold,commit,fling,throws,motion,rest,press,parts,bound,roots,fields,states,easing,config,route,place,fade";
export function go(list) { for (const [label, groups] of list) for (const g of groups.split(",")) { if (fs.existsSync(at(`../readings/${label}/webkit-${g}.json`))) continue; process.stdout.write(spawnSync("node", [at("./witness.mjs"), label, "webkit", g], { encoding: "utf8" }).stdout.replace(/^(?:GREEN|RED \d+)\n/gm, "")); } }
if (process.argv[2] === "merged") go([["merged", ALL], ["base4", ALL]]); if (process.argv[2] === "cure") go([["cure4", ALL], ["base4", RED]]);
