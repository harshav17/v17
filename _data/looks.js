// In the mood for one look? Put its name in `pinned` and everyone sees it.
// `until` is its last day, such as "2026-12-26". Leave that empty to keep it until you empty `pinned`.
// It can be any folder in _includes/looks, even one that isn't in the rotation.
const pinned = "harry-potter";
const until = "2026-12-26";

// Otherwise these take turns, one day each, in this order.
const rotation = ["harry-potter", "ink"];

// To try a pin without changing this file: LOOK=new-year npm start
const pin = process.env.LOOK ? { look: process.env.LOOK, until: "" } : { look: pinned, until };
module.exports = {
    pin,
    rotation,
    all: [...new Set([...rotation, pin.look].filter(Boolean))], // the looks in the page, for ?look=
    fallback: pin.look || rotation[0], // for people without JavaScript
};
