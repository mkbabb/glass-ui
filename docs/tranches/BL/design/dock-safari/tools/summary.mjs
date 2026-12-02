// summary.mjs <probe.json>: the probe rows (probe.mjs) folded into one line per cell kind.
import { readFileSync } from "node:fs";
const data = JSON.parse(readFileSync(process.argv[2], "utf8"));
const rows = Array.isArray(data) ? data : data.rows;
const med = (xs) => { const s = [...xs].sort((a, b) => a - b); return s.length ? Math.round(s[Math.floor((s.length - 1) / 2)] * 1000) / 1000 : null; };
// blur.mjs rows: the toggle's glyph through the morph, as a ratio to its rest folded.
for (const r of rows.filter((r) => r.glyphLowest !== undefined)) {
  const moving = r.series.filter((x) => x.morph);
  const g = moving.map((x) => x.glyph);
  const opened = r.series.filter((x) => x.kind === "open" && !x.morph && x.f > 2).map((x) => x.glyph);
  console.log(`blur ${r.target} ${r.w} ${r.scheme}: ${moving.length} morph frames, glyph median ${med(g)} lowest ${Math.min(...g)} highest ${Math.max(...g)}; at rest open ${opened.at(-1) ?? "-"}`);
}
const agg = {};
for (const r of rows.filter((r) => r.witness === "resize")) {
  const k = `${r.target} ${r.phase} ${r.motion}`;
  const a = (agg[k] ??= { cells: 0, readFrames: 0, reads: 0, rev: 0, over: 0, capture: new Set(), endExp: new Set(), step: 0 });
  a.cells++; a.readFrames += r.readFrames; a.reads += r.resizeReads; a.rev += r.reversals + (r.hReversals || 0); a.over += r.oversteps; a.capture.add(r.captureCalls); a.endExp.add(r.endExpanded); a.step = Math.max(a.step, r.worstStep);
}
for (const [k, a] of Object.entries(agg)) console.log(k.padEnd(40), `cells ${a.cells} readFrames ${a.readFrames} reads ${a.reads} rev ${a.rev} over ${a.over} capture ${[...a.capture].join("/")} endExp ${[...a.endExp]} worstStep ${a.step}`);
const targets = [...new Set(rows.filter((r) => r.target && r.witness).map((r) => r.target))];
for (const t of targets) {
  const taps = rows.filter((r) => r.witness === "tap" && r.target === t);
  const es = rows.filter((r) => r.witness === "end" && r.target === t);
  const ms = es.flatMap((e) => e.morphs);
  console.log(t, `tap ${taps.filter((x) => x.pass).length}/${taps.length}`, `end morphs ${ms.length} faults ${ms.reduce((a, m) => a + m.faults.length, 0)} worstY ${Math.max(...ms.map((m) => m.whole.worstY))} worstScale ${Math.max(...ms.map((m) => m.whole.worstScale))} overlap ${Math.max(...ms.map((m) => m.whole.overlap))} ms ${Math.min(...ms.map((m) => m.ms))}-${Math.max(...ms.map((m) => m.ms))}`);
  for (const e of es) for (const m of e.morphs) if (m.faults.length) console.log("  fault", e.w, e.scheme, e.motion, m.kind, JSON.stringify(m.faults));
}
for (const r of rows.filter((r) => r.witness === "centre")) console.log("centre", r.target, r.w, r.pad, JSON.stringify(r.centre && { pad: r.centre.facePadding, fromStart: r.centre.faceFromStart, toSep: r.centre.faceToSeparator, faceOffRegion: r.centre.faceOffRegion, groupOffRegion: r.centre.groupOffRegion, groupOffPlate: r.centre.groupOffPlate, persistent: r.centre.persistentWidth }));
for (const r of rows.filter((r) => r.witness === "run")) console.log("run", r.target, r.w, r.pitches, r.cur, `open ${r.rest.expanded} port ${r.rest.port} span ${r.rest.span} scroll ${r.rest.scrollLeft}->${r.panned.scrollLeft} current ${r.rest.currentId} ${r.rest.currentWidth} inPort ${r.rest.currentInPort} box ${r.rest.currentBox} port ${r.rest.portBox} visible ${r.rest.visible}/${r.rest.seatWidths.length} cut ${r.rest.cut} toggle ${r.rest.toggle}->${r.panned.toggle} after pan ${r.toggleAfterPan} fits ${r.rest.fits} snap ${r.rest.snap} ${r.how}`);
