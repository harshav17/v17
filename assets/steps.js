// The bio, acted out: a ball crosses seventeen steps, misses one, and tries again
// from the last step it reached. It doesn't start over, and neither does a reload.
(() => {
    const KEY = "v17-steps";
    const MISS = 8; // the step it misses the first time
    const HOP = 290; // ms
    const REST = 50; // ms on each step
    const WAIT = 700; // ms before it tries again

    const read = () => { try { return Number(sessionStorage.getItem(KEY)) || 0; } catch { return 0; } };
    const save = (value) => { try { sessionStorage.setItem(KEY, value); } catch { /* storage is off */ } };

    // The wide or the phone drawing, whichever is showing.
    const svg = [...document.querySelectorAll(".steps")].find((el) => getComputedStyle(el).display !== "none");
    if (!svg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const steps = [...svg.querySelectorAll(".step")];
    const ball = svg.querySelector(".ball");
    const arc = Number(svg.dataset.arc); // how far above the higher step a hop goes
    const radius = ball.r.baseVal.value;
    const spots = steps.map((step) => {
        const { x, y, width } = step.getBBox();
        return { x: x + width / 2, y: y - radius - 1 };
    });

    let at = Math.min(read(), steps.length - 1);
    if (at === steps.length - 1) return;
    let missed = at >= MISS;

    const place = ({ x, y }) => { ball.setAttribute("cx", x); ball.setAttribute("cy", y); };
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const animate = (ms, draw) => new Promise((resolve) => {
        let start;
        const frame = (now) => {
            start ??= now;
            const t = Math.min((now - start) / ms, 1);
            draw(t);
            if (t < 1) requestAnimationFrame(frame);
            else resolve();
        };
        requestAnimationFrame(frame);
    });

    // A thrown ball: steady sideways, and up and down under gravity.
    const hop = (from, to) => {
        const up = Math.sqrt(from.y - (Math.min(from.y, to.y) - arc));
        const down = Math.sqrt(to.y - (Math.min(from.y, to.y) - arc));
        return (t) => {
            const fall = t * (up + down) - up;
            place({ x: from.x + (to.x - from.x) * t, y: Math.min(from.y, to.y) - arc + fall * fall });
        };
    };

    const land = () => {
        steps[at].classList.remove("ahead");
        steps[at].animate([{ transform: "none" }, { transform: `translateY(${radius / 2}px)` }, { transform: "none" }], { duration: 220, easing: "ease-out" });
    };

    const miss = async () => {
        missed = true;
        // Falls just short of the next step, and keeps falling.
        const from = spots[at];
        const next = spots[at + 1];
        const gap = (next.x - from.x) * 0.52;
        await animate(HOP * 1.7, (t) => {
            hop(from, { x: from.x + gap / 1.7, y: from.y })(t * 1.7);
            ball.style.opacity = Math.min(1, (1 - t) * 3);
        });
        await wait(WAIT);
        place(from);
        await animate(300, (t) => { ball.style.opacity = t; });
        await wait(200);
    };

    const run = async () => {
        await wait(500);
        while (at < steps.length - 1) {
            if (at + 1 === MISS && !missed) await miss();
            await animate(HOP, hop(spots[at], spots[at + 1]));
            at += 1;
            save(at);
            land();
            await wait(REST);
        }
    };

    steps.forEach((step, i) => step.classList.toggle("ahead", i > at));
    place(spots[at]);
    run();
})();
