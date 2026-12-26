# Looks

Each folder here is one look for the whole site. `_data/looks.js` lists the ones that take turns, one day each, by the visitor's own calendar.

To hold one look for everyone, set `pinned` in that file to its name, and `until` to its last day. After that day the looks take turns again. With no `until`, it stays until you empty `pinned`. A pinned look doesn't have to be in the rotation, so a look for an event can wait here until it's wanted.

To see a look on any day, only for yourself, add `?look=` and its name to the address.

A look has two files:

- `head.liquid`: browser colors, favicon, typeface, and the color values that `assets/site.css` uses. Set every value that the other looks set. `site.css` loads after this file, so to change one of its rules, start yours with `[data-look="name"]`.
- `drawing.liquid`: the drawing under the bio, as one wide (`line-wide`) and one phone (`line-phone`) SVG. Draw it finished: that's what people see if they've asked for less motion. Leave no blank lines in this file, because Markdown would break it up.

A look changes colors, type, the drawing and how it moves. It doesn't change the words.

## How the drawings move

- `assets/line.js` (harry-potter, new-year) draws one line. The `<path>` is drawn from start to end and must be a single stroke. `data-stop` is how far along it pauses, from 0 to 1. The `.tip` group rides the end of the line while it draws, and `data-sparks` on the SVG makes it shed sparks. An element anywhere on the page with `data-at` fades in once the line has got that far. Anything else in the SVG stays still.
- `assets/steps.js` (ink) hops a `.ball` across every `.step`, missing one and trying again. `data-arc` is how high it hops.
- `assets/harry-potter.js` flies the `.snitch` around the `.sky`, away from the pointer, until it lands on the line's `data-perch` point. It also walks the footprints above Writing.

Each script does nothing when its drawing isn't on the page.
