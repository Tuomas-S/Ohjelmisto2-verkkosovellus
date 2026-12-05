// MENU ELEMENTS

const menuButton = document.getElementById("menu-button");
const menuList = document.getElementById("menu-list");

const continueButton = document.getElementById("continue-button");

const instructionsButton = document.getElementById("instructions-button");
const instructionsOverlay = document.getElementById("instructions-overlay");
const closeInstructionsButton = document.getElementById("close-instructions");

const exitButton = document.getElementById("exit-button");
const exitConfirmation = document.getElementById("exit-confirmation");
const confirmExitButton = document.getElementById("confirm-exit-button");
const cancelExitButton = document.getElementById("cancel-exit-button");

// INVENTORY ELEMENTS

const inventoryButton = document.getElementById("inventory-button");
const inventoryBox = document.getElementById("inventory-box");

// GAME ELEMENTS

const searchButton = document.getElementById("search-button");
const mapButton = document.getElementById("map-button");

const narrativeText = document.getElementById("narrative-text");
const progress = document.getElementById("progress");
const progressFill = document.getElementById("progress-fill");
const progressNumbers = progress.querySelectorAll(".progress-number");

// DROPDOWN MENU

menuButton.addEventListener("click", () => {
  menuList.classList.toggle("hidden");
  inventoryBox.classList.add("hidden");
});

// INVENTORY DROPDOWN

inventoryButton.addEventListener("click", () => {
  inventoryBox.classList.toggle("hidden");
  menuList.classList.add("hidden");
});

// CLOSE DROPDOWNS WHEN CLICKING OUTSIDE

document.addEventListener("click", (event) => {
  if (!event.target.closest(".menu")) {
    menuList.classList.add("hidden");
  }

  if (!event.target.closest(".inventory")) {
    inventoryBox.classList.add("hidden");
  }
});

// CONTINUE BUTTON

continueButton.addEventListener("click", () => {
  menuList.classList.add("hidden");
});

// INSTRUCTIONS BUTTON

instructionsButton.addEventListener("click", () => {
  menuList.classList.add("hidden");
  inventoryBox.classList.add("hidden");

  instructionsOverlay.classList.remove("hidden");
});

// CLOSE INSTRUCTIONS

closeInstructionsButton.addEventListener("click", () => {
  instructionsOverlay.classList.add("hidden");
});

// EXIT BUTTON

exitButton.addEventListener("click", () => {
  menuList.classList.add("hidden");
  exitConfirmation.classList.remove("hidden");
});

// CONFIRM EXIT

confirmExitButton.addEventListener("click", () => {
  window.location.href = "/login_menu/login_menu.html";

});

// CANCEL EXIT

cancelExitButton.addEventListener("click", () => {
  exitConfirmation.classList.add("hidden");
});

// MAP BUTTON

mapButton.addEventListener("click", () => {
  window.location.href = "/Map/map.html";
});

// CURRENT LOCATION

async function getCurrentLocation() {
    try {
        const response = await fetch("");

        if (!response.ok) {
            throw new Error("Failed to get current location");
        }

        const responsejson = await response.json();

        // Update the location text
        document.getElementById("current-location").textContent =
            responsejson.location;

        // Change the background
        changeLocationBackground(responsejson.location);

    } catch (error) {
        console.error("Current location error:", error);
    }
}

getCurrentLocation();

// TESTI background picture
document.getElementById("current-location").textContent = "Koti";
changeLocationBackground("koti");

// SEARCH BUTTON

searchButton.addEventListener("click", () => {
  if (!progress.classList.contains("hidden")) return;

  progress.classList.remove("hidden");
  searchButton.disabled = true;

  narrativeText.textContent = "Tutkit aluetta. Etsitkö jotain kiinnostavaa?";

  let percentage = 0;
  progressFill.style.width = "0%";
  progressNumbers[0].textContent = "0%";

  const searchInterval = setInterval (() => {
    percentage += 2;

    progressFill.style.width = percentage + "%";
    progressNumbers[0].textContent = percentage + "%";

    if (percentage >= 100) {
      clearInterval(searchInterval);

      setTimeout(() => {
        progress.classList.add("hidden");
        searchButton.disabled = false;

        narrativeText.textContent = "Olet tutkinut alueen. Et löytänyt tällä kertaa mitään uutta.";
      }, 500);
    }
  }, 50);
});

// CHANGE BACKGROUND BASED ON CURRENT LOCATION

function changeLocationBackground(location) {
    const game = document.getElementById("game");

    // All possible location backgrounds
    const backgrounds = {
        "koti": "bg-koti",
        "metsä": "bg-metsa",
        "kellari": "bg-kellari",
        "keskusta": "bg-keskusta",
        "varasto": "bg-varasto",
        "vaja": "bg-vaja",
        "kauppa": "bg-kauppa",
        "raunio": "bg-raunio",
        "pelto": "bg-pelto",
        "kuja": "bg-kuja"
    };

    // Convert location to lowercase
    const currentLocation = location.trim().toLowerCase();

    // Remove all previous background classes
    game.classList.remove(
        "bg-koti",
        "bg-metsa",
        "bg-kellari",
        "bg-keskusta",
        "bg-varasto",
        "bg-vaja",
        "bg-kauppa",
        "bg-raunio",
        "bg-pelto",
        "bg-kuja"
    );

    // Find and apply the new background
    const backgroundClass = backgrounds[currentLocation];

    if (backgroundClass) {
        game.classList.add(backgroundClass);
    } else {
        console.error("Unknown location:", location);
    }
}