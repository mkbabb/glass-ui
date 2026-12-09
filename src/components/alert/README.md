# Alert

`@mkbabb/glass-ui/alert` (also on the package root): a message set in the page, on the
same plate and corner as a Card.

- `Alert` holds an optional icon, an `AlertTitle` and an `AlertDescription`.
- `tone` is `"neutral"` (the default), `"destructive"`, `"success"`, `"warning"` or
  `"info"`. The tone colours the icon and the ink; the plate stays the same for every tone.
- `announce` is `"off"` (the default), `"polite"` (`role="status"`) or `"assertive"`
  (`role="alert"`), for an alert that appears while the page is in use.
- `alertVariants({ tone })` returns the classes, for an element that is not an `Alert`.
