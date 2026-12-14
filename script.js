const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const playAgainBtn = document.getElementById("play-again");
const scoreEls = {
  X: document.getElementById("score-x"),
  O: document.getElementById("score-o"),
  draw: document.getElementById("score-draw"),
};

const scores = { X: 0, O: 0, draw: 0 };
let board, current, over, starter = "X";

const cells = Array.from({ length: 9 }, (_, i) => {
  const btn = document.createElement("button");
  btn.className = "cell";
  btn.type = "button";
  btn.addEventListener("click", () => play(i));
  boardEl.appendChild(btn);
  return btn;
});

function markHTML(player) {
  return `<span class="mark mark-${player.toLowerCase()}">${player}</span>`;
}

function setStatus(html, done = false) {
  statusEl.innerHTML = html;
  statusEl.classList.toggle("done", done);
}

function findWinner() {
  for (const line of LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line };
    }
  }
  return null;
}

function play(i) {
  if (over || board[i]) return;

  board[i] = current;
  const cell = cells[i];
  cell.innerHTML = `<span>${current}</span>`;
  cell.classList.add(current.toLowerCase());
  cell.disabled = true;
  cell.setAttribute("aria-label", `${labelFor(i)}: ${current}`);

  const win = findWinner();
  if (win) {
    over = true;
    win.line.forEach((idx) => cells[idx].classList.add("win"));
    boardEl.classList.add("over");
    cells.forEach((c) => (c.disabled = true));
    scores[win.player]++;
    setStatus(`${markHTML(win.player)} wins!`, true);
  } else if (board.every(Boolean)) {
    over = true;
    boardEl.classList.add("over");
    scores.draw++;
    setStatus("It's a draw", true);
  } else {
    current = current === "X" ? "O" : "X";
    setStatus(`${markHTML(current)} to play`);
  }
  updateScores();
}

function labelFor(i) {
  const rows = ["Top", "Middle", "Bottom"];
  const cols = ["left", "center", "right"];
  return `${rows[Math.floor(i / 3)]} ${cols[i % 3]}`;
}

function updateScores() {
  scoreEls.X.textContent = scores.X;
  scoreEls.O.textContent = scores.O;
  scoreEls.draw.textContent = scores.draw;
}

function reset() {
  board = Array(9).fill(null);
  current = starter;
  starter = starter === "X" ? "O" : "X"; // alternate who goes first each round
  over = false;
  boardEl.classList.remove("over");
  cells.forEach((cell, i) => {
    cell.innerHTML = "";
    cell.className = "cell";
    cell.disabled = false;
    cell.setAttribute("aria-label", `${labelFor(i)}: empty`);
  });
  setStatus(`${markHTML(current)} to play`);
}

playAgainBtn.addEventListener("click", reset);
reset();
