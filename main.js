const choises = document.querySelectorAll(".choise");
const tellTurn = document.querySelector(".turn");
const winMessage = document.querySelector(".message-container");
const messageH2 = document.querySelector(".message h2");
const resultBadge = document.querySelector("#result-badge");
const playAgainBtn = document.querySelector(".play-again");
const resetBoardBtn = document.querySelector("#reset-board");
const resetScoreBtn = document.querySelector("#reset-score");

const scoreOEl = document.querySelector("#score-o");
const scoreXEl = document.querySelector("#score-x");
const scoreDrawEl = document.querySelector("#score-draw");

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let hasWinner = false;
let turn = 1; // Odd = O, Even = X
let scores = { O: 0, X: 0, draw: 0 };

function updateTurnUI() {
  const currentPlayer = turn % 2 === 0 ? "X" : "O";
  const spanClass = currentPlayer === "X" ? "turn-x" : "turn-o";
  tellTurn.innerHTML = `حان الآن دور '<span class="${spanClass}">${currentPlayer}</span>'`;
}

function updateScoreUI() {
  scoreOEl.textContent = scores.O;
  scoreXEl.textContent = scores.X;
  scoreDrawEl.textContent = scores.draw;
}

function showResult(type, winner = "") {
  if (type === "win") {
    resultBadge.textContent = "🏆";
    messageH2.innerHTML = `تهانينا! لقد فاز اللاعب <span>${winner}</span>`;
  } else {
    resultBadge.textContent = "🤝";
    messageH2.textContent = "تعادل! جولة متكافئة";
  }
  winMessage.classList.add("show");
}

function checkGameState() {
  const cells = Array.from(choises, (cell) => cell.textContent);

  for (const [a, b, c] of winningCombinations) {
    if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
      hasWinner = true;
      const winner = cells[a];
      scores[winner] += 1;
      updateScoreUI();

      choises[a].classList.add("win-cell");
      choises[b].classList.add("win-cell");
      choises[c].classList.add("win-cell");
      choises.forEach((cell) => cell.classList.add("disabled"));

      setTimeout(() => showResult("win", winner), 350);
      return;
    }
  }

  if (cells.every((cell) => cell !== "")) {
    hasWinner = true;
    scores.draw += 1;
    updateScoreUI();
    setTimeout(() => showResult("draw"), 250);
  }
}

function resetBoard() {
  hasWinner = false;
  turn = 1;
  choises.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("filled", "o-mark", "x-mark", "win-cell", "disabled");
  });
  winMessage.classList.remove("show");
  updateTurnUI();
}

choises.forEach((choise) => {
  choise.addEventListener("click", () => {
    if (hasWinner || choise.textContent !== "") return;

    const currentPlayer = turn % 2 === 0 ? "X" : "O";
    choise.textContent = currentPlayer;
    choise.classList.add("filled", currentPlayer === "X" ? "x-mark" : "o-mark");

    turn++;
    checkGameState();
    if (!hasWinner) {
      updateTurnUI();
    }
  });
});

playAgainBtn.addEventListener("click", resetBoard);
resetBoardBtn.addEventListener("click", resetBoard);
resetScoreBtn.addEventListener("click", () => {
  scores = { O: 0, X: 0, draw: 0 };
  updateScoreUI();
  resetBoard();
});
