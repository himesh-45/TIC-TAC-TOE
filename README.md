# 🎮 Tic Tac Toe

A modern, neon-styled **Tic Tac Toe game** built with **HTML, CSS, and JavaScript**.  
Play as **X** or **O**, track wins and draws, and enjoy smooth animations with a glowing cyberpunk aesthetic.

---

## ✨ Features
- 🏆 **Scoreboard**: Tracks X wins, O wins, and draws.
- 🎨 **Stylish UI**: Neon glow effects, animated winner cells, and responsive design.
- 🔄 **Reset Button**: Start a new game without losing scores.
- ⚡ **Interactive Gameplay**: Click-to-play with instant feedback.
- 📱 **Responsive Layout**: Works across desktop and mobile devices.

---

## 🚀 Getting Started
1. Clone or download this repository.
2. Open `index.html` in your browser.
3. Play Tic Tac Toe with a friend!

---

## 🛠️ How It Works
- The board is represented as a 9-element array.
- Players alternate turns (`X` → `O`).
- After each move:
  - The game checks for a **winner** (rows, columns, diagonals).
  - If no winner and the board is full → **Draw**.
- Scores update automatically.
- The **New Game** button resets the board but keeps scores.

---

## 🎨 Customization
You can tweak the theme by editing CSS variables in `style.css`:

```css
:root {
  --bg: #0a0a0f;       /* Background color */
  --x-color: #ff4d6d;  /* X player color */
  --o-color: #4dffb4;  /* O player color */
  --text: #e8e8f0;     /* Text color */
}

