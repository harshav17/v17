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
    const dot = svg.querySelector("circle");
    const length = path.getTotalLength();
    const stopAt = Number(svg.dataset.stop); // top of the loop

    const draw = () => {
        const tip = path.getPointAtLength(length * done);
        path.style.strokeDasharray = `${length * done} ${length}`;
        dot.setAttribute("cx", tip.x);
        dot.setAttribute("cy", tip.y);
        dot.style.visibility = "visible";
    };

    const finish = () => {
        path.style.strokeDasharray = "";
        dot.style.visibility = "";
    };

    let last;
    let resumeAt = 0;
    const step = (now) => {
        const elapsed = Math.min(now - (last ?? now), 50);
        last = now;
        if (now >= resumeAt) {
            const next = Math.min(done + (elapsed / 1000) * SPEED, 1);
            if (done < stopAt && next >= stopAt) resumeAt = now + STOP_FOR;
            done = next;
            draw();
        }
        if (done < 1) requestAnimationFrame(step);
        else { save(1); finish(); }
    };

    addEventListener("pagehide", () => save(done));
    draw();
    requestAnimationFrame(step);
})();
