p='trees/t/MIGRATION.md'; s=open(p).read(); assert '## 12.0.0' not in s
new='''## 12.0.0

There are no aliases: each removed name is gone, and each renamed one answers only to its new
name.

### Stylesheets: each part brings its own

- **`@mkbabb/glass-ui/styles` carries the foundation only**: the tokens, the theme, the type,
  the glass material, the transitions, the shared utilities and the accessibility rules. The
  script you import a part from imports that part's stylesheet, as it has since 11.0.0, and the
  stylesheets that `styles` still held (the Button's, the Card's, the dock's, the menus', the
  tabs', the Sheet's, the Dialog's, the Slider's and thirteen more) now travel the same way. A site
  that renders its parts from their scripts keeps its one line and adds nothing:

  ```css
  @import "tailwindcss";
  @import "@mkbabb/glass-ui/styles";
  ```

  A site that wears a part's classes on its own markup, with no script of the part's, or that
  builds a sheet by hand for a shadow root, imports the part's sheet, and the sheet of each part
  drawn inside it, after the foundation. The sheets may come in any order.

  ```diff
    @import "@mkbabb/glass-ui/styles";
  + @import "@mkbabb/glass-ui/styles/button";
  + @import "@mkbabb/glass-ui/styles/card";
  ```

- **`@mkbabb/glass-ui/styles.css` is removed**, with the `dist/component-styles.css` file behind
  it. Delete the import; the scripts bring what it held.

- **Tailwind no longer scans glass's files.** A part's stylesheet carries the utilities its
  markup wears, already compiled, and `styles` no longer asks Tailwind to read the package.
  Delete each `@source` line that points into `node_modules/@mkbabb/glass-ui/dist`. A utility
  that your own files wear still comes from your own scan of them.

- **A class you pass to a part beats the part's own utility** of the same property, whichever
  comes later in the page: the part's sit in `@layer utilities.glass`, inside your
  `utilities`.

- **Stylesheets reached by a `dist/` path have moved.** A part has one sheet,
  `dist/styles/<part>.css`, exported as `@mkbabb/glass-ui/styles/<part>`. The foundation's own
  files keep their paths.

  | 11.4 path under `dist/` | 12.0.0 |
  | --- | --- |
  | `components/<part>/styles.css` | `styles/<part>.css` |
  | `components/card/scroll.css` | in `styles/card.css` |
  | `components/dock/styles/index.css`, `components/dock/styles/controls.css` | `styles/dock.css` |
  | `components/tabs/styles/segmented.css`, `components/tabs/styles/drag.css` | `styles/tabs.css` |
  | `components/deck/styles/index.css` | `styles/deck.css` |
  | `components/chip/accent-tone.css` | `styles/chip.css` |
  | `components/text-mark/text-mark.css` | `styles/text-mark.css` |
  | `components/dark-mode-toggle/dark-mode-toggle.css` | `styles/dark-mode-toggle.css` |
  | `components/_shared/menu/menu.css` | `styles/menu.css` |
  | `components/_shared/feedback/feedback-tone.css` | `styles/feedback-tone.css` |
  | `components/_shared/feedback/dot-ring.css` | `styles/dot-ring.css` |
  | `index.css` | `styles/avatar.css` |
  | `control.css` | `styles/field.css` |
  | `disclosure-context.css` | `styles/disclosure.css` |
  | `handmark.css`, `switch.css`, `label.css` and every other `<part>.css` | `styles/<part>.css` |
  | `styles/components.css` | the same path; it names its own layer, so drop `layer(components)` from its import |

### Fonts

- **The brand faces load by URL.** `@mkbabb/glass-ui/styles/fonts` points at
  `@mkbabb/glass-ui/fonts/*` with `font-display: swap`, where it carried every file inline with
  `font-display: optional`. The sheet is 371 bytes gzipped, from 100 KB. Import it from CSS or
  from a script. A `?url` import, or a build step that copies the sheet's text elsewhere, leaves
  its URLs pointing at files that were not copied; there is nothing left to defer. A page whose
  `Content-Security-Policy` listed `data:` for fonts can drop it.
- **The stand-in faces have new names.** `"Plus Jakarta Sans Fallback"` is
  `"Plus Jakarta Sans Fallback SF"`, `"… Segoe"`, `"… Roboto"` and `"… Arial"`, one for each
  platform. A font stack that names the old one reads `var(--font-stack-text)` instead.

### Package

- **`@mkbabb/glass-ui/sidebar` is removed.** Its helpers live in the library's demo
  (`demo/stories/navigation/sidebar/`). Copy the ones you use: `useSidebarState.ts`,
  `useTreeIndex.ts` and `types.ts` stand alone together.
- **The peers change.** `tw-animate-css` is no longer a peer: glass uses none of it, so its
  import and its dependency can go unless your own markup wears `animate-in` and its kin.
  `@vueuse/core` is a required peer. The `vue` peer is `^3.5.25`. `typescript` is an optional
  peer at `>=6.0`, because the declarations read types that TypeScript's DOM library has from
  6.0. npm refuses the install beside an older TypeScript even though the peer is optional, so
  raise `typescript` to `^6.0.3` first. TypeScript 6 also reports `baseUrl` as deprecated:
  delete it from `tsconfig.json` and start the values in `paths` with `./`.
- **Installing from a git URL no longer builds `dist/`.** Install from the registry.

'''
i=s.index('## 11.4.0'); open(p,'w').write(s[:i]+new+s[i:])
