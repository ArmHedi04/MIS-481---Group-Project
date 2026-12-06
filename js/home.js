// Home page: animated stats counters - owner: Armaan

// ==========================================================
// home.js - interactive features of html/home.html
// Owner: Armaan
// 1. Find the counters   2. Start when visible   3. Count up
// ==========================================================

// ---------- 1. Find the counters ----------
// Every number with data-count="..." counts up. Without JavaScript the final numbers still show.
const counters = document.querySelectorAll(".stat-number[data-count]");

// Users who prefer less motion just see the final numbers
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (counters.length > 0 && !reduceMotion) {
    // Start every counter at 0 until it becomes visible
    for (let counter of counters) {
        counter.textContent = "0";
    }

    // ---------- 2. Start when visible ----------
    // IntersectionObserver tells us when an element becomes visible
    const counterObserver = new IntersectionObserver(function (entries) {
        for (let entry of entries) {
            if (entry.isIntersecting) {
                countUp(entry.target);
                counterObserver.unobserve(entry.target);   // count only once
            }
        }
    }, { threshold: 0.5 });   // half of the number must be visible

    for (let counter of counters) {
        counterObserver.observe(counter);
    }
}

// ---------- 3. Count up ----------
// Goes from 0 to the number in data-count in 1.5 seconds.
function countUp(counter) {
    const target = Number(counter.dataset.count);   // reads data-count="30" as 30
    const duration = 1500;                          // 1.5 seconds for every counter
    let startTime = null;

    // requestAnimationFrame runs this function once per screen refresh
    function step(timestamp) {
        if (startTime === null) {
            startTime = timestamp;
        }

        // progress goes from 0 (start) to 1 (finished)
        const progress = Math.min((timestamp - startTime) / duration, 1);

        // "Ease out": fast at the start, slows down at the end
        const eased = 1 - Math.pow(1 - progress, 3);

        counter.textContent = Math.round(eased * target);

        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }

    requestAnimationFrame(step);
}
