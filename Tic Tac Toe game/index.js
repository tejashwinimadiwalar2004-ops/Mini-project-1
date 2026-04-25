let cells = document.querySelectorAll(".cell");
let turnText = document.querySelector(".box");
let winnerText = document.querySelector(".winner");
let resetBtn = document.querySelector(".Reset");

let currentPlayer = "X";
let gameActive = true;

// Winning combinations
const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

// Add click event to each cell
cells.forEach((cell, index) => {
    cell.addEventListener("click", () => handleClick(cell, index));
});

function handleClick(cell, index) {
    if (cell.textContent !== "" || !gameActive) return;

    cell.textContent = currentPlayer;

    if (checkWinner()) {
        winnerText.textContent = `Player ${currentPlayer} wins !`;
        gameActive = false;
        return;
    }

    if (isDraw()) {
        winnerText.textContent = "It's a Draw!";
        gameActive = false;
        return;
    }

    // Switch player
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    turnText.textContent = `Current Turn : player ${currentPlayer}`;
}

// Check winner
function checkWinner() {
    return winPatterns.some(pattern => {
        return pattern.every(index => {
            return cells[index].textContent === currentPlayer;
        });
    });
}

// Check draw
function isDraw() {
    return [...cells].every(cell => cell.textContent !== "");
}

// Reset game
resetBtn.addEventListener("click", resetGame);

function resetGame() {
    cells.forEach(cell => cell.textContent = "");
    currentPlayer = "X";
    gameActive = true;
    turnText.textContent = "Current Turn : player X";
    winnerText.textContent = "";
}