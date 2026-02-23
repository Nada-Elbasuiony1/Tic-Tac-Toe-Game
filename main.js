const player = document.getElementById("player");
const winner = document.getElementById("winner");
const btn = document.querySelector("button");
const tiles = document.querySelectorAll(".tile");
const winnerContainer = document.querySelector(".winner");
const wonSound =document.getElementById("wonSound")
// Game State
let isXTurn = true;
let gameOver = false;

// Winning combinations
const winningCombos = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

// Add click event to each tile
tiles.forEach((tile) => {
  tile.addEventListener("click", () => {

    if (gameOver) return;
    if (tile.textContent !== "") return;

    // Add mark
    if (isXTurn) {
      tile.textContent = "X";
      player.textContent = "O";
    } else {
      tile.textContent = "O";
      player.textContent = "X";
    }

    checkWinner();

    isXTurn = !isXTurn;
  });
});

// Check Winner Function
function checkWinner() {

  for (let combo of winningCombos) {
// الdestructuring
    const [a, b, c] = combo;

    if (
      tiles[a].textContent !== "" &&
      tiles[a].textContent === tiles[b].textContent &&
      tiles[a].textContent === tiles[c].textContent
    ) {
      winnerContainer.classList.add("show");
      winner.textContent = tiles[a].textContent;
      gameOver = true;
      confetti();
      wonSound.play();
      return;
    }
  }

  // Check Draw
  const isDraw = [...tiles].every(tile => tile.textContent !== "");

  if (isDraw) {
    winnerContainer.classList.add("show");
    winner.textContent = "Draw";
    gameOver = true;
  }
}

// Reset Button
btn.addEventListener("click", () => {

  tiles.forEach((tile) => {
    tile.textContent = "";
  });

  gameOver = false;
  isXTurn = true;
  player.textContent = "X";
  winnerContainer.classList.remove("show");
  winner.textContent = "";
});