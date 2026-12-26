// The Harry Potter look's two small surprises: a snitch and some footprints.
(() => {
    const snitch = document.querySelector(".snitch");
    if (!snitch) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // The snitch darts around the stars, and away from the pointer. Left alone, it
    // settles on the mountaintop and stops, until someone comes near again.
    const flySnitch = () => {
        const NEAR = 110; // px from the pointer before it bolts
        const DARTS = 4; // before it settles
        const hero = snitch.closest(".hero");
        const sky = hero.querySelector(".sky");
        const at = { x: 0, y: 0 }; // px from where the page puts it
        const speed = { x: 0, y: 0 };
        let target = { x: 0, y: 0 };
        let pointer;
        let darts = 0;
        let nextDart = 0;
        let last;
        let flying = false;

        const shift = (x, y) => { // page position to px from home
            const box = snitch.getBoundingClientRect();
            return { x: x - (box.x + box.width / 2 - at.x), y: y - (box.y + box.height / 2 - at.y) };
        };
        const away = ({ x, y }) => pointer ? Math.hypot(shift(pointer.x, pointer.y).x - x, shift(pointer.x, pointer.y).y - y) : 0;
        const dart = () => {
            const box = sky.getBoundingClientRect();
            const spots = Array.from({ length: 5 }, () => shift(box.x + Math.random() * box.width, box.y + Math.random() * box.height));
            target = pointer ? spots.reduce((a, b) => (away(b) > away(a) ? b : a)) : spots[0];
        };
        const perch = () => {
            const line = [...hero.querySelectorAll(".line")].find((el) => getComputedStyle(el).display !== "none");
            const [x, y] = line.dataset.perch.split(" ").map(Number);
            const spot = new DOMPoint(x, y).matrixTransform(line.getScreenCTM());
            target = shift(spot.x, spot.y - snitch.getBoundingClientRect().width * 0.09);
        };

        const frame = (now) => {
            const seconds = Math.min(now - (last ?? now), 40) / 1000;
            last = now;
            if (snitch.style.opacity === "0") darts = 0; // still waiting for the line to reach the mountain
            if (pointer && away(at) < NEAR && away(target) < NEAR * 1.5) {
                darts = 0;
                dart();
                nextDart = now + 1500;
            } else if (now > nextDart && darts <= DARTS) {
                darts += 1;
                nextDart = now + 1200 + Math.random() * 1600;
                if (darts > DARTS) perch();
                else dart();
            }
            // A spring: quick off the mark, with a little overshoot.
            for (const axis of ["x", "y"]) {
                speed[axis] += ((target[axis] - at[axis]) * 60 - speed[axis] * 11) * seconds;
                at[axis] += speed[axis] * seconds;
            }
            const landing = darts > DARTS;
            const bob = landing ? 0 : Math.sin(now / 260) * 3;
            snitch.style.transform = `translate(${at.x}px, ${at.y + bob}px) rotate(${Math.max(-20, Math.min(20, speed.x / 25))}deg)`;
            if (landing && Math.hypot(target.x - at.x, target.y - at.y) < 0.3 && Math.hypot(speed.x, speed.y) < 3) {
                flying = false;
                snitch.classList.replace("flying", "perched");
            } else requestAnimationFrame(frame);
        };
        const fly = () => {
            if (flying) return;
            flying = true;
            last = undefined;
            snitch.classList.remove("perched");
            snitch.classList.add("flying");
            requestAnimationFrame(frame);
        };

        const noticed = (event) => {
            pointer = { x: event.clientX, y: event.clientY };
            if (!flying && away(at) < NEAR) { darts = 0; nextDart = 0; fly(); }
        };
        hero.addEventListener("pointermove", noticed);
        hero.addEventListener("pointerdown", noticed);
        hero.addEventListener("pointerleave", () => { pointer = undefined; });
        // The mountain moves when the window changes size.
        addEventListener("resize", () => { if (!flying) { darts = DARTS; nextDart = 0; fly(); } });
        fly();
    };

    // Someone walks across the gap above Writing. Nobody is there.
    const walk = () => {
        const band = document.getElementById("writing").closest(".band").previousElementSibling;
        const STRIDE = 17; // px
        const width = band.clientWidth;
        const height = parseFloat(getComputedStyle(band).paddingBottom);
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("class", "walk");
        svg.setAttribute("height", height);
        svg.setAttribute("aria-hidden", "true");
        const y = (x) => height / 2 + Math.sin(x / 95) * height * 0.13;
        for (let i = 0; i * STRIDE < width; i++) {
            const x = i * STRIDE;
            const turn = Math.atan2(y(x + 1) - y(x), 1) * 180 / Math.PI;
            const side = i % 2 ? 1 : -1;
            // A sole and a heel, pointing the way they're walking.
            svg.insertAdjacentHTML("beforeend", `<path class="print" transform="translate(${x} ${y(x)}) rotate(${turn}) translate(0 ${side * 4.5}) scale(1 ${side})" d="M-1.500 -2C2 -3.200 6.500 -2.800 7 -0.300C7.300 2 3 2.500 -1.500 1.600ZM-3 -1.700V1.500C-7 2.200 -7 -2.200 -3 -1.700Z"/>`);
        }
        band.append(svg);
        const prints = [...svg.children];
        if (still) {
            prints.forEach((print) => print.classList.add("fresh"));
            return;
        }
        new IntersectionObserver(([entry], observer) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            prints.forEach((print, i) => {
                setTimeout(() => print.classList.add("fresh"), i * 170);
                setTimeout(() => print.classList.remove("fresh"), i * 170 + 2200);
            });
        }, { rootMargin: "0px 0px -15% 0px" }).observe(svg);
    };

    if (!still) flySnitch();
    walk();
})();
