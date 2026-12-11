// ==========================================================
// services.js - interactive features of html/services.html
// Owner: Brendan
// 1. Price list   2. Calculate the estimate   3. Update the page
// 4. "Estimate this service" links   5. Service chosen on the Home page
// 6. Service quiz (added by Carmen)
// Prices are made up for this academic demo, not real quotes.
// ==========================================================

// ---------- 1. Price list ----------
// base = fixed monthly fee, rate = price for each unit,
// unit = what the number box counts (changes the label),
// start = the number shown when you switch to that kind of unit.
const prices = {
    bookkeeping: { base: 150, rate: 1.00, unit: "transactions", start: 100, label: "Monthly transactions", hint: "Every sale, purchase or payment counts as one transaction." },
    accounting:  { base: 250, rate: 1.25, unit: "transactions", start: 100, label: "Monthly transactions", hint: "Include transactions in any trust accounts." },
    tax:         { base: 120, rate: 0.50, unit: "transactions", start: 100, label: "Monthly transactions", hint: "Tax planning is billed monthly, spread across the year." },
    payroll:     { base: 60,  rate: 12.00, unit: "employees", start: 5, label: "Employees on payroll", hint: "Count everyone you pay, full or part time." },
    quickbooks:  { base: 0,   rate: 90.00, unit: "sessions", start: 2, label: "Training sessions per month", hint: "Each one-on-one session is about one hour." },
    reporting:   { base: 175, rate: 0.75, unit: "transactions", start: 100, label: "Monthly transactions", hint: "More transactions means more detail to report on." }
};

const MAX_AMOUNT = 2000;

// Elements on the page
const serviceSelect = document.querySelector("#est-service");
const amountInput = document.querySelector("#est-amount");
const amountLabel = document.querySelector("#est-amount-label");
const hintText = document.querySelector("#est-hint");
const priceText = document.querySelector("#est-price");
const breakdownText = document.querySelector("#est-breakdown");
const estimatorForm = document.querySelector("#estimator-form");

// Shows a number as dollars: 1250 -> "$1,250"
function toDollars(number, decimals) {
    return "$" + number.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    });
}

// ---------- 2. Calculate the estimate ----------
function calculate(service, amount) {
    const price = prices[service];
    const total = price.base + amount * price.rate;
    return Math.round(total / 5) * 5;     // round to the nearest $5
}

// ---------- 3. Update the page ----------
function updateEstimate() {
    const service = serviceSelect.value;
    const price = prices[service];

    // Read the number; empty or negative counts as 0, too big is capped
    let amount = Math.floor(Number(amountInput.value));
    if (isNaN(amount) || amount < 0) {
        amount = 0;
    }
    if (amount > MAX_AMOUNT) {
        amount = MAX_AMOUNT;
    }

    // The label and hint change with the service (transactions, employees, sessions)
    amountLabel.textContent = price.label;
    hintText.textContent = price.hint;

    priceText.textContent = toDollars(calculate(service, amount), 0);

    // Explain how the number was calculated
    let breakdown = amount + " " + price.unit + " × " + toDollars(price.rate, 2);
    if (price.base > 0) {
        breakdown = "Base fee " + toDollars(price.base, 0) + " + " + breakdown;
    }
    breakdownText.textContent = breakdown;
}

// When the unit changes (transactions -> employees), put in a sensible number
let currentUnit = "transactions";

function changeService(service) {
    serviceSelect.value = service;
    const price = prices[service];
    if (price.unit !== currentUnit) {
        amountInput.value = price.start;
        currentUnit = price.unit;
    }
    updateEstimate();
    highlightCard(service);
}

// Highlight the card that matches the chosen service
function highlightCard(service) {
    const cards = document.querySelectorAll(".service-detail");
    for (let card of cards) {
        card.classList.toggle("selected", card.id === service);
    }
}

if (estimatorForm) {
    // Recalculate while the user types or changes the service
    amountInput.addEventListener("input", updateEstimate);
    serviceSelect.addEventListener("change", function () {
        changeService(serviceSelect.value);
    });

    // Pressing Enter should not reload the page
    estimatorForm.addEventListener("submit", function (event) {
        event.preventDefault();
    });

    // ---------- 4. "Estimate this service" links ----------
    // Each card link has data-service="..." and jumps down to the estimator
    const estimateLinks = document.querySelectorAll(".estimate-link");
    for (let link of estimateLinks) {
        link.addEventListener("click", function () {
            changeService(link.dataset.service);
        });
    }

    // ---------- 5. Service chosen on the Home page ----------
    // The Home page picker opens services.html?service=tax (for example)
    const chosen = new URLSearchParams(window.location.search).get("service");
    if (chosen && prices[chosen]) {
        changeService(chosen);
    }

    updateEstimate();
}

// ---------- 6. Service quiz ----------
// Every answer button has data-service. Each click adds one point to that service.
// After the last question, the service with the most points is recommended.
const quizSteps = document.querySelectorAll(".quiz-step");
const quizOptions = document.querySelectorAll(".quiz-option");
const quizProgress = document.querySelector("#quiz-progress");
const quizResult = document.querySelector("#quiz-result");
const quizRestart = document.querySelector("#quiz-restart");

// What the result shows for each service. The keys match the estimator's price list.
const quizServices = {
    bookkeeping: { name: "Bookkeeping", text: "Clear, up-to-date books, so you always know where your money goes without chasing receipts yourself." },
    accounting:  { name: "Accounting", text: "Your books are in good shape. I can take care of the full accounting picture so you can focus on your business." },
    tax:         { name: "Tax planning", text: "We plan ahead all year, so you pay what you owe and not a dollar more." },
    payroll:     { name: "Payroll & HR", text: "I run payroll and keep you on the right side of San Diego and California HR laws." },
    quickbooks:  { name: "QuickBooks training", text: "One-on-one sessions so you understand QuickBooks and can manage your own books." },
    reporting:   { name: "Financial reporting & analysis", text: "Reports that show how your business is really doing, so you can make better decisions." }
};

let quizPoints = {};
let currentStep = 1;

for (let option of quizOptions) {
    option.addEventListener("click", function () {
        // Add one point to the service of the answer
        const service = option.dataset.service;
        quizPoints[service] = (quizPoints[service] || 0) + 1;

        if (currentStep < quizSteps.length) {
            currentStep++;
            showQuizStep(currentStep);
        } else {
            showQuizResult();
        }
    });
}

function showQuizStep(step) {
    for (let quizStep of quizSteps) {
        quizStep.classList.toggle("active", Number(quizStep.dataset.step) === step);
    }
    quizProgress.textContent = "Question " + step + " of " + quizSteps.length;
}

function showQuizResult() {
    // Find the service with the most points
    let best = "bookkeeping";
    for (let service in quizPoints) {
        if (quizPoints[service] > (quizPoints[best] || 0)) {
            best = service;
        }
    }

    // Hide the questions and show the recommendation
    for (let quizStep of quizSteps) {
        quizStep.classList.remove("active");
    }
    quizProgress.hidden = true;
    document.querySelector("#quiz-result-title").textContent = quizServices[best].name;
    document.querySelector("#quiz-result-text").textContent = quizServices[best].text;
    // The button jumps to the estimator with this service already chosen
    // (changeService is the function from block 3 above)
    document.querySelector("#quiz-result-link").onclick = function () {
        changeService(best);
    };
    quizResult.hidden = false;
}

if (quizRestart) {
    quizRestart.addEventListener("click", function () {
        quizPoints = {};
        currentStep = 1;
        quizResult.hidden = true;
        quizProgress.hidden = false;
        showQuizStep(1);
    });
}