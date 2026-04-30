# 🎮 Tic Tac Toe Game

A simple and interactive Tic Tac Toe game built using **HTML, CSS, and JavaScript**. This project includes win/draw detection and sound effects for better user experience.

---

## 🚀 Features

* 🧠 Two-player game (X vs O)
* 🎯 Win and Draw detection logic
* 🔊 Sound effects on Win & Draw
* 🔄 Restart / Reset functionality
* 🎨 Clean and responsive UI

---

## 📁 Project Structure

```
tic-tac-toe/
│
├── tic-tac-toe.html   # Main HTML file
├── style.css          # Styling file
├── script.js          # Game logic
│
├── sound/             # Sound effects
│   ├── win.mp3
│   └── draw.mp3
│
├── image/             # Images (optional)
│   └── ttt.png
│
└── README.md          # Project documentation
```

---

## 🛠️ How to Run

1. Download or clone this repository
2. Open the project folder
3. Run `tic-tac-toe.html` in your browser

---

## 🔊 Sound Setup

Make sure sound files are placed inside the `sound` folder:

* `win.mp3`
* `draw.mp3`

In `script.js`:

```javascript
const winSound = new Audio("./sound/win.mp3");
const drawSound = new Audio("./sound/draw.mp3");
```

---

## 🎮 Game Logic (Basic)

* Players take turns clicking on boxes
* After each move, game checks:

  * If someone won → play win sound
  * If all boxes filled → play draw sound

---

## ⚠️ Important Notes

* Sound works only after user interaction (browser policy)
* File paths must be correct
* Use short sound effects (1–3 seconds recommended)

---

## 💡 Future Improvements

* 🤖 Add AI (Single Player mode)
* 🌐 Online multiplayer
* 📱 Mobile optimization
* 🎨 Advanced UI animations

---

## 👨‍💻 Author

Created by **Gautam Vaishnav**

---

## Deploy on GitHub Page
https://gautam-vaishnav016.github.io/Tic-Tac-Toe-Game/

---

## ⭐ website preview📸
![Game Screenshot](./image/screenshot.png)



