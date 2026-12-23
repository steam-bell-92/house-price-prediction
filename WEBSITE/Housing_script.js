const form = document.getElementById("prediction-form");
const result = document.getElementById("result");

if (form && result) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!form.reportValidity()) {
            return;
        }

        const area = Number(form.elements.area.value);
        const rooms = Number(form.elements.rooms.value);
        const stories = Number(form.elements.stories.value);
        const hasParking = Number(form.elements.parking.value);
        const mainroad = Number(form.elements.mainroad.value);

        if (![area, rooms, stories].every(Number.isFinite) || area <= 0 || rooms <= 0 || stories <= 0) {
            result.textContent = "Enter a valid positive number for area, rooms, and floors.";
            result.dataset.state = "error";
            return;
        }

        const logPrice =
            11.4929 +
            0.3587 * Math.log(area) +
            0.1020 * rooms +
            0.0940 * stories +
            0.0685 * hasParking +
            0.1474 * mainroad;
        const price = Math.exp(logPrice);

        if (!Number.isFinite(price)) {
            result.textContent = "Estimate unavailable for these values. Check the property details and try again.";
            result.dataset.state = "error";
            return;
        }

        result.textContent = `Estimated price: ${new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(price)}`;
        result.dataset.state = "success";
    });

    form.addEventListener("reset", () => {
        result.textContent = "Your estimate will appear here.";
        delete result.dataset.state;
    });
}
