"use strict";
//At first make an object from all points that its key is the name of route and its value is all points along the origin and destination
const routes = {
  "koti->keskusta": [
    "koti-keskusta1",
    "koti-keskusta2",
    "koti-keskusta3",
    "koti-keskusta4",
    "koti-keskusta5",
    "koti-keskusta6",
    "koti-keskusta7",
  ],
  "keskusta->koti": [
    "koti-keskusta7",
    "koti-keskusta6",
    "koti-keskusta5",
    "koti-keskusta4",
    "koti-keskusta3",
    "koti-keskusta2",
    "koti-keskusta1",
  ],
  "koti->kellari": ["koti-kellari8", "koti-kellari9", "koti-kellari10"],
  "kellari->koti": ["koti-kellari10", "koti-kellari9", "koti-kellari8"],
  "raunio->pelto": [
    "raunio-pelto22",
    "raunio-pelto23",
    "raunio-pelto24",
    "raunio-pelto25",
    "raunio-pelto26",
    "raunio-pelto27",
    "raunio-pelto28",
    "raunio-pelto30",
    "raunio-pelto31",
    "raunio-pelto32",
  ],
  "pelto->raunio": [
    "raunio-pelto32",
    "raunio-pelto31",
    "raunio-pelto30",
    "raunio-pelto29",
    "raunio-pelto28",
    "raunio-pelto27",
    "raunio-pelto26",
    "raunio-pelto25",
    "raunio-pelto24",
    "raunio-pelto23",
  ],
  "metsä->pelto": [
    "metsä-pelto33",
    "metsä-pelto34",
    "metsä-pelto35",
    "metsä-pelto36",
    "metsä-pelto37",
    "metsä-pelto38",
    "metsä-pelto39",
    "metsä-pelto40",
    "metsä-pelto41",
    "metsä-pelto42",
    "metsä-pelto43",
    "metsä-pelto44",
    "metsä-pelto45",
  ],
  "pelto->metsä": [
    "metsä-pelto45",
    "metsä-pelto44",
    "metsä-pelto43",
    "metsä-pelto42",
    "metsä-pelto41",
    "metsä-pelto40",
    "metsä-pelto39",
    "metsä-pelto38",
    "metsä-pelto37",
    "metsä-pelto36",
    "metsä-pelto35",
    "metsä-pelto34",
    "metsä-pelto33",
  ],
  "metsä->raunio": [
    "metsä-raunio46",
    "metsä-raunio47",
    "metsä-raunio48",
    "metsä-raunio49",
    "metsä-raunio50",
    "metsä-raunio51",
    "metsä-raunio52",
    "metsä-raunio53",
    "metsä-raunio54",
    "metsä-raunio55",
  ],
  "raunio->metsä": [
    "metsä-raunio55",
    "metsä-raunio54",
    "metsä-raunio53",
    "metsä-raunio52",
    "metsä-raunio51",
    "metsä-raunio50",
    "metsä-raunio49",
    "metsä-raunio48",
    "metsä-raunio47",
    "metsä-raunio46",
  ],
  "koti->metsä": [
    "koti-metsä56",
    "koti-metsä57",
    "koti-metsä58",
    "koti-metsä59",
    "koti-metsä60",
    "koti-metsä61",
  ],
  "metsä->koti": [
    "koti-metsä61",
    "koti-metsä60",
    "koti-metsä59",
    "koti-metsä58",
    "koti-metsä57",
    "koti-metsä56",
  ],
  "keskusta->kauppa": [
    "keskusta-kauppa62",
    "keskusta-kauppa63",
    "keskusta-kauppa64",
    "keskusta-kauppa65",
    "keskusta-kauppa66",
    "keskusta-kauppa67",
    "keskusta-kauppa68",
    "keskusta-kauppa69",
  ],
  "kauppa->keskusta": [
    "keskusta-kauppa69",
    "keskusta-kauppa68",
    "keskusta-kauppa67",
    "keskusta-kauppa66",
    "keskusta-kauppa65",
    "keskusta-kauppa64",
    "keskusta-kauppa63",
    "keskusta-kauppa62",
  ],
  "metsä->vaja": [
    "metsä-vaja70",
    "metsä-vaja71",
    "metsä-vaja72",
    "metsä-vaja73",
    "metsä-vaja74",
    "metsä-vaja75",
    "metsä-vaja76",
  ],
  "vaja->metsä": [
    "metsä-vaja76",
    "metsä-vaja75",
    "metsä-vaja74",
    "metsä-vaja73",
    "metsä-vaja72",
    "metsä-vaja71",
    "metsä-vaja70",
  ],
  "kuja->keskusta": [
    "keskusta-kuja101",
    "keskusta-kuja100",
    "keskusta-kuja99",
    "keskusta-kuja98",
    "keskusta-kuja97",
    "keskusta-kuja96",
    "keskusta-kuja95",
    "keskusta-kuja94",
    "keskusta-kuja93",
    "keskusta-kuja92",
    "keskusta-kuja91",
    "keskusta-kuja90",
    "keskusta-kuja89",
  ],
  "keskusta->kuja": [
    "keskusta-kuja89",
    "keskusta-kuja90",
    "keskusta-kuja91",
    "keskusta-kuja92",
    "keskusta-kuja93",
    "keskusta-kuja94",
    "keskusta-kuja95",
    "keskusta-kuja96",
    "keskusta-kuja97",
    "keskusta-kuja98",
    "keskusta-kuja99",
    "keskusta-kuja100",
    "keskusta-kuja101",
  ],
  "kuja->varasto": [
    "kuja-varasto102",
    "kuja-varasto103",
    "kuja-varasto104",
    "kuja-varasto105",
    "kuja-varasto106",
    "kuja-varasto107",
    "kuja-varasto108",
    "kuja-varasto109",
    "kuja-varasto110",
    "kuja-varasto111",
    "kuja-varasto112",
    "kuja-varasto113",
    "kuja-varasto114",
  ],
  "varasto->kuja": [
    "kuja-varasto114",
    "kuja-varasto113",
    "kuja-varasto112",
    "kuja-varasto111",
    "kuja-varasto110",
    "kuja-varasto109",
    "kuja-varasto108",
    "kuja-varasto107",
    "kuja-varasto106",
    "kuja-varasto105",
    "kuja-varasto104",
    "kuja-varasto103",
    "kuja-varasto102",
  ],
  "keskusta->metsä": [
    "keskusta-metsä115",
    "keskusta-metsä116",
    "keskusta-metsä117",
    "keskusta-metsä118",
    "keskusta-metsä119",
    "keskusta-metsä120",
    "keskusta-metsä121",
  ],
  "metsä->keskusta": [
    "keskusta-metsä121",
    "keskusta-metsä120",
    "keskusta-metsä119",
    "keskusta-metsä118",
    "keskusta-metsä117",
    "keskusta-metsä116",
    "keskusta-metsä115",
  ],
};

const locationcoordinate = {
  metsä: { left: "57%", top: "40%" },
  koti: { left: "60%", top: "15%" },
  keskusta: { left: "40%", top: "25%" },
  kellari: { left: "70%", top: "17%" },
  varasto: { left: "10%", top: "38%" },
  vaja: { left: "64%", top: "55%" },
  kauppa: { left: "32%", top: "52%" },
  raunio: { left: "79.5%", top: "51%" },
  pelto: { left: "60%", top: "70%" },
  kuja: { left: "20%", top: "9%" },
};
const charidle = document.querySelector("#char-idle");
const charrun = document.querySelector("#char-run");
function SetCharacterCoordinate(locationName) {
  const key = String(locationName || "")
    .trim()
    .toLowerCase();
  const coord = locationcoordinate[key];
  charidle.style.left = coord.left;
  charidle.style.top = coord.top;
  charrun.style.left = coord.left;
  charrun.style.top = coord.top;
}
function changcharacter(moving = true) {
  if (moving === true) {
    charidle.style.display = "none";
    charrun.style.display = "block";
  } else {
    charidle.style.display = "block";
    charrun.style.display = "none";
  }
}

function SetCharacterCoordinaterun(chosenpoint1) {
  const position = getComputedStyle(chosenpoint1);
  charidle.style.left = position.left;
  charidle.style.top = position.top;
  charrun.style.left = position.left;
  charrun.style.top = position.top;
}

// At first get cuurent location from backend(send request via fetch ):
let currentlocation = null;
async function getcurrentlocation() {
  try {
    const response = await fetch("/status");
    if (!response.ok) {
      throw new Error(`Failed to get current location:${response.status}`);
    }
    const responsejson = await response.json();
    console.log(responsejson.location);
    currentlocation = String(responsejson.location || "")
      .trim()
      .toLowerCase();
    return currentlocation;
  } catch (error) {
    console.error("Current location error:", error.message);
    return null;
  }
}

function showCurrentLocationVisual(currentlocation1) {
  const norm = String(currentlocation1 || "")
    .trim()
    .toLowerCase();
  const labels = document.querySelectorAll(".loclable");
  for (const loclable of labels) {
    loclable.classList.remove("current-location");
    if (loclable.textContent.trim().toLowerCase() === norm) {
      loclable.classList.add("current-location");
    }
  }
}

function showDestinationLocationVisual(Destination1) {
  const norm = String(Destination1 || "")
    .trim()
    .toLowerCase();
  const labels = document.querySelectorAll(".loclable");
  for (const loclable of labels) {
    loclable.classList.remove("destination-class");
    if (loclable.textContent.trim().toLowerCase() === norm) {
      loclable.classList.add("destination-class");
    }
  }
}
async function main1() {
  await getcurrentlocation();
  SetCharacterCoordinate(currentlocation);
  showCurrentLocationVisual(currentlocation);
}
main1();
function getRoutePoints(start, end) {
  const from = String((start || "").trim().toLowerCase());
  const to = String(end || "")
    .trim()
    .toLowerCase();
  if (!from || !to) return undefined;
  if (from === to) return [];
  const directkey = `${from}->${to}`;
  if (Array.isArray(routes[directkey])) {
    return routes[directkey];
  }
  const newmap = new Map();
  for (const key of Object.keys(routes)) {
    const [a, b] = key.split("->");
    if (!a || !b || !Array.isArray(routes[key])) continue;
    if (!newmap.has(a)) newmap.set(a, []);
    newmap.get(a).push({ next: b, routeKey: key });
  }
  const queue = [{ node: from, edgeKeys: [] }];
  const visited = new Set([from]);
  while (queue.length > 0) {
    const { node, edgeKeys } = queue.shift();
    const neighbors = newmap.get(node) || [];
    for (const { next, routeKey } of neighbors) {
      if (visited.has(next)) continue;
      const nextEdges = [...edgeKeys, routeKey];
      if (next === to) {
        return nextEdges.flatMap((k) => routes[k]);
      }
      visited.add(next);
      queue.push({ node: next, edgeKeys: nextEdges });
    }
  }
  return undefined;
}
function getPointsFromSteps(steps) {
  let combined = [];
  for (let i = 0; i < steps.length - 1; i++) {
    const segment = getRoutePoints(steps[i], steps[i + 1]);
    combined = combined.concat(segment);
  }
  return combined;
}
function changePointsStyle(array, delay = 400, lag = 120) {
  console.log("debug array:", { currentlocation, array });
  if (!Array.isArray(array)) return;
  changcharacter(true);
  let step = 0;
  for (let points of array) {
    setTimeout(() => {
      const chosenpoint = document.getElementById(points);
      chosenpoint.classList.add("active-path");
      setTimeout(() => {
        SetCharacterCoordinaterun(chosenpoint);
      }, lag);
    }, step * delay);
    step++;
  }
  setTimeout(
    () => {
      changcharacter(false);
      SetCharacterCoordinate(currentlocation);
      showCurrentLocationVisual(currentlocation);
    },
    array.length * delay + lag + 100,
  );
}
async function updateCurrentLocation(newLocation) {
  const normalnew = String(newLocation || "")
    .trim()
    .toLowerCase();
  try {
    const res = await fetch(`/move/${encodeURIComponent(normalnew)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    if (!res.ok) {
      throw new Error(`Status update failed: ${res.status}`);
    }
    const data = await res.json();
    if (data && data.location) {
      currentlocation = String(data.location).trim().toLowerCase();
    }
    return data;
  } catch (err) {
    console.error("Error updating location:", err);
    return null;
  }
}

let destination = null;
async function getDestination(event) {
  const prevlocation = currentlocation;
  destination = event.currentTarget.textContent.trim().toLowerCase();
  showDestinationLocationVisual(destination);

  console.log(destination);
  const data1 = await updateCurrentLocation(destination);
  if (prevlocation !== destination && currentlocation !== destination) {
    SetCharacterCoordinate(currentlocation);
    showCurrentLocationVisual(currentlocation);
    alert("Tämä paikka on lukittu!");
    return destination;
  }

  const allpoint = getRoutePoints(prevlocation, currentlocation);
  if (
    Array.isArray(allpoint) &&
    allpoint.length > 0 &&
    currentlocation !== prevlocation
  ) {
    changePointsStyle(allpoint, 400);
  } else {
    SetCharacterCoordinate(currentlocation);
    showCurrentLocationVisual(currentlocation);
  }

  return destination;
}

const allbuttons = document.querySelectorAll(".loclable");
console.log(allbuttons.length);
for (const buutton of allbuttons) {
  buutton.addEventListener("click", getDestination);
}
const exite = document.querySelector(".Exite");
exite.addEventListener("click", exiteButton);
function exiteButton(event) {
  event.preventDefault();
  window.location.href = "/game_menu.html";
}
