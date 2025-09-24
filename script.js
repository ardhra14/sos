const boardElement = document.getElementById('game-board');
const newGameButton = document.getElementById('new-game');
const turnElement = document.getElementById('turn');
const scoreElement = document.getElementById('score');

const boardSize = 5;
let board = [];
let currentPlayer = 1;
let scores = { 1: 0, 2: 0 };

function createBoard() {
    boardElement.innerHTML = '';
    board = Array(boardSize).fill(null).map(() => Array(boardSize).fill(null));
    for (let i = 0; i < boardSize; i++) {
        for (let j = 0; j < boardSize; j++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.row = i;
            cell.dataset.col = j;
            cell.addEventListener('click', handleCellClick);
            boardElement.appendChild(cell);
        }
    }
}

function handleCellClick(event) {
    const row = event.target.dataset.row;
    const col = event.target.dataset.col;
    const playerChoice = document.querySelector(`input[name="player${currentPlayer}"]:checked`).value;

    if (!board[row][col]) {
        board[row][col] = playerChoice;
        event.target.textContent = playerChoice;
        if (!checkForSOS(row, col, playerChoice)) {
            switchPlayer();
        }
        updateTurn();
        updateScore();
    }
}

function checkForSOS(row, col, move) {
    let sosFound = false;
    row = parseInt(row);
    col = parseInt(col);

    if (move === 'S') {
        // Check for S-O-S horizontally, vertically, and diagonally
        for (let i = -1; i <= 1; i++) {
            for (let j = -1; j <= 1; j++) {
                if (i === 0 && j === 0) continue;
                if (checkDirection(row, col, i, j, 'O') && checkDirection(row, col, -i, -j, 'S')) {
                    sosFound = true;
                    scores[currentPlayer]++;
                }
            }
        }
    } else { // move === 'O'
        // Check for S-O-S with O in the middle
        for (let i = -1; i <= 1; i++) {
            for (let j = -1; j <= 1; j++) {
                if (i === 0 && j === 0) continue;
                if (checkDirection(row, col, i, j, 'S') && checkDirection(row, col, -i, -j, 'S')) {
                    sosFound = true;
                    scores[currentPlayer]++;
                }
            }
        }
    }
    return sosFound;
}

function checkDirection(row, col, dRow, dCol, expected) {
    const newRow = row + dRow;
    const newCol = col + dCol;
    return newRow >= 0 && newRow < boardSize && newCol >= 0 && newCol < boardSize && board[newRow][newCol] === expected;
}

function switchPlayer() {
    currentPlayer = currentPlayer === 1 ? 2 : 1;
}

function updateTurn() {
    turnElement.textContent = `Player ${currentPlayer}'s Turn`;
}

function updateScore() {
    scoreElement.textContent = `Score: P1: ${scores[1]} - P2: ${scores[2]}`;
}

newGameButton.addEventListener('click', () => {
    createBoard();
    currentPlayer = 1;
    scores = { 1: 0, 2: 0 };
    updateTurn();
    updateScore();
});

createBoard();
