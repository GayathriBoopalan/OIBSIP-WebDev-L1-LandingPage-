const temperature = document.getElementById("temperature");
const unit = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");

const error = document.getElementById("error");

const celsiusResult = document.getElementById("celsius");
const fahrenheitResult = document.getElementById("fahrenheit");
const kelvinResult = document.getElementById("kelvin");

convertBtn.addEventListener("click", function () {

    const value = temperature.value;
    const selectedUnit = unit.value;

    error.textContent = "";

    if (value.trim() === "" || !Number.isFinite(Number(value))) {
        error.textContent = "Please enter a valid temperature.";
        return;
    }

    const inputValue = Number(value);

    let celsius;

    // Convert input into Celsius

    if (selectedUnit === "Celsius") {
        celsius = inputValue;
    }
    else if (selectedUnit === "Fahrenheit") {
        celsius = (inputValue - 32) * 5 / 9;
    }
    else if (selectedUnit === "Kelvin") {
        celsius = inputValue - 273.15;
    }

    // Absolute zero validation

    if (celsius < -273.15) {
        error.textContent =
            "Temperature cannot be below absolute zero.";

        celsiusResult.textContent = "Celsius: --";
        fahrenheitResult.textContent = "Fahrenheit: --";
        kelvinResult.textContent = "Kelvin: --";

        return;
    }

    // Calculate all temperatures

    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    // Display results

    celsiusResult.textContent =
        "Celsius: " + celsius.toFixed(2) + " °C";

    fahrenheitResult.textContent =
        "Fahrenheit: " + fahrenheit.toFixed(2) + " °F";

    kelvinResult.textContent =
        "Kelvin: " + kelvin.toFixed(2) + " K";

});
