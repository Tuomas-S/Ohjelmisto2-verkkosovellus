
// MENU
// Connect JavaScript to the menu elements in the HTML.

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

// INVENTORY AND ITEMS
// References used to display the inventory and item card.

const inventoryButton = document.getElementById("inventory-button");
const inventoryBox = document.getElementById("inventory-box");
const inventoryList = document.getElementById("inventory-list");
const inventoryCount = document.getElementById("inventory-count");
const itemModal = document.getElementById("item-modal");
const itemImage = document.getElementById("item-image");
const itemNameText = document.getElementById("item-name");
const itemDescription = document.getElementById("item-description");
const closeModalButton = document.getElementById("close-modal-button");
const useItemButton = document.getElementById("use-item-button");

// GAME
// References to the main game controls and display areas.

const searchButton = document.getElementById("search-button");
const mapButton = document.getElementById("map-button");
const endGameButton = document.getElementById("end-game-button");

const narrativeText = document.getElementById("narrative-text");
const narrative = narrativeText.closest(".narrative");
const missionText = document.getElementById("mission-text");
const progress = document.getElementById("progress");
const progressFill = document.getElementById("progress-fill");
const progressNumbers = progress.querySelectorAll(".progress-number");

// STATE AND DISPLAY DATA

let currentInventory = [];
let selectedItemName = null;

const itemDescriptions = {};

const locationDescriptions = {
    koti: "Olet kotona. Tutki aluetta löytääksesi tarvittavat varusteet ennen lähtöä.",
    kellari: "Kellarin ilma on pölyinen ja kostea. Tavaroiden seasta saattaa löytyä jotain hyödyllistä.",
    keskusta: "Keskusta kuhisee elämää. Täältä löytyvät kaupat ja reitit kaupungin muihin osiin.",
    kuja: "Kapea kuja on hiljainen ja roskainen. Sen päässä oleva lukittu portti herättää kysymyksiä.",
    "metsä": "Metsän puut peittävät taivaan ja polku haarautuu useaan suuntaan. Joku on saattanut jättää tänne tarvikkeita.",
    kauppa: "Kaupan hyllyillä on rakennustarvikkeita, mutta niiden ostamiseen tarvitaan rahaa.",
    raunio: "Metsän laidalla kohoavat vanhan raunion seinät. Romusta voisi löytyä rakennukseen sopivia materiaaleja.",
    varasto: "Varaston ilma on pölyinen ja hyllyt täynnä tavaraa. Kannattaa katsoa, löytyisikö täältä jotain tarpeellista.",
    pelto: "Ryteikköinen pelto voisi sopia koulun rakennuspaikaksi, kunhan se saadaan ensin raivattua.",
    vaja: "Metsän reunassa seisova vaja on ränsistynyt. Sen sisällä näkyy työvälineitä, mutta ovi voi olla lukossa."
};

const itemImageUrls = {
    "Kärryt": "/Pictures/KÄRRYT.jpeg",
    "Kirjat": "/Pictures/KIRJAT.jpeg",
    "Työkalut": "/Pictures/TYÖKALUT.jpeg",
    "Rakennuslupa": "/Pictures/RAKENNUSLUPA.jpeg",
    "Sorkkarauta": "/Pictures/SORKKARAUTA.jpeg",
    "Avain": "/Pictures/AVAIN.jpeg",
    "Harava": "/Pictures/HARAVA.jpeg",
    "Rahaa": "/Pictures/RAHAA.jpeg",
    "Materiaalit": "/Pictures/MATERIAALIT.jpeg",
    "Romua": "/Pictures/ROMUA.jpeg",
    "Yöpuku": "/Pictures/YÖPUKU.jpeg"
};

// API AND GAME STATE

async function requestGameData(path) {
    const response = await fetch(path);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.messages?.join(" ") || `Request failed: ${response.status}`);
    }

    return data;
}

// Display the current objective in the mission bar.
function getCurrentMission(status) {
    missionText.textContent = status;
}

// Rebuild the inventory list.
function updateInventory(inventory) {
    currentInventory = inventory;
    inventoryCount.textContent = String(inventory.length);

    inventoryList.replaceChildren();

    if (inventory.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "menu-item";
        emptyMessage.textContent = "Inventaario on tyhjä";
        inventoryList.appendChild(emptyMessage);
        return;
    }

    inventory.forEach((name) => {
        const itemButton = document.createElement("button");
        itemButton.type = "button";
        itemButton.textContent = name;

        itemButton.addEventListener("click", () => openItem(name));

        inventoryList.appendChild(itemButton);
    });
}

// Update the page using the latest game data received from Flask.
function updateGameState(data) {
    // Update the location.
    if (typeof data.location === "string") {
        document.getElementById("current-location").textContent = data.location;
        changeLocationBackground(data.location);

        const description = locationDescriptions[data.location.trim().toLowerCase()];

        if (description) {
            narrativeText.textContent = description;
        }
    }

    // Update the mission text if a status was included.
    if (typeof data.status === "string") {
        getCurrentMission(data.status);
    }

    // Update the inventory.
    if (Array.isArray(data.inventory)) {
        updateInventory(data.inventory);
    }

    // Update item descriptions.
    if (
        data.itemDescriptions &&
        typeof data.itemDescriptions === "object" &&
        !Array.isArray(data.itemDescriptions)
    ) {
        Object.assign(itemDescriptions, data.itemDescriptions);
    }

    // END GAME BUTTON
    // Show the button only when the game has been completed.
    endGameButton.classList.toggle(
        "hidden",
        String(data.status).toLowerCase() !== "peli läpäisty"
    );
}

// Load the saved game state from the /status route.
async function loadGameState() {
    try {
        updateGameState(await requestGameData("/status"));
    } catch (error) {
        console.error("Game status error:", error);
        narrativeText.textContent = error.message;
    }
}

// ITEM CARD

function getItemDescription(itemName) {
    itemNameText.textContent = itemName;

    itemDescription.textContent =
        itemDescriptions[itemName] || "Kuvausta ei ole saatavilla.";
}

function updateUseButton() {
    const itemIsOwned = currentInventory.includes(selectedItemName);

    useItemButton.disabled = !itemIsOwned;
    useItemButton.textContent = itemIsOwned ? "Käytä esinettä" : "Ei inventaariossa";
}

function openItem(itemName) {
    selectedItemName = itemName;
    inventoryBox.classList.add("hidden");

    getItemDescription(itemName);

    const imageUrl = itemImageUrls[itemName];

    itemImage.alt = itemName;
    itemImage.hidden = !imageUrl;

    if (imageUrl) {
        itemImage.src = imageUrl;
    } else {
        itemImage.removeAttribute("src");
    }

    updateUseButton();

    narrative.classList.add("hidden");
    itemModal.classList.remove("hidden");
}

// LOCATION DISPLAY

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

function changeLocationBackground(location) {
    const game = document.getElementById("game");

    const currentLocation = location.trim().toLowerCase();

    game.classList.remove(...Object.values(backgrounds));

    const backgroundClass = backgrounds[currentLocation];

    if (backgroundClass) {
        game.classList.add(backgroundClass);
    } else {
        console.error("Unknown location:", location);
    }
}

// MENU AND NAVIGATION HANDLERS

menuButton.addEventListener("click", () => {
    menuList.classList.toggle("hidden");
    inventoryBox.classList.add("hidden");
});

inventoryButton.addEventListener("click", () => {
    inventoryBox.classList.toggle("hidden");
    menuList.classList.add("hidden");
});

// Close dropdowns when clicking outside them.
document.addEventListener("click", (event) => {
    if (!event.target.closest(".menu")) {
        menuList.classList.add("hidden");
    }

    if (!event.target.closest(".inventory")) {
        inventoryBox.classList.add("hidden");
    }
});

continueButton.addEventListener("click", () => {
    menuList.classList.add("hidden");
});

instructionsButton.addEventListener("click", () => {
    menuList.classList.add("hidden");
    inventoryBox.classList.add("hidden");
    instructionsOverlay.classList.remove("hidden");
});

closeInstructionsButton.addEventListener("click", () => {
    instructionsOverlay.classList.add("hidden");
});

exitButton.addEventListener("click", () => {
    menuList.classList.add("hidden");
    exitConfirmation.classList.remove("hidden");
});

confirmExitButton.addEventListener("click", () => {
    window.location.href = "../Login_menu/Login.html";
});

cancelExitButton.addEventListener("click", () => {
    exitConfirmation.classList.add("hidden");
});

mapButton.addEventListener("click", () => {
    exitConfirmation.classList.add("hidden");
    window.location.href = "/Map";
});

// END GAME MENU BUTTON
// Open the End Game Menu when the player clicks the button.

endGameButton.addEventListener("click", () => {
    window.location.href = "/end_game";
});

// ITEM CARD AND USE HANDLERS

closeModalButton.addEventListener("click", () => {
    itemModal.classList.add("hidden");
    narrative.classList.remove("hidden");
});

useItemButton.addEventListener("click", async () => {
    if (!selectedItemName || !currentInventory.includes(selectedItemName)) return;

    const itemName = selectedItemName;
    useItemButton.disabled = true;

    try {
        const data = await requestGameData(
            `/use/${encodeURIComponent(itemName)}`
        );

        const messages = Array.isArray(data.messages) ? data.messages : [];

        updateGameState(data);
        narrativeText.textContent = messages.join(" ");
    } catch (error) {
        console.error("Item use error:", error);
        narrativeText.textContent = error.message;
    } finally {
        itemModal.classList.add("hidden");
        narrative.classList.remove("hidden");
        updateUseButton();
    }
});

// SEARCH BAR

function startSearchProgress(totalSearchTime) {
    const searchStartedAt = Date.now();

    const searchInterval = setInterval(() => {
        const elapsedTime = Date.now() - searchStartedAt;

        const percentage = Math.min(
            Math.floor((elapsedTime / totalSearchTime) * 100),
            99
        );

        progressFill.style.width = percentage + "%";
        progressNumbers[0].textContent = percentage + "%";
    }, 50);

    return { searchStartedAt, searchInterval };
}

async function waitForSearchDuration(searchStartedAt, totalSearchTime) {
    const remainingTime =
        totalSearchTime - (Date.now() - searchStartedAt);

    if (remainingTime > 0) {
        await new Promise((resolve) => setTimeout(resolve, remainingTime));
    }
}

async function finishSearchProgress(searchInterval) {
    clearInterval(searchInterval);

    progressFill.style.width = "100%";
    progressNumbers[0].textContent = "100%";

    await new Promise((resolve) => setTimeout(resolve, 200));

    progress.classList.add("hidden");
}

// Request a search from Flask and display the result.
searchButton.addEventListener("click", async () => {
    if (!progress.classList.contains("hidden")) return;

    progress.classList.remove("hidden");
    searchButton.disabled = true;

    progressFill.style.width = "0%";
    progressNumbers[0].textContent = "0%";

    const minimumSearchTime = 2550;
    const randomExtraTime = Math.floor(Math.random() * 2450);
    const totalSearchTime = minimumSearchTime + randomExtraTime;

    const { searchStartedAt, searchInterval } =
        startSearchProgress(totalSearchTime);

    try {
        const data = await requestGameData("/search");

        await waitForSearchDuration(searchStartedAt, totalSearchTime);

        const messages = Array.isArray(data.messages) ? data.messages : [];

        updateGameState(data);
        narrativeText.textContent = messages.join(" ");
    } catch (error) {
        console.error("Search error:", error);
        narrativeText.textContent = error.message;
    } finally {
        await finishSearchProgress(searchInterval);
        searchButton.disabled = false;
    }
});

// PAGE LIFECYCLE: GAME STATE REFRESH

window.addEventListener("pageshow", (event) => {
    exitConfirmation.classList.add("hidden");

    if (event.persisted) {
        loadGameState();
    }
});

// Load the saved game state when the game menu first opens.
loadGameState();
