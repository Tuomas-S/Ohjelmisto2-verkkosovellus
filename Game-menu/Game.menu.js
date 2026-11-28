// GAME ITEMS (11)
const GAME_ITEMS = [
  {
    id: "karryt",
    name: "Kärryt",
    description: "Kottikärryillä kuljetat raskaita rakennustarvikkeita.",
    image: "",
    usable: ""
  },
  {
    id: "kirjat",
    name: "Kirjat",
    description: "Oppikirjoista löytyy aineistoa useisiin kouluaineisiin.",
    image: "",
    usable: ""
  },
  {
    id: "tyokalut",
    name: "Työkalut",
    description: "Työkalupakki sisältää välineet koulun rakentamiseen.",
    image: "",
    usable: ""
  },
  {
    id: "rakennuslupa",
    name: "Rakennuslupa",
    description: "Rakennuslupa antaa oikeuden aloittaa koulun rakentamisen.",
    image: "",
    usable: ""
  },
  {
    id: "sorkkarauta",
    name: "Sorkkarauta",
    description: "Sorkkaraudalla saat avattua tiellä olevan lautaesteen.",
    image: "",
    usable: ""
  },
  {
    id: "avain",
    name: "Avain",
    description: "Tämä avain sopii vajan lukkoon.",
    image: "",
    usable: ""
  },
  {
    id: "harava",
    name: "Harava",
    description: "Haravalla siivoat pellolta lehdet ja muun kasvillisuuden.",
    image: "",
    usable: ""
  },
  {
    id: "rahaa",
    name: "Rahaa",
    description: "Rahalla voit ostaa kaupasta rakennustarvikkeita.",
    image: "",
    usable: ""
  },
  {
    id: "materiaalit",
    name: "Materiaalit",
    description: "Materiaalit sisältävät koulun rakentamiseen tarvittavia tarvikkeita.",
    image: "",
    usable: ""
  },
  {
    id: "romua",
    name: "Romua",
    description: "Romusta saat materiaaleja koulun laajentamiseen.",
    image: "",
    usable: ""
  },
  {
    id: "yopuku",
    name: "Yöpuku",
    description: "Yöpuku on mukava vaihtaa päälle päivän päätteeksi.",
    image: "",
    usable: ""
  }
];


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
const narrativeText = document.getElementById("narrative-text");
const progress = document.getElementById("progress");
const progressFill = document.getElementById("progress-fill");
const progressNumbers = progress.querySelectorAll(".progress-number");

const mapButton = document.getElementById("map-button");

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
  window.location.href = ""; // Log-in menu file link

});

// CANCEL EXIT

cancelExitButton.addEventListener("click", () => {
  exitConfirmation.classList.add("hidden");
});

// MAP BUTTON

mapButton.addEventListener("click", () => {
  window.location.href = ""; // Map page file link
});

// SEARCH BUTTON