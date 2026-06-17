/* ──────────────────────────────────────────
   CONFIG
────────────────────────────────────────── */
const SYMBOLS = ["X", "O", "T"];
const SYMBOL_COLORS = ["x-mark", "o-mark", "t-mark"];

const WINNING_PATTERNS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],  // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8],  // cols
  [0, 4, 8], [2, 4, 6]               // diagonals
];

const STRIKE_COORDS = [
  [5, 16.5, 95, 16.5],  // row 0
  [5, 50,   95, 50],    // row 1
  [5, 83.5, 95, 83.5],  // row 2
  [16.5, 5, 16.5, 95],  // col 0
  [50,   5, 50,   95],  // col 1
  [83.5, 5, 83.5, 95],  // col 2
  [5,    5, 95,   95],  // diagonal \
  [95,   5,  5,   95],  // diagonal /
];

/* ──────────────────────────────────────────
   STATE
────────────────────────────────────────── */
let players      = [];
let numPlayers   = 2;
let currentIdx   = 0;
let board        = Array(9).fill("");
let gameOver     = false;
let cells        = [];
let highScores   = {};
let isComputerMode = false;
let difficulty   = "hard";
const COMPUTER_PLAYER_IDX = 1; // Computer is always player 2 (symbol O)

/* ──────────────────────────────────────────
   DOM REFERENCES
────────────────────────────────────────── */
const setupPopup   = document.getElementById("setup-popup");
const nameFields   = document.getElementById("name-fields");
const startBtn     = document.getElementById("start-btn");
const countBtns    = document.querySelectorAll(".count-btn");
const modeBtns     = document.querySelectorAll(".mode-btn");
const diffBtns     = document.querySelectorAll(".diff-btn");
const modeSection  = document.getElementById("mode-section");
const diffSection  = document.getElementById("difficulty-section");
const scoreboardEl = document.getElementById("scoreboard");
const gridEl       = document.getElementById("grid");
const strikeLine   = document.getElementById("strike-line");
const resultPopup  = document.getElementById("result-popup");
const msgEl        = document.getElementById("message");
const newGameBtn   = document.getElementById("new-game");
const restartBtn   = document.getElementById("restart");
const homeBtn      = document.getElementById("home-btn");
const turnLabel    = document.getElementById("turn-label");

/* ──────────────────────────────────────────
   SETUP — Player Count
────────────────────────────────────────── */
countBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    countBtns.forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    numPlayers = parseInt(btn.dataset.count);

    // CPU mode only available for 2 players
    if (numPlayers === 3) {
      isComputerMode = false;
      modeSection.style.display = "none";
      diffSection.style.display = "none";
      modeBtns.forEach(b => b.classList.remove("selected"));
      modeBtns[0].classList.add("selected"); // reset to Human
    } else {
      modeSection.style.display = "";
    }
    renderNameFields();
  });
});

/* ──────────────────────────────────────────
   SETUP — Game Mode (Human vs CPU)
────────────────────────────────────────── */
modeBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    modeBtns.forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    isComputerMode = btn.dataset.mode === "computer";
    diffSection.style.display = isComputerMode ? "" : "none";
    renderNameFields();
  });
});

/* ──────────────────────────────────────────
   SETUP — Difficulty
────────────────────────────────────────── */
diffBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    diffBtns.forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    difficulty = btn.dataset.diff;
  });
});

/* ──────────────────────────────────────────
   SETUP — Name Fields
────────────────────────────────────────── */
function renderNameFields() {
  nameFields.innerHTML = "";
  const defaults = ["Alice", "Bob", "Carol"];

  for (let i = 0; i < numPlayers; i++) {
    const isCPU = isComputerMode && i === COMPUTER_PLAYER_IDX;
    const row = document.createElement("div");
    row.className = "name-row";
    row.innerHTML = `
      <label>${SYMBOLS[i]}</label>
      <input
        type="text"
        id="pname-${i}"
        placeholder="${isCPU ? "Computer" : defaults[i]}"
        maxlength="14"
        ${isCPU ? 'disabled value="Computer" class="computer-input"' : ""}
      />
    `;
    nameFields.appendChild(row);
  }
}

// Render on page load
renderNameFields();

/* ──────────────────────────────────────────
   SETUP — Start Button
────────────────────────────────────────── */
startBtn.addEventListener("click", () => {
  players = [];
  for (let i = 0; i < numPlayers; i++) {
    const isCPU = isComputerMode && i === COMPUTER_PLAYER_IDX;
    const input = document.getElementById(`pname-${i}`);
    const name  = isCPU ? "Computer " : (input.value.trim() || `Player ${i + 1}`);
    players.push({
      name,
      symbol:    SYMBOLS[i],
      score:     0,
      highScore: highScores[name] || 0,
      isComputer: isCPU
    });
  }
  setupPopup.classList.add("hide");
  buildScoreboard();
  resetRound();
});

/* ──────────────────────────────────────────
   SCOREBOARD
────────────────────────────────────────── */
function buildScoreboard() {
  scoreboardEl.innerHTML = "";
  players.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "score-card";
    card.id = `card-${i}`;
    card.innerHTML = `
      <div class="player-sym">${p.symbol}</div>
      <div class="player-name">${p.name}</div>
      <div class="player-score" id="score-val-${i}">0</div>
      <div class="highscore-badge" id="hs-badge-${i}">🏆 Best: ${p.highScore}</div>
    `;
    scoreboardEl.appendChild(card);
  });
  highlightTurn();
}

function updateScoreboard() {
  players.forEach((p, i) => {
    document.getElementById(`score-val-${i}`).textContent = p.score;
    const hsBadge = document.getElementById(`hs-badge-${i}`);
    if (p.score > 0 && p.score >= p.highScore) {
      p.highScore = p.score;
      highScores[p.name] = p.score;
      hsBadge.textContent = `🏆 Best: ${p.highScore}`;
      document.getElementById(`card-${i}`).classList.add("has-high");
    }
  });
  highlightTurn();
}

function highlightTurn() {
  players.forEach((_, i) => {
    const card = document.getElementById(`card-${i}`);
    if (card) card.classList.toggle("active-turn", i === currentIdx && !gameOver);
  });
  if (!gameOver) {
    const p = players[currentIdx];
    if (p) {
      turnLabel.textContent = p.isComputer
        ? ` Computer is thinking…`
        : `${p.name}'s turn  [${p.symbol}]`;
    }
  }
}

/* ──────────────────────────────────────────
   GRID
────────────────────────────────────────── */
function buildGrid() {
  gridEl.innerHTML = "";
  cells = [];
  for (let i = 0; i < 9; i++) {
    const btn = document.createElement("button");
    btn.className = "button-option";
    btn.addEventListener("click", () => handleClick(i));
    gridEl.appendChild(btn);
    cells.push(btn);
  }
}

// Prevent human clicks while computer is thinking
function setGridInteractive(enabled) {
  cells.forEach(btn => {
    if (!btn.disabled) btn.style.pointerEvents = enabled ? "" : "none";
  });
}

function handleClick(idx) {
  if (gameOver || board[idx] !== "") return;

  const p = players[currentIdx];
  board[idx] = p.symbol;
  cells[idx].textContent = p.symbol;
  cells[idx].classList.add(SYMBOL_COLORS[currentIdx]);
  cells[idx].disabled = true;

  const winIdx = checkWin();
  if (winIdx !== -1) {
    showStrike(winIdx);
    setTimeout(() => {
      gameOver = true;
      p.score++;
      updateScoreboard();
      msgEl.innerHTML = p.isComputer
        ? `<br>Computer Wins!`
        : `<br>${p.name} Wins!`;
      resultPopup.classList.remove("hide");
      turnLabel.textContent = "";
    }, 500);
    return;
  }

  if (board.every(c => c !== "")) {
    gameOver = true;
    msgEl.innerHTML = `<br>It's a Draw!`;
    resultPopup.classList.remove("hide");
    turnLabel.textContent = "";
    return;
  }

  currentIdx = (currentIdx + 1) % players.length;
  highlightTurn();

  // If next player is the computer, schedule its move
  if (!gameOver && players[currentIdx]?.isComputer) {
    setGridInteractive(false);
    scheduleComputerMove();
  }
}

/* ──────────────────────────────────────────
   AI — Computer Player
────────────────────────────────────────── */
function scheduleComputerMove() {
  // Slight delay so it feels like "thinking"
  const delay = difficulty === "easy" ? 450 : 750;
  setTimeout(() => {
    if (gameOver) return;
    const idx = difficulty === "easy" ? getRandomMove() : getBestMove();
    setGridInteractive(true);
    handleClick(idx);
  }, delay);
}

// Easy: pick a random empty cell
function getRandomMove() {
  const empty = [];
  board.forEach((v, i) => { if (v === "") empty.push(i); });
  return empty[Math.floor(Math.random() * empty.length)];
}

// Hard: Minimax algorithm (unbeatable)
function getBestMove() {
  const aiSym  = players[COMPUTER_PLAYER_IDX].symbol; // "O"
  const humSym = players[0].symbol;                   // "X"
  let bestVal  = -Infinity;
  let bestMove = -1;

  for (let i = 0; i < 9; i++) {
    if (board[i] === "") {
      board[i] = aiSym;
      const val = minimax(board, 0, false, aiSym, humSym);
      board[i] = "";
      if (val > bestVal) {
        bestVal  = val;
        bestMove = i;
      }
    }
  }
  return bestMove;
}

function minimax(b, depth, isMaximizing, aiSym, humSym) {
  const winner = getWinnerFromBoard(b);
  if (winner === aiSym)  return 10 - depth; // AI wins — prefer sooner
  if (winner === humSym) return depth - 10; // Human wins — prefer later
  if (b.every(c => c !== "")) return 0;      // Draw

  if (isMaximizing) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (b[i] === "") {
        b[i] = aiSym;
        best = Math.max(best, minimax(b, depth + 1, false, aiSym, humSym));
        b[i] = "";
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (b[i] === "") {
        b[i] = humSym;
        best = Math.min(best, minimax(b, depth + 1, true, aiSym, humSym));
        b[i] = "";
      }
    }
    return best;
  }
}

// Check winner on any board array (used by minimax)
function getWinnerFromBoard(b) {
  for (const [a, bk, c] of WINNING_PATTERNS) {
    if (b[a] && b[a] === b[bk] && b[bk] === b[c]) return b[a];
  }
  return null;
}

/* ──────────────────────────────────────────
   WIN CHECK (uses global board)
────────────────────────────────────────── */
function checkWin() {
  for (let pi = 0; pi < WINNING_PATTERNS.length; pi++) {
    const [a, b, c] = WINNING_PATTERNS[pi];
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      return pi;
    }
  }
  return -1;
}

/* ──────────────────────────────────────────
   STRIKE LINE ANIMATION
────────────────────────────────────────── */
function showStrike(patternIdx) {
  const [x1, y1, x2, y2] = STRIKE_COORDS[patternIdx];
  strikeLine.setAttribute("x1", x1);
  strikeLine.setAttribute("y1", y1);
  strikeLine.setAttribute("x2", x2);
  strikeLine.setAttribute("y2", y2);

  const svg = document.getElementById("strike-svg");
  const gw  = svg.clientWidth;
  const gh  = svg.clientHeight;
  const dx  = ((x2 - x1) / 100) * gw;
  const dy  = ((y2 - y1) / 100) * gh;
  const len = Math.sqrt(dx * dx + dy * dy) + 10;

  strikeLine.setAttribute("stroke-dasharray", len);
  strikeLine.setAttribute("stroke-dashoffset", len);

  strikeLine.getBoundingClientRect(); // force reflow
  strikeLine.classList.add("animate");
}

function resetStrike() {
  strikeLine.classList.remove("animate");
  strikeLine.setAttribute("stroke-dashoffset", 400);
  strikeLine.setAttribute("x1", 0);
  strikeLine.setAttribute("y1", 0);
  strikeLine.setAttribute("x2", 0);
  strikeLine.setAttribute("y2", 0);
}

/* ──────────────────────────────────────────
   RESET ROUND
────────────────────────────────────────── */
function resetRound() {
  board      = Array(9).fill("");
  gameOver   = false;
  currentIdx = 0;
  buildGrid();
  resetStrike();
  resultPopup.classList.add("hide");
  highlightTurn();

  // Edge case: if somehow computer goes first
  if (!gameOver && players[currentIdx]?.isComputer) {
    setGridInteractive(false);
    scheduleComputerMove();
  }
}

newGameBtn.addEventListener("click", resetRound);
restartBtn.addEventListener("click", resetRound);
homeBtn.addEventListener("click", goHome);

/* ──────────────────────────────────────────
   GO HOME — back to setup screen
────────────────────────────────────────── */
function goHome() {
  // Stop any in-progress game
  gameOver = true;
  players  = [];
  board    = Array(9).fill("");
  currentIdx = 0;

  // Clear UI
  gridEl.innerHTML        = "";
  scoreboardEl.innerHTML  = "";
  turnLabel.textContent   = "— — —";
  resultPopup.classList.add("hide");
  resetStrike();

  // Reset mode buttons to defaults
  modeBtns.forEach(b => b.classList.remove("selected"));
  modeBtns[0].classList.add("selected");
  isComputerMode = false;
  diffSection.style.display = "none";
  modeSection.style.display = "";

  // Reset player count to 2
  numPlayers = 2;
  countBtns.forEach(b => b.classList.remove("selected"));
  countBtns[0].classList.add("selected");

  // Re-render name fields and show setup
  renderNameFields();
  setupPopup.classList.remove("hide");
}