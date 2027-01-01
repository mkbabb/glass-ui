/** A ToggleGroup's option form, declared once on the group.
 *
 *  - `cell`: a tile, an option of more than one row (a name over its settings, a picture
 *    over a name). Its content stands in a column on the field corner, every tile in a row
 *    takes the row's height, and the selected one draws its own perimeter.
 *  - `line`: a label held to one line. Past the row it ends in an ellipsis.
 *
 *  Unset, an option is one control, and a label wider than the row wraps between words. */
export type ToggleGroupShape = "cell" | "line";
