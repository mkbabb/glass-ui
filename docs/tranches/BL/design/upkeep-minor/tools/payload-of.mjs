import {readPayload,judge} from "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/upkeep-minor/trees/t/scripts/payload.mjs";import fs from "fs";
const b=JSON.parse(fs.readFileSync("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/upkeep-minor/trees/t/scripts/data/payload.json"));
for(const d of process.argv.slice(2)){try{const {entries,problems}=readPayload(d);console.log("==",d,problems.slice(0,3));for(const l of judge(entries,b))console.log("  ",l)}catch(e){console.log("==",d,String(e).slice(0,100))}}
