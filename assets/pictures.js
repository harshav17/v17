// Opens the small pictures of an app at full size, to swipe or step through.
// Without this script, each small picture is a plain link to its image.
const icon = (path) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;

for (const list of document.querySelectorAll(".shots")) {
    const links = [...list.querySelectorAll("a")];
    const viewer = document.createElement("dialog");
    viewer.className = "viewer";
    viewer.setAttribute("aria-label", list.getAttribute("aria-label"));
    viewer.innerHTML = `
        <div class="viewer-bar"><button type="button" class="close" aria-label="Close">${icon("M6 6l12 12M18 6L6 18")}</button></div>
        <div class="slides"></div>
        <div class="viewer-bar">
            <button type="button" aria-label="Previous picture">${icon("M15 5l-7 7 7 7")}</button>
            <p aria-live="polite"></p>
            <button type="button" aria-label="Next picture">${icon("M9 5l7 7-7 7")}</button>
        </div>`;
    const track = viewer.querySelector(".slides");
    const label = viewer.querySelector("p");
    const [close, back, next] = viewer.querySelectorAll("button");
    track.append(...links.map((link) => link.querySelector("img").cloneNode()));
    document.body.append(viewer);

    const last = links.length - 1;
    const current = () => Math.round(track.scrollLeft / track.clientWidth);
    const show = (index, behavior) => track.scrollTo({ left: index * track.clientWidth, behavior });
    const step = (by) => show(Math.min(Math.max(current() + by, 0), last));
    // aria-disabled, not disabled, so the button someone just pressed keeps its focus.
    const update = () => {
        if (!viewer.open) return;
        const index = current();
        const text = `${links[index].textContent.trim()} (${index + 1} of ${links.length})`;
        if (label.textContent !== text) label.textContent = text;
        back.setAttribute("aria-disabled", index === 0);
        next.setAttribute("aria-disabled", index === last);
    };

    links.forEach((link, index) => link.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return; // they want a new tab
        event.preventDefault();
        viewer.showModal();
        show(index, "instant");
        update();
    }));
    close.addEventListener("click", () => viewer.close());
    back.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    viewer.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        step(event.key === "ArrowLeft" ? -1 : 1);
    });
    track.addEventListener("scroll", update, { passive: true });
}
