# Looks

Each folder here is one look for the whole site. The live one is named in `_data/look.js`.

A look has two files:

- `head.liquid`: browser colors, favicon, typeface, and the color values that `assets/site.css` uses. Set every value that the other looks set.
- `line.liquid`: the drawing under the bio, as one wide and one phone SVG. The `<path>` is drawn from start to end and must be a single stroke. `data-stop` is how far along it pauses, from 0 to 1. The `.tip` group rides the end of the line while it draws, and `data-sparks` on the SVG makes it shed sparks. An element anywhere on the page with `data-at` fades in once the line has got that far. Anything else in the SVG stays still. Leave no blank lines in this file, because Markdown would break it up.

A look changes colors, type and the drawing. It doesn't change the words.
