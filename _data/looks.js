// In the mood for one look? Put its name here and everyone sees it until you empty this again.
// It can be any folder in _includes/looks, even one that isn't in the rotation.
const pinned = "";

// Otherwise these take turns, one day each, in this order.
const rotation = ["harry-potter", "ink"];

// To try a pin without changing this file: LOOK=new-year npm start
const pin = process.env.LOOK || pinned;
module.exports = {
    today: pin ? [pin] : rotation, // the looks a visitor can land on
    all: [...new Set([...rotation, ...(pin ? [pin] : [])])], // the looks in the page, for ?look=
};
