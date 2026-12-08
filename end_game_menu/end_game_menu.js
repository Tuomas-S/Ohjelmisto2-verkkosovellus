
// BUTTON: RETURN TO LOGIN MENU

const loginButton = document.getElementById("login-button");
const gameReviewContent = document.getElementById("game-review-content");

// Return to the login page when the button is clicked.
loginButton.addEventListener("click", () => {
window.location.href = "/login_menu/login.html";
});