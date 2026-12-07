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

// ---------- 2. Open / closed status ----------
// The badge next to the dark mode button shows "Open" or "Closed",
// using the business hours from the Contact page in San Diego time.
// When closed, the "Call me" button becomes "Email me".
// Each day is [opening, closing] in minutes after midnight, or null if closed.
// If the hours change, update this list AND the Contact page.
const businessHours = [
    null,           // Sunday: closed
    [630, 960],     // Monday: 10:30 AM - 4:00 PM
    [630, 960],     // Tuesday
    [630, 960],     // Wednesday
    [630, 960],     // Thursday
    [630, 840],     // Friday: 10:30 AM - 2:00 PM
    null            // Saturday: closed
];
const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const businessEmail = "BookkeepingGina@gmail.com";
const businessPhone = "tel:+19145488509";

const statusBadge = document.querySelector("#hours-status");
const contactButton = document.querySelector(".nav-cta");

// Current day (0-6) and minutes after midnight in San Diego,
// so the badge is right for visitors in any time zone.
function getSanDiegoTime() {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Los_Angeles",
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hourCycle: "h23"
    }).formatToParts(new Date());

    const value = {};
    for (let part of parts) {
        value[part.type] = part.value;
    }
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(value.weekday);
    return { day: day, minutes: Number(value.hour) * 60 + Number(value.minute) };
}

// 960 -> "4:00 PM"
function formatTime(minutes) {
    const hour24 = Math.floor(minutes / 60);
    const minute = String(minutes % 60).padStart(2, "0");
    const suffix = hour24 < 12 ? "AM" : "PM";
    const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
    return hour12 + ":" + minute + " " + suffix;
}

// Finds the next opening time, e.g. "opens Monday at 10:30 AM"
function nextOpening(now) {
    for (let i = 0; i < 8; i++) {
        const day = (now.day + i) % 7;
        const hours = businessHours[day];
        if (hours === null) {
            continue;
        }
        if (i === 0 && now.minutes >= hours[0]) {
            continue;                        // today's opening already passed
        }
        let when = dayNames[day];
        if (i === 0) {
            when = "today";
        } else if (i === 1) {
            when = "tomorrow";
        }
        return "opens " + when + " at " + formatTime(hours[0]);
    }
    return "";
}

function updateOpenStatus() {
    const now = getSanDiegoTime();
    const hours = businessHours[now.day];
    const isOpen = hours !== null && now.minutes >= hours[0] && now.minutes < hours[1];

    let detail;
    if (isOpen) {
        detail = "Open now, closes at " + formatTime(hours[1]) + " (San Diego time)";
    } else {
        detail = "Closed now, " + nextOpening(now) + " (San Diego time)";
    }

    if (statusBadge) {
        statusBadge.hidden = false;
        statusBadge.classList.toggle("is-open", isOpen);
        statusBadge.classList.toggle("is-closed", !isOpen);
        statusBadge.querySelector(".status-label").textContent = isOpen ? "Open" : "Closed";
        statusBadge.querySelector(".status-detail").textContent = ": " + detail;
        statusBadge.title = detail;          // tooltip on hover
    }

    if (contactButton) {
        if (isOpen) {
            contactButton.textContent = "Call me";
            contactButton.href = businessPhone;
        } else {
            contactButton.textContent = "Email me";
            contactButton.href = "mailto:" + businessEmail + "?subject=" + encodeURIComponent("Question for Love's Accounting");
        }
    }
}

updateOpenStatus();
setInterval(updateOpenStatus, 60 * 1000);    // check again every minute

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
