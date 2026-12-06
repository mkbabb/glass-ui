# mkcost10.py: MEASURE-10 part H3 (RU-129). Writes m10/cost10.mjs from s9/cost9.mjs (the ninth's G-11 harness, kept as it
# was) with hard cell 7's clause added to every trigger: the morph's frames from its first rAF after the trigger to the
# landing (`dock:land`), each frame's length the gap between successive rAF starts (callbacks within 4 ms are one
# frame); the clause asks that no frame among the first
# three is longer than twice the median of the rest. The arm's style recalculations (UpdateLayoutTree events from the
# input event that led to the trigger to the first rAF; the arm's latency printed beside) are counted, those under a script stack as forced, with their stacks; the
# clause asks at most one forced. The layout counts and "none under a script stack in the two frames after" stay printed
# beside, as cost9 read them. Output logs/m10-cost.<tag>.<engine>.json. Run it again after editing this file.
import os
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(H, "s9", "cost9.mjs")).read()
s = "// cost10.mjs: m10/mkcost10.py's copy of s9/cost9.mjs with hard cell 7's clause (RU-129); never edit this file.\n" + s
def rep(old, new, n=1):
    global s
    assert s.count(old) == n, (old[:60], s.count(old))
    s = s.replace(old, new)
rep('''                    triggers.push({ a, z, layouts: L.length,''', '''                    // RU-129: hard cell 7. The morph's frames from this trigger to its landing.
                    const land = lands.find((t) => t > mk.ts) ?? null;
                    const rs = rafStarts.filter((t) => t > a && (land === null || t <= land + 20000));
                    const cl = [];
                    for (const t of rs) if (!cl.length || t - cl[cl.length - 1] > 4000) cl.push(t);
                    // frame k's length: the gap from the k-th rAF of the morph to the next (a frame idle before the input
                    // has no cadence, so the morph's frames start at its first rAF); the arm runs from the input event that
                    // led to this trigger (the last EventDispatch within 100 ms before the write mark, else the first
                    // carrier mark in that window) to the first rAF, and its latency is printed beside
                    const lens = cl.slice(1).map((t, i) => +((t - cl[i]) / 1000).toFixed(2));
                    const firstRaf = cl[0] ?? z;
                    const disp = events.filter((e) => e.name === "EventDispatch" && e.ts <= mk.ts && e.ts >= mk.ts - 100000).map((e) => ({ ts: e.ts, type: e.args?.data?.type })).sort((p, q) => p.ts - q.ts);
                    const firstMark = marks.find((m) => m.ts >= mk.ts - 100000 && m.ts <= mk.ts);
                    const armStart = disp.length ? disp[disp.length - 1].ts : firstMark ? firstMark.ts : a;
                    const armInput = disp.length ? disp[disp.length - 1].type : null;
                    const styl = events.filter((e) => e.name === "UpdateLayoutTree" && e.ph === "X" && e.ts >= armStart && e.ts < firstRaf);
                    const stylForced = styl.filter((e) => stackOf(e).length);
                    const head = lens.slice(0, 3), tail = lens.slice(3);
                    const tailMed = tail.length ? med(tail) : null;
                    const hard7 = { frames: lens.length, lens, head, tailMedian: tailMed, headMax: head.length ? Math.max(...head) : null, hitch: tailMed !== null && head.some((x) => x > 2 * tailMed), armInput, armMs: +((firstRaf - armStart) / 1000).toFixed(2), armStyle: styl.length, armStyleForced: stylForced.length, armStyleStacks: stylForced.map((e) => stackOf(e).join(" < ")), armOver: stylForced.length > 1, landed: land !== null };
                    hard7.fail = hard7.hitch || hard7.armOver;
                    triggers.push({ hard7, a, z, layouts: L.length,''')
# `lands` is computed after the trigger loop in cost9; move its definition above the loop
rep('''                const lands = events.filter((e) => e.name === "TimeStamp" && e.args?.data?.message === "dock:land").map((e) => e.ts).sort((p, q) => p - q);
''', '')
rep('''                const triggers = [];
''', '''                const triggers = [];
                const lands = events.filter((e) => e.name === "TimeStamp" && e.args?.data?.message === "dock:land").map((e) => e.ts).sort((p, q) => p - q);
''')
rep('''                    triggerFrames: triggers.map(({ layouts,''', '''                    triggerFrames: triggers.map(({ hard7, layouts,''')
rep('''=> ({ layouts, bound, over: layouts > bound,''', '''=> ({ hard7, layouts, bound, over: layouts > bound,''')
rep('''    results.g11 = { triggerFrames: tf.length,''', '''    results.hard7 = { morphs: tf.length, fail: tf.filter((t) => t.hard7?.fail).map((t) => `${t.k}: first three ${JSON.stringify(t.hard7.head)} against twice the rest's median ${t.hard7.tailMedian}; arm forced style ${t.hard7.armStyleForced}`), short: tf.filter((t) => !t.hard7 || t.hard7.frames < 6).map((t) => `${t.k}: ${t.hard7?.frames ?? 0} frames`) };
    console.log("hard7", JSON.stringify({ morphs: results.hard7.morphs, fail: results.hard7.fail.length, short: results.hard7.short.length }));
    results.g11 = { triggerFrames: tf.length,''')
rep('''writeFileSync(new URL(`m8-cost.${tag}.${ENGINE}.json`, OUT)''', '''writeFileSync(new URL(`m10-cost.${tag}.${ENGINE}.json`, OUT)''')
open(os.path.join(H, "m10", "cost10.mjs"), "w").write(s)
print("wrote m10/cost10.mjs")
