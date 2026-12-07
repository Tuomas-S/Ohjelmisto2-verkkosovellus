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

const narrativeText = document.getElementById("narrative-text");
const narrative = narrativeText.closest(".narrative");
const missionText = document.getElementById("mission-text");
const progress = document.getElementById("progress");
const progressFill = document.getElementById("progress-fill");
const progressNumbers = progress.querySelectorAll(".progress-number");

// STATE AND DISPLAY DATA
// Variables and text used to display the current game state.

// Stores the latest inventory received from the server.
let currentInventory = [];
// Stores the selected item; null means no item is selected.
let selectedItemName = null;
// Filled with item descriptions received from the server.
const itemDescriptions = {};
// Text shown in the main game area for each location.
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
// Add an image URL when an item's picture is ready; empty values hide the image.
const itemImageUrls = {
    "Kärryt": "",
    "Kirjat": "",
    "Työkalut": "",
    "Rakennuslupa": "",
    "Sorkkarauta": "",
    "Avain": "",
    "Harava": "",
    "Rahaa": "",
    "Materiaalit": "",
    "Romua": "",
    "Yöpuku": ""
};

// API AND GAME STATE
// Functions for requesting data from Flask and updating the page.

// Fetches JSON from the server and turns failed responses into readable errors.
// Fetch JSON from a Flask route and report unsuccessful responses.
async function requestGameData(path) {
    // Send the request and wait for the server's response.
    const response = await fetch(path);
    // Convert the response body from JSON into a JavaScript object.
    const data = await response.json();

    // Treat HTTP errors as exceptions so the calling catch block can handle them.
    if (!response.ok) {
        throw new Error(data.messages?.join(" ") || `Request failed: ${response.status}`);
    }

    return data;
}

// Display the current objective in the mission bar.
function getCurrentMission(status) {
    missionText.textContent = status;
}

// Rebuild the inventory list so it matches the latest data from the server.
function updateInventory(inventory) {
    currentInventory = inventory;
    inventoryCount.textContent = String(inventory.length);
    // Clear the old item buttons before adding the updated list.
    inventoryList.replaceChildren();

    // Show a message if the player has no items.
    if (inventory.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "menu-item";
        emptyMessage.textContent = "Inventaario on tyhjä";
        inventoryList.appendChild(emptyMessage);
        return;
    }

    // Create one button for each item in the inventory.
    inventory.forEach((name) => {
        const itemButton = document.createElement("button");
        itemButton.type = "button";
        itemButton.textContent = name;
        // Open the item's detail card when its button is clicked.
        itemButton.addEventListener("click", () => openItem(name));
        inventoryList.appendChild(itemButton);
    });
}

// Update the page using the latest game data received from Flask.
function updateGameState(data) {
    // Update the location only when the server provided a text value.
    if (typeof data.location === "string") {
        document.getElementById("current-location").textContent = data.location;
        changeLocationBackground(data.location);
        // Normalize the name before looking up its location description.
        const description = locationDescriptions[data.location.trim().toLowerCase()];
        if (description) {
            narrativeText.textContent = description;
        }
    }

    // Update the mission text if a status was included.
    if (typeof data.status === "string") {
        getCurrentMission(data.status);
    }

    // Update the inventory only if the response contains an array.
    if (Array.isArray(data.inventory)) {
        updateInventory(data.inventory);
    }

    if (
        data.itemDescriptions &&
        typeof data.itemDescriptions === "object" &&
        !Array.isArray(data.itemDescriptions)
    ) {
        // Copy the server's descriptions into the existing object.
        Object.assign(itemDescriptions, data.itemDescriptions);
    }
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
// Functions for showing an item's name, description, and image.

// Displays the selected item's name and description in the card.
function getItemDescription(itemName) {
    itemNameText.textContent = itemName;
    // Show a fallback message if the item has no description.
    itemDescription.textContent =
        itemDescriptions[itemName] || "Kuvausta ei ole saatavilla.";
}

// Enables item use only while the selected item is still in the inventory.
function updateUseButton() {
    // Check whether the selected item is still in the inventory.
    const itemIsOwned = currentInventory.includes(selectedItemName);
    useItemButton.disabled = !itemIsOwned;
    useItemButton.textContent = itemIsOwned ? "Käytä esinettä" : "Ei inventaariossa";
}

// Open the selected item's detail card.
function openItem(itemName) {
    selectedItemName = itemName;
    inventoryBox.classList.add("hidden");
    getItemDescription(itemName);

    // An empty URL means the item has no image configured yet.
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
// Match the current location to its CSS background class.

// Map each location name to its corresponding CSS class.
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

    // Normalize the location name so it matches the object key.
    const currentLocation = location.trim().toLowerCase();

    // Remove old location backgrounds before applying the new one.
    game.classList.remove(...Object.values(backgrounds));

    // Find and apply the CSS class for the current location.
    const backgroundClass = backgrounds[currentLocation];

    if (backgroundClass) {
        game.classList.add(backgroundClass);
    } else {
        console.error("Unknown location:", location);
    }
}


// MENU AND NAVIGATION HANDLERS
// Handle clicks on the menu, instructions, exit, and map controls.

menuButton.addEventListener("click", () => { // Toggle menu visibility
    menuList.classList.toggle("hidden");
    inventoryBox.classList.add("hidden");
});

inventoryButton.addEventListener("click", () => { // Toggle inventory visibility
    inventoryBox.classList.toggle("hidden");
    menuList.classList.add("hidden");
});

// Close the dropdowns when the user clicks outside them.
document.addEventListener("click", (event) => {
    // Keep the menu open only when the click happened inside it.
    if (!event.target.closest(".menu")) {
        menuList.classList.add("hidden");
    }

    if (!event.target.closest(".inventory")) {
        inventoryBox.classList.add("hidden");
    }
});

continueButton.addEventListener("click", () => { // Hide menu and continue game
    menuList.classList.add("hidden");
});

instructionsButton.addEventListener("click", () => { // Show instructions overlay
    menuList.classList.add("hidden");
    inventoryBox.classList.add("hidden");
    instructionsOverlay.classList.remove("hidden");
});

closeInstructionsButton.addEventListener("click", () => { // Hide instructions overlay
    instructionsOverlay.classList.add("hidden");
});

exitButton.addEventListener("click", () => { // Show exit confirmation overlay
    menuList.classList.add("hidden");
    exitConfirmation.classList.remove("hidden");
});

confirmExitButton.addEventListener("click", () => {
    window.location.href = "../Login_menu/Login.html"; // Navigate to the login page
});

cancelExitButton.addEventListener("click", () => { // Hide exit confirmation overlay
    exitConfirmation.classList.add("hidden");
});

mapButton.addEventListener("click", () => {  // Navigate to the map page
    exitConfirmation.classList.add("hidden");
    window.location.href = "/Map";
});

// ITEM CARD AND USE HANDLERS
// Close the item card or send an item-use request to Flask.

// Closes the item card and returns to the main narrative.
closeModalButton.addEventListener("click", () => {
    itemModal.classList.add("hidden");
    narrative.classList.remove("hidden");
});

// Sends the selected item to the server and displays its response.
useItemButton.addEventListener("click", async () => {
    // Stop if no item is selected or it is no longer in the inventory.
    if (!selectedItemName || !currentInventory.includes(selectedItemName)) return;

    const itemName = selectedItemName;
    useItemButton.disabled = true;

    try {
        // Encode the item name so it can safely be used in the URL.
        const data = await requestGameData(
            `/use/${encodeURIComponent(itemName)}`
        );
        // Use the returned messages, or an empty array if none were provided.
        const messages = Array.isArray(data.messages) ? data.messages : [];
        updateGameState(data);
        narrativeText.textContent = messages.join(" ");
    } catch (error) {
        console.error("Item use error:", error);
        narrativeText.textContent = error.message;
    // Always restore the interface, whether the request succeeds or fails.
    } finally {
        itemModal.classList.add("hidden");
        narrative.classList.remove("hidden");
        updateUseButton();
    }
});


// SEARCH BAR
// Helpers for the search request and its progress animation.

// Start the progress animation and remember when it began.
function startSearchProgress(totalSearchTime) {
    const searchStartedAt = Date.now();

    // Update the progress bar every 50 milliseconds.
    const searchInterval = setInterval(() => {
        const elapsedTime = Date.now() - searchStartedAt;
        // Keep the animation at 99% until the search has actually finished.
        const percentage = Math.min(
            Math.floor((elapsedTime / totalSearchTime) * 100),
            99
        );

        progressFill.style.width = percentage + "%";
        progressNumbers[0].textContent = percentage + "%";
    }, 50);

    return { searchStartedAt, searchInterval };
}

// Keep the progress bar visible for the planned minimum search time.
async function waitForSearchDuration(searchStartedAt, totalSearchTime) {
    // Calculate how much of the planned search time is left.
    const remainingTime =
        totalSearchTime - (Date.now() - searchStartedAt);

    if (remainingTime > 0) {
        await new Promise((resolve) => setTimeout(resolve, remainingTime));
    }
}

// Stop the timer, complete the bar, and hide it.
async function finishSearchProgress(searchInterval) {
    // Stop the repeating progress updates.
    clearInterval(searchInterval);

    progressFill.style.width = "100%";
    progressNumbers[0].textContent = "100%";

    await new Promise((resolve) => setTimeout(resolve, 200));

    progress.classList.add("hidden");
}

// Request a search from Flask and display the result.
searchButton.addEventListener("click", async () => {
    // Prevent another search from starting while one is already running.
    if (!progress.classList.contains("hidden")) return;

    progress.classList.remove("hidden");
    searchButton.disabled = true;

    progressFill.style.width = "0%";
    progressNumbers[0].textContent = "0%";

    // The animation lasts at least 2.55 seconds, plus up to 2.45 random seconds.
    const minimumSearchTime = 2550;
    const randomExtraTime = Math.floor(Math.random() * 2450);
    const totalSearchTime = minimumSearchTime + randomExtraTime;

    const { searchStartedAt, searchInterval } =
        startSearchProgress(totalSearchTime);

    try {
        // Ask Flask to perform the search and wait for its response.
        const data = await requestGameData("/search");

        await waitForSearchDuration(searchStartedAt, totalSearchTime);

        // The ternary operator uses the messages array, or [] if it isn't an array.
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
// Refresh the game state when the page is opened or restored.

// When returning to this page, hide the exit dialog and check whether state needs refreshing.
window.addEventListener("pageshow", (event) => {
    exitConfirmation.classList.add("hidden");
    // persisted is true when the browser restores this page from its back/forward cache.
    if (event.persisted) {
        loadGameState();
    }
});

// Load the saved game state when the game menu first opens.
loadGameState();