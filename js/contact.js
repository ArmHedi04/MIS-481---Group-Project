const appointmentForm = document.querySelector("#appointment-form");

if (appointmentForm) {
    const preferredDate = appointmentForm.querySelector("#preferred-date");
    const statusMessage = appointmentForm.querySelector("#appointment-status");

    function formatLocalDate(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    }

    preferredDate.min = formatLocalDate(new Date());

    function clearStatus() {
        statusMessage.textContent = "";
        statusMessage.hidden = true;
    }

    appointmentForm.addEventListener("input", clearStatus);
    appointmentForm.addEventListener("change", clearStatus);

    appointmentForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!appointmentForm.reportValidity()) {
            return;
        }

        statusMessage.textContent = "Thanks! Your demo appointment request is complete. It was not sent or stored.";
        statusMessage.hidden = false;
        appointmentForm.reset();
        preferredDate.min = formatLocalDate(new Date());
    });
}
