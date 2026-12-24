"""Round 2: MIGRATION's 12.0.0 lines for the theme, plain Node and the two moved files."""
import sys
p = sys.argv[1] + '/MIGRATION.md'; s = open(p).read()
def sub(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a); s = s.replace(a, b)
sub('''- **A class you pass to a part beats the part's own utility** of the same property, whichever
  comes later in the page: the part's sit in `@layer utilities.glass`, inside your
  `utilities`.
''', '''- **A class you pass to a part beats the part's own utility** of the same property, whichever
  comes later in the page: the part's sit in `@layer utilities.glass`, inside your
  `utilities`. That holds under a variant too (`sm:font-mono` on a Chip), and no rule of
  glass's utilities reaches your own markup's.

- **Your `@theme` values still reach the parts, but for the names glass bridges to its own
  tokens.** `--font-weight-medium`, `--text-base`, `--spacing` and Tailwind's other defaults
  work as they did. A name that `@mkbabb/glass-ui/styles` maps to a token used to change glass's
  utilities when you set it in `@theme`, because your Tailwind compiled them. It now changes
  only your own. Set the token instead, in `:root`:

  | in your `@theme` | set |
  | --- | --- |
  | `--font-sans`, `--font-mono`, `--font-text`, `--font-display` | `--font-stack-sans`, `--font-stack-mono`, `--font-stack-text`, `--font-stack-display` |
  | `--color-<name>` (`--color-primary`) | `--<name>` (`--primary`) |
  | `--text-small`, `--text-caption`, `--text-micro` and the rest of the type scale | `--type-small`, `--type-caption`, `--type-micro` |
  | `--tracking-<name>`, `--leading-<name>` | `--type-tracking-<name>`, `--type-leading-<name>` |
  | `--ease-out`, `--ease-in`, `--ease-standard` | `--motion-ease-out`, `--motion-ease-in`, `--motion-ease-standard` |
  | `--default-transition-duration` | `--duration-fast` |

  ```diff
  - @theme { --font-sans: Georgia, serif; }
  + :root { --font-stack-sans: Georgia, serif; }
  ```

- **Nineteen more entries need a CSS loader in plain Node.** Their scripts now import a
  stylesheet, and Node stops on it with `ERR_UNKNOWN_FILE_EXTENSION`: `/alert`, `/badge`,
  `/button`, `/card`, `/chip`, `/dark-mode-toggle`, `/dialog`, `/dock`, `/dock-trigger`,
  `/dot-ring`, `/easing`, `/infinite-scroll`, `/menu`, `/scroll-progress-rim`, `/select`,
  `/sheet`, `/slider`, `/tabs` and `/toast`. The root and the entries 11.0.0 lists already did
  this. A bundler needs nothing. In vitest, add `@mkbabb/glass-ui` to `server.deps.inline`. A
  server render that leaves packages external bundles this one: `ssr.noExternal` in Vite. A
  bare Node script registers a loader that reads `.css` as an empty module:

  ```js
  import { registerHooks } from "node:module";

  registerHooks({
      load: (url, context, next) =>
          url.endsWith(".css")
              ? { format: "module", source: "", shortCircuit: true }
              : next(url, context),
  });
  const { buttonVariants } = await import("@mkbabb/glass-ui/button");
  ```
''')
sub('''the script brings the sheet, and a second copy is only weight. The foundation's
  own files keep their paths.
''', '''the script brings the sheet, and a second copy is only weight. The foundation's
  own files keep their paths, but for the two under `styles/glass/` in the table. A test or a
  script that reads one of these files off the disk follows the same table.
''')
sub('''  | `components/dock/styles/index.css`, `components/dock/styles/controls.css` | `styles/dock.css` |
''', '''  | `components/dock/styles/index.css`, `components/dock/styles/controls.css`, and each file under them | `styles/dock.css` |
''')
sub('''  | `components/deck/styles/index.css` | `styles/deck.css` |
  | `components/chip/accent-tone.css` | `styles/chip.css` |
''', '''  | `components/deck/styles/index.css`, and each file under it | `styles/deck.css` |
  | `components/chip/accent-tone.css`, `styles/glass/glass-chip.css` | `styles/chip.css` |
  | `styles/glass/liquid-fill.css` | `styles/progress.css` |
''')
open(p, 'w').write(s)
