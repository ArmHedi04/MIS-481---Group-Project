const appointmentForm = document.querySelector("#appointment-form");

if (appointmentForm) {
    const preferredDate = appointmentForm.querySelector("#preferred-date");
    const preferredTime = appointmentForm.querySelector("#preferred-time");
    const timeHint = appointmentForm.querySelector("#appointment-time-hint");
    const statusMessage = appointmentForm.querySelector("#appointment-status");

    // Keep these hours in sync with businessHours in js/main.js and the Contact page.
    const businessHours = [
        null,
        [630, 960],
        [630, 960],
        [630, 960],
        [630, 960],
        [630, 840],
        null
    ];

    function getSanDiegoNow() {
        const parts = new Intl.DateTimeFormat("en-US", {
            timeZone: "America/Los_Angeles",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: "h23"
        }).formatToParts(new Date());
        const values = {};
        for (const part of parts) {
            values[part.type] = part.value;
        }

        return {
            date: `${values.year}-${values.month}-${values.day}`,
            minutes: Number(values.hour) * 60 + Number(values.minute)
        };
    }

    function getBusinessDay(dateValue) {
        const [year, month, day] = dateValue.split("-").map(Number);
        const date = new Date(Date.UTC(year, month - 1, day));
        if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
            return null;
        }
        return date.getUTCDay();
    }

    function getAvailableTimes(dateValue) {
        const day = getBusinessDay(dateValue);
        const hours = day === null ? null : businessHours[day];
        if (hours === null) {
            return [];
        }

        const now = getSanDiegoNow();
        const firstSlot = dateValue === now.date
            ? Math.max(hours[0], Math.floor(now.minutes / 30) * 30 + 30)
            : hours[0];
        const times = [];

        for (let time = firstSlot; time + 30 <= hours[1]; time += 30) {
            times.push(time);
        }
        return times;
    }

    function formatTime(minutes) {
        const hour24 = Math.floor(minutes / 60);
        const minute = String(minutes % 60).padStart(2, "0");
        const suffix = hour24 < 12 ? "AM" : "PM";
        const hour12 = hour24 % 12 || 12;
        return `${hour12}:${minute} ${suffix}`;
    }

    function updateAvailableTimes(preserveSelection = false) {
        preferredDate.setCustomValidity("");
        preferredTime.setCustomValidity("");

        const dateValue = preferredDate.value;
        const day = dateValue ? getBusinessDay(dateValue) : null;
        const hours = day === null ? null : businessHours[day];
        const previousTime = preserveSelection ? preferredTime.value : "";
        preferredTime.replaceChildren(new Option(
            dateValue && hours !== null ? "Select an available time" : "Select a date first",
            ""
        ));

        if (!dateValue) {
            preferredTime.disabled = true;
            timeHint.textContent = "Choose a date to view available times.";
            return;
        }

        if (dateValue < getSanDiegoNow().date) {
            preferredDate.setCustomValidity("Please choose today or a future date.");
            preferredTime.disabled = true;
            timeHint.textContent = "Past dates are unavailable. Please choose today or a future date.";
            return;
        }

        if (hours === null) {
            preferredTime.disabled = true;
            timeHint.textContent = "Choose a weekday to view available times.";
            return;
        }

        preferredTime.disabled = false;
        const availableTimes = getAvailableTimes(dateValue);
        for (const time of availableTimes) {
            const option = new Option(formatTime(time), String(time));
            option.selected = String(time) === previousTime;
            preferredTime.add(option);
        }

        timeHint.textContent = availableTimes.length
            ? "Available times are within San Diego business hours."
            : "No appointment times remain on this date. Please choose another business day.";
    }

    function clearStatus() {
        statusMessage.textContent = "";
        statusMessage.hidden = true;
    }

    appointmentForm.addEventListener("input", clearStatus);
    appointmentForm.addEventListener("change", clearStatus);
    preferredDate.addEventListener("change", () => updateAvailableTimes());
    preferredDate.addEventListener("blur", () => {
        if (preferredDate.value && preferredDate.value < getSanDiegoNow().date) {
            preferredDate.value = "";
            updateAvailableTimes();
            timeHint.textContent = "Past dates are unavailable. Please choose today or a future date.";
        }
    });

    appointmentForm.addEventListener("submit", (event) => {
        event.preventDefault();

        updateAvailableTimes(true);
        const now = getSanDiegoNow();
        preferredDate.min = now.date;
        const selectedDate = preferredDate.value;
        const selectedDay = selectedDate ? getBusinessDay(selectedDate) : null;
        const isBusinessDay = selectedDay !== null && businessHours[selectedDay] !== null;
        preferredDate.setCustomValidity(
            !selectedDate || isBusinessDay && selectedDate >= now.date
                ? ""
                : isBusinessDay
                    ? "Please choose today or a future date."
                    : "Please choose a weekday when the business is open."
        );

        const selectedTime = preferredTime.value;
        const isAvailableTime = selectedTime !== ""
            && getAvailableTimes(selectedDate).includes(Number(selectedTime));
        preferredTime.setCustomValidity(
            isAvailableTime ? "" : "Please select an available appointment time during business hours."
        );

        if (!appointmentForm.reportValidity()) {
            return;
        }

        statusMessage.textContent = "Thanks! Your demo appointment request is complete. It was not sent or stored.";
        statusMessage.hidden = false;
        appointmentForm.reset();
        updateAvailableTimes();
    });

    // Avoid changing min during date entry; some browsers reset segmented date fields.
    preferredDate.min = getSanDiegoNow().date;
    updateAvailableTimes();
}
