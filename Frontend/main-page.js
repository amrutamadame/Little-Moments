
// Welcome and game screens
const welcomeScreen = document.querySelector("#welcomeScreen");
const gameScreen = document.querySelector("#gameScreen");

const playNowBtn = document.querySelector("#playNowBtn");
const backBtn = document.querySelector("#backBtn");

// Show the game when Play Now is clicked
playNowBtn.addEventListener("click", function () {
  welcomeScreen.hidden = true;
  gameScreen.hidden = false;
});

// Return to the welcome screen
backBtn.addEventListener("click", function () {
  gameScreen.hidden = true;
  welcomeScreen.hidden = false;
});
