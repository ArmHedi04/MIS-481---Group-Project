// ==========================================================
// main.js - shared by all 5 pages
// Owner: Nicolas. Opens and closes the navigation menu on mobile.
// Teammates: put your page features in your own file
// (js/services.js, js/about.js, js/contact.js).
// ==========================================================

// 1. Find the button and the list of links in the page
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// 2. When the button is clicked, show or hide the links
menuButton.addEventListener("click", toggleMenu);

function toggleMenu() {
    // toggle() adds the class "open" if it is missing, removes it if present
    navLinks.classList.toggle("open");

    // Tell screen readers whether the menu is open (true) or closed (false)
    const isOpen = navLinks.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isOpen);
}

