
// The two pop-up boxes
const form = document.getElementById('new-game-form');
const instructions = document.getElementById('instructions');

// Uusi peli → name + age pop up
document.getElementById('new-game').addEventListener('click', function () {
  instructions.classList.add('hidden');
  form.classList.remove('hidden');
});

// Jatka peliä → only works if a game has been started before
document.getElementById('continue-game').addEventListener('click', function () {
  const savedName = localStorage.getItem('name');

  if (savedName === null) {
    alert('Et ole vielä aloittanut peliä!');
    return;
  }

  window.location.href = '/Game_menu/Game_menu.html';
});

// Avaa ohjeet → instructions pop up
document.getElementById('open-instructions').addEventListener('click', function () {
  form.classList.add('hidden');
  instructions.classList.remove('hidden');
});

// X on the instructions → close them
document.getElementById('close-instructions').addEventListener('click', function () {
  instructions.classList.add('hidden');
});

// Start game → check name + age, save the player, then go to the game
document.getElementById('start-game').addEventListener('click', function () {
  const name = document.getElementById('name').value;
  const age = document.getElementById('age').value;

  if (name === '' || age === '') {
    alert('Kirjoita nimi ja ikä!');
    return;
  }

  // Under 12 can't play
  if (Number(age) < 12) {
    alert('Pelaajan täytyy olla vähintään 12-vuotias.');
    return;
  }

  // Save this player to the list of all players
  const players = JSON.parse(localStorage.getItem('players')) || [];
  players.push({ name: name, age: Number(age) });
  localStorage.setItem('players', JSON.stringify(players));

  // The current player (the game page and Jatka peliä use these)
  localStorage.setItem('name', name);
  localStorage.setItem('age', age);

  window.location.href = '/Game_menu/Game_menu.html';
});