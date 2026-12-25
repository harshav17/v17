// Draws the line on the front page the way a long-running job should run:
// it stops partway, then picks up where it left off. Progress is saved, so a
// reload mid-draw resumes from the same spot, and a finished line isn't redrawn.
(() => {
    const KEY = `v17-line-${document.documentElement.dataset.look}`;
    const SPEED = 0.2; // share of the line per second
    const STOP_FOR = 1100; // ms

    const read = () => { try { return Number(sessionStorage.getItem(KEY)) || 0; } catch { return 0; } };
    const save = (value) => { try { sessionStorage.setItem(KEY, value); } catch { /* storage is off */ } };

    let done = read();
    if (done >= 1 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // The wide or the phone drawing, whichever is showing.
    const svg = [...document.querySelectorAll(".line")].find((el) => getComputedStyle(el).display !== "none");
    if (!svg) return;
    const path = svg.querySelector(".stroke");
    const tip = svg.querySelector(".tip");
    const length = path.getTotalLength();
    const stopAt = Number(svg.dataset.stop); // top of the loop
    const late = [...document.querySelectorAll("[data-at]")]; // appear once the line gets that far

    const draw = () => {
        const { x, y } = path.getPointAtLength(length * done);
        path.style.strokeDasharray = `${length * done} ${length}`;
        tip.setAttribute("transform", `translate(${x} ${y})`);
        tip.style.visibility = "visible";
        for (const el of late) el.style.opacity = done >= Number(el.dataset.at) ? "" : 0;
        return { x, y };
    };

    const spark = ({ x, y }) => {
        const el = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        el.setAttribute("class", "spark");
        el.setAttribute("cx", x);
        el.setAttribute("cy", y);
        el.setAttribute("r", 0.7 + Math.random());
        svg.append(el);
        const drift = `translate(${(Math.random() - 0.7) * 26}px, ${(Math.random() - 0.35) * 30}px)`;
        el.animate([{ opacity: 0.9 }, { opacity: 0, transform: drift }], { duration: 700 + Math.random() * 700, easing: "ease-out" })
            .onfinish = () => el.remove();
    };

    const finish = () => {
        path.style.strokeDasharray = "";
        tip.style.visibility = "";
    };

    let last;
    let resumeAt = 0;
    let sparkAt = 0;
    const step = (now) => {
        const elapsed = Math.min(now - (last ?? now), 50);
        last = now;
        svg.classList.toggle("paused", now < resumeAt);
        if (now >= resumeAt) {
            const next = Math.min(done + (elapsed / 1000) * SPEED, 1);
            if (done < stopAt && next >= stopAt) resumeAt = now + STOP_FOR;
            done = next;
            const point = draw();
            if ("sparks" in svg.dataset && now >= sparkAt) {
                spark(point);
                sparkAt = now + 70;
            }
        }
        if (done < 1) requestAnimationFrame(step);
        else { save(1); finish(); }
    };

    addEventListener("pagehide", () => save(done));
    draw();
    requestAnimationFrame(step);
})();
