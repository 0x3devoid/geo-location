// Coding by devoid (improved)

const button = document.getElementById("getLocation");
const output = document.getElementById("output");

button.addEventListener("click", () => {

    if (!navigator.geolocation) {
        output.innerHTML = "Geolocation is not supported by your browser.";
        return;
    }

    output.innerHTML = "Getting your location...";

    navigator.geolocation.getCurrentPosition(
        success,
        error,
        {
            enableHighAccuracy: true, // more accurate GPS
            timeout: 10000,
            maximumAge: 0
        }
    );
});

function success(position) {
    const { latitude, longitude, accuracy } = position.coords;

    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            const address = data.display_name || "Address not found";

            output.innerHTML = `
                <strong>Latitude:</strong> ${latitude}<br>
                <strong>Longitude:</strong> ${longitude}<br>
                <strong>Accuracy:</strong> ±${Math.round(accuracy)} meters<br><br>
                <strong>Address:</strong><br>${address}<br><br>
                <a href="https://www.google.com/maps?q=${latitude},${longitude}" target="_blank">
                    View on Google Maps
                </a>
            `;
        })
        .catch(() => {
            output.innerHTML = "Failed to fetch address details.";
        });
}

function error(err) {
    switch (err.code) {
        case err.PERMISSION_DENIED:
            output.innerHTML = "Location permission denied.";
            break;
        case err.POSITION_UNAVAILABLE:
            output.innerHTML = "Location information unavailable.";
            break;
        case err.TIMEOUT:
            output.innerHTML = "Location request timed out.";
            break;
        default:
            output.innerHTML = "An unknown error occurred.";
    }
}
