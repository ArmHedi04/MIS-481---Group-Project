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

// ---------- 6. Easter egg: type 1040 ----------
// 1040 is the US individual income tax form. Typing it anywhere
// (outside a form field) makes receipts fall and shows a tax tip.
let typedKeys = "";

document.addEventListener("keydown", function (event) {
    // Do not react while someone is typing in a form
    const tag = event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        return;
    }

    // Keep only the last 4 keys pressed
    typedKeys = (typedKeys + event.key).slice(-4);

    if (typedKeys === "1040") {
        typedKeys = "";
        launchReceipts();
        showToast("You found Form 1040! Tip: the IRS generally recommends keeping tax records for 3 years.");
    }
});

function launchReceipts() {
    for (let i = 0; i < 20; i++) {
        const receipt = document.createElement("span");
        receipt.className = "receipt";
        receipt.style.left = Math.random() * 100 + "vw";              // random column
        receipt.style.animationDelay = Math.random() * 0.8 + "s";     // not all at once
        document.body.appendChild(receipt);

        // Remove it from the page when the animation is over
        setTimeout(function () {
            receipt.remove();
        }, 3500);
    }
}

function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(function () {
        toast.remove();
    }, 5000);
}
