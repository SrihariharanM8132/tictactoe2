# ✦ Tic Tac Toe

A feature-rich, browser-based Tic Tac Toe game built with pure **HTML**, **CSS**, and **JavaScript** — no frameworks, no libraries, no build tools.

Play it instantly by just opening `index.html` in any browser.

---

## Features

| Feature | Details |
|---|---|
| **2 or 3 Player Mode** | Play locally with a friend or up to 3 players on the same device |
| **Person vs Bot** | Play against a computer opponent |
| **Easy Difficulty** | Bot picks a random empty cell |
| **Hard Difficulty** | Bot uses the **Minimax algorithm** — plays perfectly and never loses |
| **Live Scoreboard** | Tracks each player's score across multiple rounds |
| **High Score Badge** | Remembers each player's personal best score per session |
| **Win Strike Animation** | Animated line drawn through the winning row/column/diagonal |
| **Win & Draw Popups** | Full-screen result screen with a "Next Round" button |
| **Restart Round** | Reset the board while keeping scores intact |
| **Home Button** | Return to the setup screen mid-game to change players or mode |
| **Responsive Design** | Scales cleanly on mobile, tablet, and desktop |
| **Glassmorphism UI** | Purple gradient theme with frosted-glass cards |

---

## 🗂️ Project Structure

```
Tic TacToe/
│
├── index.html   ← Game layout and all UI elements
├── style.css    ← All styles, animations, and responsive design
├── script.js    ← Game logic, AI engine, state management
└── README.md    ← This file
```

---

## How to Run

No installation required.

```
1. Download or clone this repository
2. Open index.html in any modern browser (Chrome, Firefox, Edge, Safari)
3. That's it — the game starts immediately!
```

> **Tip:** You can also drag and drop `index.html` directly into your browser window.

---

## How to Play

### Step 1 — Game Setup Screen
When you open the game, a **Setup Screen** appears with the following options:

**How many players?**
- `2 Players` — Two players take turns (X and O)
- `3 Players` — Three players take turns (X, O, and T)

**Game Mode?** *(only for 2 Players)*
- `Person A vs Person B` — Two humans play against each other
- `Person vs Bot` — One human plays against the computer

**CPU Difficulty?** *(only for Person vs Bot)*
- `Easy` — The computer picks a random available cell
- `Hard` — The computer uses the Minimax algorithm and plays optimally

**Player Names**
- Enter a custom name for each player (up to 14 characters)
- In Bot mode, the computer's name field is locked as "Computer"

Click **START GAME** to begin.

---

### Step 2 — Playing the Game

- The current player's **score card glows yellow** to show whose turn it is
- The **turn label** below the scoreboard shows the player's name and symbol
- Click any empty cell to place your symbol (X, O, or T)
- In Bot mode, the grid is **temporarily locked** while the computer is thinking

### Step 3 — Winning & Drawing

- Get **3 of your symbols in a row** (horizontally, vertically, or diagonally) to win
- An **animated strike line** draws through the winning combination
- A full-screen **result popup** announces the winner or a draw
- Click **▶ Next Round** to play again with the same players and scores

---

## Minimax AI Explained (Hard Mode)

The Hard difficulty uses the **Minimax algorithm** — a recursive decision-making algorithm used in game theory.

### How it works:
1. The AI simulates every possible future move on the board
2. It assigns a **score** to each outcome:
   - AI wins → `+10` (minus depth, so it prefers faster wins)
   - Human wins → `-10` (plus depth, so it delays losses as long as possible)
   - Draw → `0`
3. The AI picks the move with the **highest score** for itself
4. Since the AI explores every possibility, it **never makes a mistake**

> On Hard mode, the best outcome a human can achieve is a **draw** — the bot cannot be beaten.

---

## 🔘 Buttons Reference

| Button | Location | What it does |
|---|---|---|
| **START GAME** | Setup screen | Starts the game with chosen settings |
| **Home** | During gameplay | Stops the game and returns to the setup screen |
| **Restart Round** | During gameplay | Resets the board; scores are kept |
| **▶ Next Round** | Result popup | Starts a new round with the same players |

---

##  Design & Tech

| Layer | Technology |
|---|---|
| Structure | HTML5 |
| Styling | Vanilla CSS (custom properties, flexbox, SVG animations) |
| Logic | Vanilla JavaScript (ES6+) |
| Font | [Raleway](https://fonts.google.com/specimen/Raleway) via Google Fonts |
| AI | Minimax algorithm (recursive, no external library) |

### CSS Highlights
- **CSS custom properties** (`--cell-size`, `--gap`, `--grid-size`) for responsive scaling
- **`clamp()`** for fluid font sizes across all screen sizes
- **`backdrop-filter: blur()`** for the glassmorphism scoreboard cards
- **SVG stroke-dashoffset animation** for the win strike line effect

## Deploying to Vercel (Free Hosting)
Because this is a pure static site (no server needed), deploying to Vercel is free and takes under 2 minutes.
### Option A — Deploy via GitHub (Recommended)
1. Create a free account at https://github.com
2. Create a new repository called "tic-tac-toe"
3. Upload index.html, style.css, and script.js to the repo
4. Go to https://vercel.com and sign up (free)
5. Click "Add New Project" → Import your GitHub repository
6. Click "Deploy" — no settings to change
7. Your game is live at: https://tic-tac-toe-yourname.vercel.app

### Option B — Deploy by Drag & Drop
1. Go to https://vercel.com and sign up (free)
2. On the dashboard, drag your project folder into the browser
3. Vercel auto-detects it as a static site and deploys instantly

After deploying, share the Vercel URL with anyone — they can play in their browser with no installation.


## Possible Future Improvements

- [ ] **Sound effects** — move clicks, win cheer, draw buzz
- [ ] **Score persistence** — save scores to `localStorage` so they survive page refresh
- [ ] **Online multiplayer** — play against someone on a different device using Firebase Realtime Database (still pure JS, no backend needed)
- [ ] **Animations** — cell pop-in animation when placing a symbol
- [ ] **Themes** — light mode or alternate color schemes

---

##  Author

Built as a personal project to learn and practise **HTML**, **CSS**, and **JavaScript** from scratch.

---

## License

This project is open source and free to use for learning and personal projects.
