
// BUTTON: RETURN TO LOGIN MENU

const loginButton = document.getElementById("login-button");
const gameReviewContent = document.getElementById("game-review-content");

// Return to the login page when the button is clicked.
loginButton.addEventListener("click", () => {
window.location.href = "/login_menu/login.html";
});

async function result() {
  const tulos = document.getElementById("tulos");
  if (!tulos) return;

  const response = await fetch("/status");
  const data = await response.json();
  const pisteet = data.messages?.[1] ?? "";

  tulos.innerHTML = `<p><strong>Pisteet:</strong> ${pisteet}</p>`
  
}

  result();
