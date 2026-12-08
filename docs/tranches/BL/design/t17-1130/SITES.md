# What glass 11.3.0's marks and depth work means for each site

Hi all,

Here's the first part of glass 11.3.0: a new way to underline and highlight words, text that can sit behind and in front of a figure, and a few things that were missing on parts you already use. It's a minor release. Nothing you import is renamed or removed, and a page at rest looks as it did. What you'll notice on your own pages is how a change arrives: Aurora, the Blob, FourierField and Constellation now take a new setting over a few frames instead of in one, and Constellation no longer needs a remount for it.

## For everyone

- **TextMark, an underline and a highlight drawn from the type.** Three classes come with the styles: `mark-underline`, `mark-highlight` and `mark-clear`. A `<TextMark>` component, at `@mkbabb/glass-ui/text-mark`, draws the mark in when it scrolls into view. The mark is the browser's own text decoration, so it follows each line, skips descenders, sits right in either writing direction, and reads the same in print and with JavaScript off. The highlight is the same decoration grown to the x-height behind the letters, tinted from your accent's hue. Under reduced motion the mark is simply there. `seat="clear"` (or the `mark-clear` class) sets one unbroken rule under the descenders, for a phrase like "by program" that the skip would cut into dashes. HandMark stays as it is through 11.x and leaves in 12.0.0, so you can move over whenever suits you.
- **Text behind and in front of a figure.** A `depth` class and three `data-depth` values put a run of a heading behind a figure and the next run in front of it. A title can wrap round a Blob, a caption can lap its picture, a reading can sit on its instrument. One layer per scene can trail the page a little as you scroll. Scroll drives it, with no script, and it stops under reduced motion while the overlap stays. The demo's front page opens on it now, "Glass" behind the Blob and "UI" in front. A new Depth page shows the three layouts with the travel as set, at half, and still, each at its own address, and the still form keeps the same height as the moving one. A caption over a photo needs `surface="opaque"`: a frosted plate can't carry text over a picture at a readable contrast.
- **`useScrollProgress` reads a scroller of your own.** Pass `{ scroller: el }` and you get that element's scroll as 0 to 1, re-read when its content grows. The page-scroll form is unchanged.
- **Constellation takes changes live, and pauses.** Every prop now reaches the running field without a remount. A new `link` or `opacityCeiling` eases to its value in about a third of a second, and a new `count` or `seed` fades the old field out and the new one in, in about a second; under reduced motion each stays, just shorter. `pause()` and `resume()` hold the field and run it on from where it was. A paused field still finishes a change you make, whether you made it before the pause or during it, and then holds again.
- **Aurora, the Blob and FourierField take a new setting gently.** A prop, a preset or a slider in your settings panel used to land in one frame. Now each number eases in over about half a second (about a tenth of a second under reduced motion) and colours turn the short way round the wheel. A change that makes a different picture, like Aurora's medium or FourierField's figure, fades out and back in. A Blob satellite you remove merges into the body before it goes, and a new one emerges from it. A paused surface finishes the change too, then holds. Nothing to change on your side. If you capture frames, `data-aurora-settled` waits for the change to land, and the Aurora instance has a `settling` flag.
- **If you've flattened glass's menus and popovers.** Setting the floating or overlay blur radius to `0` leaves their thin fill behind, and every menu, popover, tooltip, select, dialog and sheet turns see-through. To flatten one, use `surface="opaque"` on DialogContent and SheetContent, or `data-surface="opaque"` on the other contents. That lays a solid ground and drops the blur in one step.

## atlas

- TextMark is the redesign of the underline and highlight you asked for: no wobble, ends within a few pixels of the words, and the clear seat for "by program". Your pages use HandMark in a good many places. They keep working as they are until 12.0.0. I'd love a read of TextMark on one page of yours before then.
- The see-through menus you met on the first release candidate, after zeroing a blur radius, are the note above. The opaque surface is the way to flatten them.
- The command palette that jumps in height as you type (up to 195px a key) will ease to its new height in 11.4.0, once I've measured what that costs in layout.
- Your plan to search through the dock's search helper, and a dock that grows away from your legend, are both questions I still owe you an answer on. Until then the helper stays as it is, names and all, and the dock grows the way it does today. The dock's own pass makes its morph state public as a `data-morphing` attribute on its root, so you won't need to infer it.

## Home Assistant

- Your ask for one token to turn off a held slider's grasp blur goes to a short design pass first. I want to settle whether a turned-off grasp should still show the hand some other way before I name the token. Your `backdrop-filter: none` on the slider's carriers keeps working until then.
- The Metric asks (the degree sign's gap, the unit's size, the hole beside a short number, a word in the value slot, the face, and a size that fits a thermostat ring) go into the same design pass as the Metric's voice, with your notes as input. I'll show you that before it ships.
- The dock seat that was lopsided round a short word is fixed by the dock redesign in this release: every seat is as wide as its content, so the four-pitch setting no longer does anything. Your other dock notes are in the dock's own pass.

## fourier, speedtest and gaggle

- The Metric's voice (the label's capitals, the value's mono face and weight, the gap before the unit) is in a design pass now. I'll show it on speedtest's charts sheet and gaggle's kit before anything changes, and a change you'd see by default waits for 12.0.0 unless you'd like it sooner.
- fourier, your pages use HandMark too. TextMark is there whenever you'd like to try it.

## value.js

- You use HandMark too, and it carries on unchanged through 11.x. TextMark is ready when you are.

## One thing I still need to see myself

The depth layer runs on Safari 26. I want to watch it on an iPhone during a fast flick, on the front page and on the Depth page, before calling it done: if the Blob shivers against the words, Safari gets the still version.

Thanks,
Mike
