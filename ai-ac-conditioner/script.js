// ===============================
// GLOBAL STATE
// ===============================

let targetTemperature = 24;
let acOn = true;
let currentMode = "Cool";
let fanSpeed = "Medium";


// ===============================
// DOM ELEMENTS
// ===============================

const promptInput = document.getElementById("promptInput");
const sendPrompt = document.getElementById("sendPrompt");

const responseText = document.getElementById("responseText");

const currentTemp = document.getElementById("currentTemp");
const targetTemp = document.getElementById("targetTemp");

const decreaseTemp = document.getElementById("decreaseTemp");
const increaseTemp = document.getElementById("increaseTemp");

const tempProgress = document.getElementById("tempProgress");

const modeText = document.getElementById("modeText");
const fanText = document.getElementById("fanText");

const powerButton = document.getElementById("powerButton");
const acStatus = document.getElementById("acStatus");

const toast = document.getElementById("toast");


// ===============================
// TEMPERATURE
// ===============================

function updateTemperature() {

    targetTemp.textContent = `${targetTemperature}°C`;

    currentTemp.textContent = `${targetTemperature}°`;

    /*
        Map temperature range
        16°C - 30°C
        to progress percentage.
    */

    const percentage =
        ((targetTemperature - 16) / (30 - 16)) * 100;

    tempProgress.style.width = `${percentage}%`;
}


// Increase temperature

increaseTemp.addEventListener("click", () => {

    if (!acOn) return;

    if (targetTemperature < 30) {

        targetTemperature++;

        updateTemperature();

        showToast(
            `Temperature set to ${targetTemperature}°C`
        );
    }

});


// Decrease temperature

decreaseTemp.addEventListener("click", () => {

    if (!acOn) return;

    if (targetTemperature > 16) {

        targetTemperature--;

        updateTemperature();

        showToast(
            `Temperature set to ${targetTemperature}°C`
        );
    }

});


// ===============================
// POWER
// ===============================

powerButton.addEventListener("click", () => {

    acOn = !acOn;

    if (acOn) {

        powerButton.classList.remove("off");

        acStatus.textContent = "Cooling";

        showToast("Air conditioner turned ON");

    } else {

        powerButton.classList.add("off");

        acStatus.textContent = "Powered Off";

        showToast("Air conditioner turned OFF");
    }

});


// ===============================
// MODE
// ===============================

const modeButtons =
    document.querySelectorAll(".mode");

modeButtons.forEach(button => {

    button.addEventListener("click", () => {

        modeButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentMode =
            button.dataset.mode;

        modeText.textContent =
            currentMode;

        if (currentMode === "Cool") {

            acStatus.textContent = "Cooling";

        } else if (currentMode === "Dry") {

            acStatus.textContent = "Dry Mode";

        } else {

            acStatus.textContent = "Fan Mode";

        }

        showToast(
            `${currentMode} mode selected`
        );

    });

});


// ===============================
// FAN SPEED
// ===============================

const fanButtons =
    document.querySelectorAll(".fan");

fanButtons.forEach(button => {

    button.addEventListener("click", () => {

        fanButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        fanSpeed =
            button.dataset.speed;

        fanText.textContent =
            fanSpeed;

        showToast(
            `Fan speed: ${fanSpeed}`
        );

    });

});


// ===============================
// PROMPT SUGGESTIONS
// ===============================

const suggestions =
    document.querySelectorAll(".suggestion");

suggestions.forEach(button => {

    button.addEventListener("click", () => {

        promptInput.value =
            button.dataset.prompt;

        promptInput.focus();

    });

});


// ===============================
// AI PROMPT PROCESSING
// ===============================

sendPrompt.addEventListener("click", processPrompt);


promptInput.addEventListener("keydown", event => {

    /*
        Ctrl + Enter sends the prompt.
    */

    if (
        event.key === "Enter" &&
        event.ctrlKey
    ) {

        processPrompt();

    }

});


function processPrompt() {

    const prompt =
        promptInput.value.trim();

    if (!prompt) {

        responseText.textContent =
            "Please tell me how you'd like your room to feel.";

        return;
    }


    const lowerPrompt =
        prompt.toLowerCase();


    // ==================================
    // SIMPLE NATURAL LANGUAGE PROCESSING
    // ==================================

    if (
        lowerPrompt.includes("study") ||
        lowerPrompt.includes("studying")
    ) {

        targetTemperature = 23;

        currentMode = "Cool";

        fanSpeed = "Low";

        updateUIFromAI();

        responseText.textContent =
            "I've configured Study Mode: 23°C, Cool mode and low fan speed for a comfortable environment.";

    }

    else if (
        lowerPrompt.includes("quick") ||
        lowerPrompt.includes("quickly")
    ) {

        targetTemperature = 20;

        currentMode = "Cool";

        fanSpeed = "High";

        updateUIFromAI();

        responseText.textContent =
            "Quick Cooling enabled: 20°C with high fan speed.";

    }

    else if (
        lowerPrompt.includes("energy") ||
        lowerPrompt.includes("save")
    ) {

        targetTemperature = 26;

        currentMode = "Cool";

        fanSpeed = "Auto";

        updateUIFromAI();

        responseText.textContent =
            "Energy Saver enabled: 26°C with automatic fan speed to reduce power consumption.";

    }

    else if (
        lowerPrompt.includes("sleep")
    ) {

        targetTemperature = 26;

        currentMode = "Cool";

        fanSpeed = "Low";

        updateUIFromAI();

        responseText.textContent =
            "Sleep Mode configured: 26°C with low fan speed for comfortable sleeping.";

    }

    else if (
        lowerPrompt.includes("turn off") ||
        lowerPrompt.includes("switch off")
    ) {

        if (acOn) {

            powerButton.click();

        }

        responseText.textContent =
            "The air conditioner has been turned off.";

    }

    else if (
        lowerPrompt.includes("turn on") ||
        lowerPrompt.includes("switch on")
    ) {

        if (!acOn) {

            powerButton.click();

        }

        responseText.textContent =
            "The air conditioner has been turned on.";

    }

    else {

        responseText.textContent =
            "I understand your request. For this demo, try commands such as 'cool the room quickly', 'study mode', 'save energy', or 'sleep mode'.";

    }


    showToast("AI settings updated");

}


// ===============================
// UPDATE UI FROM AI
// ===============================

function updateUIFromAI() {

    updateTemperature();

    modeText.textContent =
        currentMode;

    fanText.textContent =
        fanSpeed;


    // Update mode buttons

    modeButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.mode === currentMode
        );

    });


    // Update fan buttons

    fanButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.speed === fanSpeed
        );

    });

}


// ===============================
// TOAST
// ===============================

function showToast(message) {

    const toastText =
        toast.querySelector("p");

    toastText.textContent =
        message;

    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


// ===============================
// INITIALIZATION
// ===============================

updateTemperature();