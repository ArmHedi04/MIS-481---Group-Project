// About page: interactive FAQ - owner: Carmen

// ==========================================================
// about.js - interactive features of html/about.html
// Owner: Carmen
// 1. Concern tabs   2. Read more   3. FAQ open/close
// 4. FAQ filter and search   5. Expand all
// ==========================================================

// ---------- 1. Concern tabs ----------
// Clicking a tab shows its panel and hides the others.
const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

for (let button of tabButtons) {
    button.addEventListener("click", showTab);
}

function showTab(event) {
    const clicked = event.currentTarget;

    // Remove "active" from every tab and panel
    for (let button of tabButtons) {
        button.classList.remove("active");
        button.setAttribute("aria-selected", "false");
    }
    for (let panel of tabPanels) {
        panel.classList.remove("active");
    }

    // Add "active" to the clicked tab and to its panel.
    // data-tab="tax" on the button matches id="tab-tax" on the panel.
    clicked.classList.add("active");
    clicked.setAttribute("aria-selected", "true");
    const panel = document.querySelector("#tab-" + clicked.dataset.tab);
    panel.classList.add("active");
}

// ---------- 2. Read more (Meet Gina) ----------
const readMoreButton = document.querySelector("#read-more");
const moreText = document.querySelector("#gina-more");

if (readMoreButton) {
    readMoreButton.addEventListener("click", function () {
        moreText.classList.toggle("open");

        const isOpen = moreText.classList.contains("open");
        readMoreButton.setAttribute("aria-expanded", isOpen);
        if (isOpen) {
            readMoreButton.textContent = "Read less";
        } else {
            readMoreButton.textContent = "Read more";
        }
    });
}

// ---------- 3. FAQ: open and close one answer ----------
const faqItems = document.querySelectorAll(".faq-item");
const faqQuestions = document.querySelectorAll(".faq-question");

for (let question of faqQuestions) {
    question.addEventListener("click", toggleAnswer);
}

function toggleAnswer(event) {
    const button = event.currentTarget;
    const item = button.parentElement;          // the .faq-item box

    item.classList.toggle("open");

    const isOpen = item.classList.contains("open");
    button.setAttribute("aria-expanded", isOpen);
}

// ---------- 4. FAQ filter buttons and search ----------
// Each question has data-category. A question is shown only if it matches
// the chosen filter ("all" matches everything) AND the words typed in the search box.
const filterButtons = document.querySelectorAll(".filter-button");
const searchInput = document.querySelector("#faq-search");
const emptyMessage = document.querySelector("#faq-empty");
let currentFilter = "all";

for (let button of filterButtons) {
    button.addEventListener("click", function () {
        currentFilter = button.dataset.filter;

        // Highlight only the clicked filter button
        for (let other of filterButtons) {
            other.classList.remove("active");
            other.setAttribute("aria-pressed", "false");
        }
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        showMatchingQuestions();
    });
}

// "input" runs every time a letter is typed or deleted
if (searchInput) {
    searchInput.addEventListener("input", showMatchingQuestions);
}

function showMatchingQuestions() {
    // Lower case so "Tax" and "tax" count as the same word
    const searchText = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let visibleCount = 0;

    for (let item of faqItems) {
        const matchesFilter = currentFilter === "all" || item.dataset.category === currentFilter;
        const matchesSearch = item.textContent.toLowerCase().includes(searchText);

        if (matchesFilter && matchesSearch) {
            item.classList.remove("hidden");
            visibleCount++;
        } else {
            item.classList.add("hidden");
        }
    }

    // Show "No questions match" when nothing is left
    if (emptyMessage) {
        emptyMessage.hidden = visibleCount > 0;
    }
}

// ---------- 5. Expand all / Collapse all ----------
const expandButton = document.querySelector("#expand-all");

if (expandButton) {
    expandButton.addEventListener("click", function () {
        // If the button says "Expand all" we open everything, otherwise we close everything
        const openAll = expandButton.textContent === "Expand all";

        for (let item of faqItems) {
            item.classList.toggle("open", openAll);
            item.querySelector(".faq-question").setAttribute("aria-expanded", openAll);
        }

        if (openAll) {
            expandButton.textContent = "Collapse all";
        } else {
            expandButton.textContent = "Expand all";
        }
    });
}