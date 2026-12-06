# Surfaces for 11.2.1: notes to the sites

Six notes, each to send as written once 11.2.1 is published. The last one goes to every site,
Home Assistant and gaggle included. The fourier note's studio paragraph follows the owner's
ruling on the studio's floor (LANDING, question 5); it is written for the lane's recommendation.

## fourier

Hi fourier,

Five changes in glass-ui 11.2.1 touch your pages, and I'd be grateful if you could look at two of them on a phone.

The detached studio's floor no longer counts the studio's own margins as room. It was `min(20rem, 100%)` of the column, so a studio with 16 px margins in a 345 px column held 320 px and ran 7 px past the edge, which is why `workspace.css` moved your page gutter from the shell's margin to the host's padding. The floor is now the studio's own size, capped at its column: in that column it takes the 313 px its margins leave, beside something wide in a flex row it still holds 320, and a margin on the shell is safe again. Your padding can stay as it is. One place still holds 320 below 20rem, a grid track that sizes from its content (`auto` or `1fr`); `minmax(0, 1fr)` gives the studio the track there. Could you open the equation and visualize pages at 345 px and tell me whether anything moved?

Plates that wear `glass-opaque` (the studio's stage and side cards, and the loading status) no longer blur what is behind them, and neither do the glass plates, search bars and segmented tracks inside them. They look the same, since their fill was already opaque, but the browser stops sampling the page behind each one. The Select triggers, toggle items and command input inside them, and your plot tools' dock, keep their own blur. If you added anything of your own to switch the plates' blur off, it can go.

Your gallery cards no longer lift their shadow when the open button takes keyboard focus. The comment in `GalleryCard.vue` counts that lift as one of the card's focus channels, beside the ring on the button. Card stopped lifting for focus inside it, because it can't tell a card whose face is one button from a card that holds a field. If you'd like the lift back, one rule in `GalleryCard.vue` does it:

```css
.gallery-card:has(.card-open:focus-visible) {
    --card-cast-rung: var(--glass-shadow-floating);
}
```

ConfiguratorLayer headers no longer cut a title short. A header whose title and sub-label don't fit beside its actions now puts the sub-label on a second line, and the title wraps only when it can't fit on its own, with the actions and the chevron kept on the first line. Your headers today ("Function" with its `f(t)`, "Series", "Coefficients") are short enough that they should look the same; a longer one will wrap where it used to end in an ellipsis.

Your Toaster sits at `bottom-left`, and on a phone it now really sits at the bottom. Before, every bottom position stacked at the top below 640 px. If something of yours is fixed along the bottom edge on a phone, `position="top-left"` keeps the old place.

Thanks,
Mike

## value.js

Hi value.js,

Three changes in glass-ui 11.2.1 reach your pages: one in the Configurator pieces, one in the colour picker and one in your toasts.

The ellipses you asked about are gone. A ConfiguratorLayer header shows its whole title and sub-label: on one line when they fit beside the actions, with the sub-label on a second line when they don't, and the actions and chevron stay on the first line. A ConfiguratorRow's label, sub-label and token name wrap the same way, and the easing editor's literal wraps inside its copy button, which grows to hold it, with the copy glyph on the first line. Could you look at the slider pane and the gradient's easing editor at 390 px and tell me whether anything reads awkwardly?

The picker's scroll area (`card-scroll-host`) now stops the browser from nudging your scroll position when the shrinking header changes height. That nudge used to pull the list back across the point where the header condenses, so the header could flip back and forth while someone scrolled slowly past it. Would you scroll the picker slowly past that point on a phone and tell me whether the header now holds still?

Your Toaster uses the default `bottom-right`, and on a phone it now sits at the bottom, where before it stacked at the top. If the bottom of the screen is taken on a phone, `position="top-right"` keeps it where it was.

Thanks,
Mike

## keyframes

Hi keyframes,

Two changes in glass-ui 11.2.1 move things you'll see.

The ConfiguratorLayer titles in your side sheet no longer ellipsize beside their actions ("Ph…" beside "To keyframes", "Stag…" beside "Reel"). A header now keeps the whole title: the sub-label moves to a second line when it doesn't fit, the title wraps only when it can't fit on its own, and the actions and chevron stay on the first line. The easing literal does the same inside its copy button, which grows to hold it. Could you read the side sheet at 844 × 390, the size you measured, and tell me how the headers sit there? I couldn't open your page from here.

The Toaster's bottom positions now sit at the bottom on a phone too. Yours uses the default, `bottom-right`, so on a phone your toasts move from the top of the screen to the bottom. If that collides with anything along the bottom edge, `position="top-right"` puts them back.

Thanks,
Mike

## daraksha

Hi daraksha,

The colour page's bench uses `card-scroll-host`, and in glass-ui 11.2.1 that class turns off the browser's scroll anchoring inside it. Anchoring kept the visible content still when something above it changed height, and it was fighting the shrinking Card header. If anything above the visible part of the bench grows or shrinks while someone is reading it, the view will now move with it. Could you check the bench after a change that adds or removes rows above the fold?

Thanks,
Mike

## atlas

Hi atlas,

Your gallery cards set `--glass-level: 0` in dark so the constellation stops showing through. That makes the fill opaque, but each card's blur keeps running behind it, sampling a page it can no longer show. Would you add `backdrop-filter: none` beside the level in your `.dark .dash-card` rule? The cards look the same, and the browser stops blurring what is behind them in dark. The `--glass-tint-strength: 0%` line beside it can go too: glass no longer reads that property. (In 11.2.1 `glass-opaque` switches the blur off as well, but it sets the level in every theme, and your cards stay frosted in light, so your own rule is the right place.)

Thanks,
Mike

## Every site

Hi,

A few small changes in glass-ui 11.2.1 that you may notice:

- A heading that wears `truncate` stays on one line with its ellipsis. The heading styles' balanced wrapping used to switch `truncate` off. A heading or a line of body text inside something set to `white-space: nowrap` now stays on one line as well, where it used to wrap.
- A Card no longer lifts its shadow and edge when a field or a button inside it takes keyboard focus, so a press inside a resting Card no longer runs its shadow. A selectable Card keeps its own focus ring. If a card of yours is one button stretched over the whole card and you want the lift back, `.your-card:has(.your-button:focus-visible) { --card-cast-rung: var(--glass-shadow-floating); }` gives it back.
- A non-modal Dialog or Sheet that closes because someone moved focus to something outside it leaves focus where they put it, instead of sending it back to the button that opened it.
- A page that renders an open Dialog or Sheet on a server no longer throws.
- A CardHeader without `shrink` no longer listens to the page's scroll, and one whose `shrink` changes after it mounts follows the change.

If any of these changes something you depended on, I'd like to hear about it.

Thanks,
Mike
