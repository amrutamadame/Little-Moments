const gridContainer = document.querySelector(".grid-container"); //Reference to grid container
let cards = []; //empty array
let firstCard, secondCard; //We will hold first & second card
let lockBoard = false; //To compare 2 variables
let score = 0;
let matchedPairs = 0;
let timerInterval = null;
let gameStartedAt = null;
const winMessage = document.querySelector(".win-message");
const timerDisplay = document.querySelector(".timer");
//to update the score
document.querySelector(".score").textContent = score;

//to initialize the card
fetch("/api/cards")
  .then((res) => {
    if (!res.ok) {
      throw new Error("The server could not send the cards");
    }
    return res.json();
  })
  .then((data) => {
    cards = [...data, ...data];
    shuffleCards();
    generateCards();
  }) //initialize cards array
  .catch((error) => {
    console.error(error);
    gridContainer.textContent = "Could not load the cards.";
  });

function shuffleCards() {
  let currentIndex = cards.length,
    randomIndex,
    temporaryValue;

  while (currentIndex != 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex -= 1;
    temporaryValue = cards[currentIndex];
    cards[currentIndex] = cards[randomIndex];
    cards[randomIndex] = temporaryValue;
  }
}

function generateCards() {
  for (let card of cards) {
    const cardElement = document.createElement("div");
    cardElement.classList.add("card");
    cardElement.setAttribute("data-name", card.name);
    cardElement.innerHTML = `
    <div class="front">
        <img class="front-image" src=${card.image} />
    </div>
    <div class="back"></div>    
    `;
    gridContainer.appendChild(cardElement);
    cardElement.addEventListener("click", flipCard);
  }
}

function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  startTimer();
  this.classList.add("flipped");

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  score++;
  document.querySelector(".score").textContent = score;
  lockBoard = true;

  checkForMatch();
}

function checkForMatch() {
  let isMatch = firstCard.dataset.name === secondCard.dataset.name;

  isMatch ? disableCards() : unflipCards();
}

function disableCards() {
  const matchedCards = [firstCard, secondCard];
  matchedCards.forEach((card) => {
    card.removeEventListener("click", flipCard);
    card.classList.add("matched");
  });

  matchedPairs++;

  setTimeout(() => {
    matchedCards.forEach((card) => card.classList.add("hidden"));
  }, 2000);

  if (matchedPairs === cards.length / 2) {
    stopTimer();
    winMessage.textContent = `You won the game in ${score} moves!`;
    winMessage.hidden = false;
  }

  resetBoard();
}

function unflipCards() {
  setTimeout(() => {
    firstCard.classList.remove("flipped");
    secondCard.classList.remove("flipped");
    resetBoard();
  }, 1000);
}

function resetBoard() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

function startTimer() {
  if (timerInterval !== null) return;

  gameStartedAt = Date.now();
  timerInterval = setInterval(updateTimer, 1000);
}

function stopTimer() {
  if (timerInterval === null) return;

  clearInterval(timerInterval);
  timerInterval = null;
  updateTimer();
}

function updateTimer() {
  const elapsedSeconds = Math.floor((Date.now() - gameStartedAt) / 1000);
  const minutes = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
  const seconds = String(elapsedSeconds % 60).padStart(2, "0");
  timerDisplay.textContent = `${minutes}:${seconds}`;
}

function restart() {
  stopTimer();
  gameStartedAt = null;
  timerDisplay.textContent = "00:00";
  resetBoard();
  shuffleCards();
  score = 0;
  matchedPairs = 0;
  winMessage.textContent = "";
  winMessage.hidden = true;
  document.querySelector(".score").textContent = score;
  gridContainer.innerHTML = "";
  generateCards();
}
