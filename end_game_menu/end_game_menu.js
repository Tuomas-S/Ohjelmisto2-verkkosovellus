
// BUTTON: RETURN TO LOGIN MENU

const loginButton = document.getElementById("login-button");
const gameReviewContent = document.getElementById("game-review-content");
const endingText = document.querySelector(".ending-text");
const schoolBackground = document.getElementById("school-background");

// Return to the login page when the button is clicked.
loginButton.addEventListener("click", () => {
  window.location.href = "/login_menu/login.html";
});

async function loadEnding() {
  try {
    const playerName = localStorage.getItem("name");
    const endingUrl = playerName
      ? `/ending_text?name=${encodeURIComponent(playerName)}`
      : "/ending_text";
    const response = await fetch(endingUrl);
    if (!response.ok) {
      throw new Error(`Ending request failed: ${response.status}`);
    }

    const data = await response.json();
    if (
      typeof data.messages !== "string" ||
      !Number.isInteger(data.stars) ||
      data.stars < 1 ||
      data.stars > 3
    ) {
      throw new Error("Invalid ending response");
    }

    endingText.textContent = data.messages;
    schoolBackground.src = `/Pictures/SCHOOL${data.stars}.png`;

    const filledStars = document.createElement("span");
    filledStars.className = "filled-stars";
    filledStars.textContent = "★".repeat(data.stars);

    const emptyStars = document.createElement("span");
    emptyStars.textContent = "☆".repeat(3 - data.stars);

    gameReviewContent.replaceChildren(filledStars, emptyStars);
  } catch (error) {
    console.error("Ending text error:", error);
    endingText.textContent = "Lopputekstin lataaminen epäonnistui.";
    gameReviewContent.textContent = "";
  }
}

loadEnding();
