// Adds buttons to each .carousel. Without this script, people can still swipe or scroll it.
for (const carousel of document.querySelectorAll(".carousel")) {
    const track = carousel.querySelector(".slides");
    const slides = [...track.children];
    const controls = carousel.querySelector(".carousel-controls");
    const labels = [...controls.querySelectorAll("[data-slide]")];
    const [back, next] = controls.querySelectorAll("[data-step]");

    const current = () => Math.round(track.scrollLeft / (slides[1].offsetLeft - slides[0].offsetLeft));
    const show = (index) => track.scrollTo({ left: slides[index].offsetLeft - slides[0].offsetLeft });
    // aria-disabled, not disabled, so the button someone just pressed keeps its focus.
    const update = () => {
        const index = current();
        labels.forEach((label, i) => label.setAttribute("aria-current", i === index));
        back.setAttribute("aria-disabled", index === 0);
        next.setAttribute("aria-disabled", index === slides.length - 1);
    };

    labels.forEach((label, i) => label.addEventListener("click", () => show(i)));
    for (const button of [back, next]) {
        button.addEventListener("click", () => {
            const index = current() + Number(button.dataset.step);
            if (slides[index]) show(index);
        });
    }
    track.addEventListener("scroll", update, { passive: true });
    update();
    controls.hidden = false;
}
