# Letters

Drafts, one a site, for the minor after 11.4.0. Each site was built at its newest commit in a copy of its own, first at its own pins and then on this minor's package.

---

## atlas

Hi,

The next glass minor after 11.4.0 builds in atlas as you have it at `be90b8da`, with no edit. It removes nothing.

One thing to look at. In Windows' high-contrast mode a selected tab, chip, toggle or table row now has a 2px edge inside its own box. It used to gain a border that made it grow, so the words beside it moved. `ChartFrame.css` (75) and `PlateFilterChips.vue` (475) draw their own marks in that mode, so check that yours and glass's don't sit on the same element.

Nothing else changes unless you name it.

Thanks,
Mike

---

## sci-report

Hi,

I built both of your branches on the next glass minor, the one after 11.4.0, with atlas packed from its newest branch. Both type-check and build without an edit.

What you'll see is limited to high-contrast mode, where a selected tab, switch, toggle or row keeps its size and gets a 2px edge inside it. Your `SegmentedTabs` rows are the place to look, since they used to widen when one was picked.

You don't have to change a line. While I was there: the lock file on both branches is behind `dashboards/package.json`, so `npm ci` stops. An `npm install` on each will settle it.

Thanks,
Mike

---

## value.js

Hi,

Your demo builds on the coming glass minor from `master` and from `val-431`, unedited.

If you give a glass part a class like `p-4`, it now replaces the part's own `px-2` where before both stayed and the stylesheet's order decided. The same goes for `border`, `inset-0`, `flex-1` and the rest of the shorthands. I ran every class you hand a glass part through the old rule and the new one, and two places come out different. In `ImageEyedropper.vue` (24) your `overflow-hidden` now drops the dialog's own `overflow-y-auto`; that dialog doesn't scroll. In `ColorSpaceSelector.vue` (37) your `line-clamp-none` drops glass's one-line clamp and your own `overflow-visible`, which it already includes. Both look as they did.

You hydrate the first view, so this part is for you. While a page is being taken over from its prerendered markup, `isDark` from `useGlobalDark` now says what the server drew, and turns to the visitor's theme as the component mounts. In 11.4.0 it was right from the first line, but any attribute or inline style the server had drawn for light stayed that way until the theme next changed. So in `App.vue`, on a dark first view, whatever you compute from `isDark` runs once for light and again for dark.

One thing to keep clear of: if you pass a theme value as a prop to a pane that hydrates later, Vue drops that pane's markup when the theme turns and draws it again. None of your lazy panes takes one today. If one ever should, call `useGlobalDark` inside the pane.

In high-contrast mode the picked tab, menu row and toggle keep their size and carry a 2px edge.

Thanks,
Mike

---

## keyframes.js

Hi,

Both `master` and `kf662` build their demo on the next glass minor without a change.

In high-contrast mode the current row in your menus and the picked tab have a 2px edge inside their box and stay the size they are. Your own rules for that mode in `HeroAurora.vue` and `EasingCatalogue.vue` still apply.

Glass asks for keyframes.js 6.6.1 or later from 11.4.0 on, which `kf662` already is.

Thanks,
Mike

---

## fourier-analysis

Hi,

I built the web app from `master` and from `f62g` on the next glass minor, with your own `packages/fourier` built first. Both pass as they are.

The gallery and admin tables will look different in high-contrast mode only: a selected row, checkbox or tab keeps its size, and a checked box loses the square that was drawn round its touch area.

If you ever want the focus ring closer or further out, there's a token for it now, `--focus-ring-offset`, 2px unless you set it. `GalleryCard.vue` (284) and `GalleryDraftsSection.vue` (150) write that 2px by hand and could read it.

You'll need keyframes.js 6.6.1 with glass 11.4.0 or anything after it. You're on 6.3.0.

Thanks,
Mike

---

## daraksha

Hi,

You prerender your pages, so this minor does something for you. `useGlobalDark` used to throw when it ran without a document. It doesn't now, so in `src/main.ts` (16) you can drop `if (isClient)` and let the server seed itself with "dark" like the browser does. Until you do, it works as it does today.

In Windows' high-contrast mode, the current surah in `Contents.vue` (69), the picked choices in `TextSeat.vue` (91, 103), and the current swatch and plate in `ColourPage.vue` (263) and `PortraitsGallery.vue` (103) get a 2px edge inside their own box. It used to be a border, which could make them grow. Everywhere else the pages look as they do now.

Your build passes on the new package, prerender included. There's nothing you have to edit, apart from moving keyframes.js from 6.6.0 to 6.6.1, which glass has asked for since 11.4.0.

Thanks,
Mike

---

## gaggle

Hi,

Both the site and the dashboard branches build on the next glass minor.

Two things you may notice. Rows picked in your tables, and the switches, look right in high-contrast mode now: the edge sits inside the row and the row doesn't grow. And a class you hand to a glass part that sets every side, `p-4` say, now beats the part's own `px-2`. I checked the plain class strings on both branches and none comes out different.

Bring keyframes.js up to 6.6.1 when you move, since glass has needed it from 11.4.0 on.

Thanks,
Mike

---

## Home Assistant

Hi,

The cards build on the next glass minor once your sheet knows the new file names. `src/core/sheet.css` lists glass's modules by their hashed names, and those change with every release. Your build stops and prints the lines to paste. I pasted them in a copy, on `master`, `core-w1b`, `home-w7` and `ui-w6`, and all four went through first time. No stylesheet import had to be added or taken out.

keyframes.js goes from 6.5.0 to 6.6.1 in the same move.

I don't expect you to see a difference on the wall. The only looks that change are in high-contrast mode, which the tablets don't use.

Thanks,
Mike

---

## slides

Hi,

The slides build on the next glass minor straight from 10.1.4, with keyframes.js at 6.6.1. Nothing in a deck looks different.

The one change you could meet is in high-contrast mode, where a picked toggle or tab keeps its size and gets a 2px edge inside its box.

Thanks,
Mike

---

## the invitation

Hi,

The pages prerender and build on the next glass minor from `notes-1223` and from `refine`. I ran only the page build and left the two sync steps alone, so nothing touched the reply form.

If someone opens the site in the dark, the parts that depend on the theme now take the right state as they mount. Before, a part could keep what the server had drawn until the theme changed. That covers your own uses of `useGlobalDark` as well as glass's.

You don't need to edit anything. keyframes.js has to be 6.6.1 (you have 6.4.0).

Thanks,
Mike

---

## speedtest

Hi,

speedtest builds on the coming glass minor without an edit, straight from 11.0.1.

In high-contrast mode, the picked tab and toggle used to grow by a few pixels and push their neighbours. They don't any more, and the mark is a 2px edge inside the part. In every other mode the page looks the same.

Move keyframes.js to 6.6.1 along with it.

Thanks,
Mike

---

## parkway

Hi,

I took parkway from glass 10.1.4 to the next minor in a copy, and it type-checks and builds.

What this minor adds on top of 11.4.0 is small for you: tabs, chips and toggles that keep their size when picked in high-contrast mode, and a 2px edge to mark them. Your board's own focus rings aren't touched.

keyframes.js needs to be at 6.6.1.

Thanks,
Mike

---

## gregg

Hi,

gregg type-checks and builds on the next glass minor as it is. The selected rows in your tables get a 2px edge in high-contrast mode, and that's the only change you'd find.

keyframes.js moves from 6.5.0 to 6.6.1.

Thanks,
Mike

---

## the wedding tracker

Hi,

I couldn't build the tracker on the next glass minor. Its source isn't open to me and the site asks for a sign-in, so this is what the minor changes and not what I saw.

Nothing is removed or renamed. Picked tabs, chips and rows keep their size in high-contrast mode. A class like `p-4` or `flex-1` on a glass part now replaces the part's own `px-2` or `shrink-0`. Glass needs keyframes.js 6.6.1 from 11.4.0 on.

If the build complains, send me the first error.

Thanks,
Mike
