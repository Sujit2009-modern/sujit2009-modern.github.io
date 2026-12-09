
console.log("Hello, Sujit!");
console.log("JavaScript connected successfully!");

// ----------------------------------
// 1. WELCOME MESSAGE
// ----------------------------------

const welcomeButton = document.getElementById("welcomeButton");
const welcomeMessage = document.getElementById("welcomeMessage");
const clickCountDisplay = document.getElementById("clickCount");

let clickCount = 0;

if (welcomeButton && welcomeMessage && clickCountDisplay) {
    welcomeButton.addEventListener("click", function () {
        clickCount++;

        clickCountDisplay.textContent = clickCount;

        welcomeMessage.textContent =
            welcomeMessage.textContent === "Welcome to my portfolio!"
                ? "Thanks for visiting my portfolio!"
                : "Welcome to my portfolio!";

        console.log("Button clicked:", clickCount);
    });
}

// ----------------------------------
// 2. DARK MODE / LIGHT MODE
// ----------------------------------

const themeButton = document.getElementById("themeButton");

function updateThemeButton() {
    if (!themeButton) return;

    themeButton.textContent =
        document.body.classList.contains("light-mode")
            ? "Switch to Dark Mode"
            : "Switch to Light Mode";
}

let savedTheme = null;

try {
    savedTheme = localStorage.getItem("selectedTheme");
} catch (error) {
    console.warn("Theme preference could not be loaded.");
}

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

updateThemeButton();

if (themeButton) {
    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("light-mode");

        try {
            localStorage.setItem(
                "selectedTheme",
                document.body.classList.contains("light-mode")
                    ? "light"
                    : "dark"
            );
        } catch (error) {
            console.warn("Theme preference could not be saved.");
        }

        updateThemeButton();
    });
}

// ----------------------------------
// 3. DIGITAL CLOCK AND DATE
// ----------------------------------

const digitalClock = document.getElementById("digitalClock");
const currentDate = document.getElementById("currentDate");

function updateClock() {
    const now = new Date();

    if (digitalClock) {
        digitalClock.textContent =
            now.toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: true
            });
    }

    if (currentDate) {
        currentDate.textContent =
            now.toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            });
    }
}

updateClock();
setInterval(updateClock, 1000);

// ----------------------------------
// 4. TIME-BASED GREETING
// ----------------------------------

const timeGreeting = document.getElementById("timeGreeting");

function updateGreeting() {
    if (!timeGreeting) return;

    const currentHour = new Date().getHours();

    if (currentHour < 12) {
        timeGreeting.textContent = "Good Morning!";
    } else if (currentHour < 17) {
        timeGreeting.textContent = "Good Afternoon!";
    } else {
        timeGreeting.textContent = "Good Evening!";
    }
}

updateGreeting();
setInterval(updateGreeting, 60000);

// ----------------------------------
// 5. VISITOR NAME GREETING
// ----------------------------------

const nameButton = document.getElementById("nameButton");
const visitorName = document.getElementById("visitorName");
const personalGreeting = document.getElementById("personalGreeting");
const clearButton = document.getElementById("clearButton");

if (nameButton && visitorName && personalGreeting) {

    nameButton.disabled = true;

    visitorName.addEventListener("input", function () {
        nameButton.disabled = visitorName.value.trim() === "";
    });

    function greetVisitor() {
        const name = visitorName.value.trim();

        if (name === "") {
            personalGreeting.textContent =
                "Please enter your name first!";
            personalGreeting.style.color = "#F59E0B";
            return;
        }

        personalGreeting.textContent =
            "Welcome to my portfolio, " + name + "!";

        personalGreeting.style.color = "#22C55E";
    }

    nameButton.addEventListener("click", greetVisitor);

    visitorName.addEventListener("keydown", function (event) {
        if (event.key === "Enter" && !nameButton.disabled) {
            greetVisitor();
        }
    });

    if (clearButton) {
        clearButton.addEventListener("click", function () {
            visitorName.value = "";
            personalGreeting.textContent = "";
            nameButton.disabled = true;
            visitorName.focus();
        });
    }
}

console.log("All portfolio scripts initialized successfully!");
