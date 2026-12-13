// The pop-up boxes
const form = document.getElementById('new-game-form');
const formTitle = document.getElementById('form-title');
const instructions = document.getElementById('instructions');
const messageBox = document.getElementById('message');
const messageText = document.getElementById('message-text');
const messageOk = document.getElementById('message-ok');
const intro = document.getElementById('intro');

// Where the game is
const GAME_PAGE = '/game_menu/game_menu.html';

// Which button opened the name + age pop-up: 'new' or 'continue'
let mode = 'new';

// Shows a message in the middle of the screen (instead of alert)
function showMessage(text) {
  messageText.textContent = text;
  messageBox.classList.remove('hidden');
  messageOk.focus();
}

// OK → close the message
messageOk.addEventListener('click', function () {
  messageBox.classList.add('hidden');
});

// Opens the name + age pop-up with the right title
function openForm(newMode, title) {
  mode = newMode;
  formTitle.textContent = title;
  instructions.classList.add('hidden');
  form.classList.remove('hidden');
}

// Uusi peli → name + age pop up
document.getElementById('new-game').addEventListener('click', function () {
  openForm('new', 'Uusi peli');
});

// Jatka peliä → the same pop-up, but it looks for a saved game
document.getElementById('continue-game').addEventListener('click', function () {
  openForm('continue', 'Jatka peliä');
});

// X on the name + age pop-up → close it
document.getElementById('close-form').addEventListener('click', function () {
  form.classList.add('hidden');
});

// Avaa ohjeet → instructions show
document.getElementById('open-instructions').addEventListener('click', function () {
  form.classList.add('hidden');
  instructions.classList.remove('hidden');
});

// X on the instructions → close them
document.getElementById('close-instructions').addEventListener('click', function () {
  instructions.classList.add('hidden');
});

// Start game → check name + age, then start a new game or continue a saved one
document.getElementById('start-game').addEventListener('click', function () {
  const name = document.getElementById('name').value;
  const age = document.getElementById('age').value;

  if (name === '' || age === '') {
    showMessage('Kirjoita nimi ja ikä!');
    return;
  }

  // Under 12 can't play
  if (Number(age) < 12) {
    showMessage('Pelaajan täytyy olla vähintään 12-vuotias.');
    return;
  }

  // All saved players
  const players = JSON.parse(localStorage.getItem('players')) || [];

  // Look for a saved player with the same name AND the same age
  let savedPlayer = null;

  for (const player of players) {
    if (player.name.toLowerCase() === name.toLowerCase() && player.age === Number(age)) {
      savedPlayer = player;
    }
  }

  if (mode === 'continue') {
    // Jatka peliä → only works if both the name and the age match a saved player
    if (savedPlayer === null) {
      showMessage('Tallennettua peliä ei löytynyt.');
      return;
    }
  } else if (savedPlayer === null) {
    // Uusi peli → save the player (same name with a different age = a new player)
    players.push({ name: name, age: Number(age) });
    localStorage.setItem('players', JSON.stringify(players));
  }

  // The current player (the game page uses these)
  localStorage.setItem('name', name);
  localStorage.setItem('age', age);

<<<<<<< HEAD
  // Tell the game page whether this is a new game or a continued one
  localStorage.setItem('newGame', mode === 'new' ? 'true' : 'false');

  // Uusi peli → show the intro story first
  if (mode === 'new') {
    form.classList.add('hidden');
    intro.classList.remove('hidden');
    return;
  }

  // Jatka peliä → straight to the game
  window.location.href = GAME_PAGE;
});

// "Aloita peli" under the intro → open the game
document.getElementById('intro-start').addEventListener('click', function () {
  window.location.href = GAME_PAGE;
=======
  window.location.href = '/game';
>>>>>>> origin/main
});