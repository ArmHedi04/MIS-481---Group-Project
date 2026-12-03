// ==========================================================
// main.js - shared by all 5 pages
// Owner: Nicolas. Each numbered block is one feature.
// Teammates: put your page features in your own file
// (js/home.js, js/services.js, js/about.js, js/contact.js).
// ==========================================================

// ---------- 1. Mobile menu ----------
// Find the button and the list of links in the page
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// When the button is clicked, show or hide the links
menuButton.addEventListener("click", toggleMenu);

function toggleMenu() {
    // toggle() adds the class "open" if it is missing, removes it if present
    navLinks.classList.toggle("open");

    // Tell screen readers whether the menu is open (true) or closed (false)
    const isOpen = navLinks.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isOpen);
}

// ---------- 2. Tax Day countdown ----------
// Shows how many days are left until April 15 in the top bar.
const taxText = document.querySelector("#tax-text");

if (taxText) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);               // ignore the time of day

    let taxDay = new Date(today.getFullYear(), 3, 15);   // months start at 0: 3 = April
    if (today > taxDay) {
        taxDay = new Date(today.getFullYear() + 1, 3, 15); // already passed: next year
    }

    const msPerDay = 1000 * 60 * 60 * 24;
    const daysLeft = Math.round((taxDay - today) / msPerDay);

    if (daysLeft === 0) {
        taxText.textContent = "Tax Day is today.";
    } else {
        taxText.textContent = "Tax Day is in " + daysLeft + " days.";
    }
}

// ---------- 3. Header on scroll ----------
// When the page moves down more than 20px, the header gets the class "scrolled".
const siteHeader = document.querySelector(".site-header");

window.addEventListener("scroll", function () {
    // toggle(name, condition): adds the class if the condition is true, removes it if false
    if (siteHeader) {
        siteHeader.classList.toggle("scrolled", window.scrollY > 20);
    }
});

// ---------- 4. Dark mode ----------
// The button adds or removes the class "dark" on <body>.
// localStorage remembers the choice when you change page.
const themeButton = document.querySelector("#theme-toggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

if (themeButton) {
    updateThemeButton();
    themeButton.addEventListener("click", switchTheme);
}

function switchTheme() {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    if (isDark) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
    updateThemeButton();
}

function updateThemeButton() {
    const isDark = document.body.classList.contains("dark");
    themeButton.setAttribute("aria-pressed", isDark);
    if (isDark) {
        themeButton.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeButton.setAttribute("aria-label", "Switch to dark mode");
    }
}

// ---------- 5. Scroll animations ----------
// Every element with class="reveal" appears when it enters the screen.
const revealItems = document.querySelectorAll(".reveal");

// Only hide things once we know JavaScript is running
document.body.classList.add("reveal-ready");

// IntersectionObserver tells us when an element becomes visible on screen
const revealObserver = new IntersectionObserver(function (entries) {
    for (let entry of entries) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);   // animate only once
        }
    }
}, { threshold: 0.15 });   // 15% of the element must be visible

for (let item of revealItems) {
    revealObserver.observe(item);
}
