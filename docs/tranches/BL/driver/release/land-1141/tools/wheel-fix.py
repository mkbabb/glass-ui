import sys
p=sys.argv[1]; s=open(p).read()
a=s[s.index("    // The glide's tail: the offset is at its target and the glide still holds the snap."):s.index("    await page.mouse.wheel(Math.round(at.two - at.one), 0);")]
b='''    // The glide's tail: the offset is at its target and the glide still holds the snap. Under
    // Reduce Motion the glide is 150 ms and can land in the frame that reaches the target.
    const held = await page.waitForFunction(
        (one) => {
            const el = document.querySelector<HTMLElement>(".dock-run")!;
            if (Math.abs(el.scrollLeft - one) >= 1) return null;
            return el.style.scrollSnapType === "none" ? "the glide" : "nothing";
        },
        at.one,
        { polling: "raf" },
    );
    const reduced = await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (!reduced) expect(await held.jsonValue(), "what held the run as the wheel came").toBe("the glide");
'''
s=s.replace(a,b)
c='''    // Under Reduce Motion the glide is 150 ms, and the wheel can reach the run once it has
    // landed; the engine's own snap then takes the wheel, and the run still rests on a seat.
'''
assert c in s
s=s.replace(c,'''    // A wheel that reached a landed run is taken by the engine's own snap, and the run still
    // rests on a seat.
''')
open(p,'w').write(s)
