const cells = document.querySelectorAll('.cell');
const statusEl = document.getElementById('status');
const scoreX = document.getElementById('score-x');
const scoreO = document.getElementById('score-o');
const scoreD = document.getElementById('score-d');
const btnReset = document.getElementById('btn-reset');

const WINS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

let board = Array(9).fill('');
let current = 'X';
let gameOver = false;
let scores = { X: 0, O: 0, D: 0 };

function setStatus(msg, cls) {
  statusEl.textContent = msg;
  statusEl.className = 'status ' + cls;
}

function getWinner() {
  for (const [a, b, c] of WINS) {
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      return [a, b, c];
    }
  }
  return null;
}

function updateScores() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
  scoreD.textContent = scores.D;
}

cells.forEach(cell => {
  cell.addEventListener('click', () => {
    const i = +cell.dataset.i;
    if (gameOver || board[i]) return;

    // Place mark
    board[i] = current;
    cell.textContent = current;
    cell.classList.add('taken', current.toLowerCase());

    // Check winner
    const winLine = getWinner();
    if (winLine) {
      winLine.forEach(idx => cells[idx].classList.add('win-cell'));
      setStatus(`${current} Wins! 🎉`, 'winner');
      scores[current]++;
      updateScores();
      gameOver = true;
      return;
    }

    // Check draw
    if (board.every(v => v)) {
      setStatus("It's a Draw!", 'winner');
      scores.D++;
      updateScores();
      gameOver = true;
      return;
    }

    // Switch player
    current = current === 'X' ? 'O' : 'X';
    setStatus(`${current}'s Turn`, current === 'X' ? 'x-turn' : 'o-turn');
  });
});

btnReset.addEventListener('click', () => {
  board = Array(9).fill('');
  current = 'X';
  gameOver = false;
  cells.forEach(c => {
    c.textContent = '';
    c.className = 'cell';
  });
  setStatus("X's Turn", 'x-turn');
});