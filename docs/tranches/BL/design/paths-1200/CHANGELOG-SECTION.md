# The 12.0.0 section's lines from this lane

They go under `## 12.0.0`, each with its step in MIGRATION.md.

### Stylesheets

- **`@mkbabb/glass-ui/styles` is the foundation alone**, 30,465 bytes gzipped, from 54,546. Each part's stylesheet arrives with the part's script, so a page loads the sheets of the parts it draws. A page that draws one Button loads 32,759 bytes of CSS, from 57,167. The sheets give the same look in any order, and your own CSS beats them wherever it loads.
- **Your rules win over a part's.** Every rule of a part, and every component class of `styles`, is in `@layer components.glass`, so a rule of yours in `@layer components` or in no layer wins at any weight, before the part's sheet or after it. The Slider's rules were outside every layer and are in it now, so a class you pass to a Slider takes effect.
- **Tailwind has nothing to scan in glass.** Each part's sheet carries its own utilities, compiled. Take out every `@source` line that points into the package.
- **Each part's sheet has an export**, `@mkbabb/glass-ui/styles/<part>`, for a shadow root or a sheet you build by hand.
- **`@mkbabb/glass-ui/styles.css` is gone.** So are the `dist/components/**/*.css` paths, the parts' sheets at the top of `dist/`, and two files under `dist/styles/glass/`; MIGRATION.md has each file's new one.
- **A class you pass to a part wins** over the part's own utility for the same property, wherever the two rules sit, under a variant (`sm:font-mono`) as well. A disabled or an invalid control still shows that it is, with the focus on it as well; write the state (`disabled:opacity-90`) to change it.
- **Your `@theme` reaches the parts by the names Tailwind and glass's faces and radii use** (`--text-base`, `--font-sans`, `--radius-button`). For a name that glass maps to a token, such as `--color-primary`, set the token. MIGRATION.md has the list.
- **Nineteen more entries need a CSS loader in plain Node**, `/button`, `/card`, `/dock` and `/menu` among them, because their scripts import their stylesheets. Bundlers need nothing. MIGRATION.md names them all and gives the loader.
- A disclosure's text keeps its own leading (1.4) on every page. A page whose Tailwind had not met the theme value inherited its parent's.
- A dock's dropdown trigger keeps its corner while it has the keyboard's focus. It took the control corner before.
- In forced colours a selected DataTable card draws its edge in the system's highlight colour. The focus ring's rule came later and took it.

### Fonts

- **The brand faces are files, not inline data.** `styles/fonts` is 371 bytes gzipped, from 100,386, and a face downloads when text uses it. They swap in, so a first visit reads at once and ends in the brand face.
- **The stand-ins fit.** SF on Apple's systems and Arial are scaled from measured widths, at 16px for text and 48px for headings, to within 1% of the brand face. Segoe UI and Roboto have faces of their own as well.

### Package

- **`tw-animate-css` is no longer a peer.** Glass uses none of it.
- `@vueuse/core` is a required peer, `vue` is `^3.5.25`, and `typescript` is an optional peer at `>=6.0`. npm refuses an install beside TypeScript 5.
- **`@mkbabb/glass-ui/sidebar` is gone**; its helpers are in the demo, to copy.
- Installing from a git URL no longer builds `dist/`.

### Parts

- `cn` takes a border colour by any name (`border-border`, `border-(--edge)`), so the last one you give replaces the ones before it. It knew palette numbers only (`border-red-500`).
- `text-small` and `text-caption` take a weight class, and `text-micro` a `leading-*`, in whichever order the rules load.
- A cell Chip is one size whatever its `size`, from `chipVariants()` too. The function used to hand back both sizes' classes.
- `TableHead` carries `data-slot="table-head"`, and its alignment sits in the Table's stylesheet. `data-align` works as before.
- A ToastAction no longer answers to an ancestor with the class `destructive`. No toast has set one since tones came in.
