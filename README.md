🎮 Tic Tac Toe — Interactive Web Game

A fully interactive Tic Tac Toe game built using Vanilla JavaScript, focusing on clean architecture, state management, and scalable game logic.

This project demonstrates structured thinking, separation of concerns, and modern ES6+ features in a real-world mini application.


📌 Project Purpose

This project was built from scratch to practice:

DOM manipulation

Game state management

Clean code principles

Data-driven logic implementation

ES6+ modern JavaScript features

The main goal was not just to make the game work, but to structure it in a readable, maintainable, and scalable way.

🧠 Core Concepts Applied
1️⃣ State Management

The game handles three states:

Running

Winner

Draw

Two main state variables control the flow:

isXTurn

gameOver

2️⃣ Data-Driven Winner Detection

Instead of writing multiple repetitive conditions, the winning logic is driven by a predefined combinations array:

const winningCombos = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

The game iterates through these combinations using for...of, making the logic:

Cleaner

Scalable

Easier to maintain

3️⃣ Modern JavaScript Features Used

for...of

Array Destructuring

Spread Operator

Arrow Functions

DOM Query Optimization

Boolean State Toggling

✨ Features

Dynamic player turn switching (X / O)

Winner detection with visual feedback

Confetti animation on win

Sound effect on victory

Draw detection

Reset functionality

Clean UI layout using CSS Grid

Responsive and centered layout

🗂 Project Structure
Tic-Tac-Toe/
│
├── index.html
├── style.css
├── main.js
├── win.mp3
└── README.md
🛠 Technologies

HTML5

CSS3 (Grid + Variables)

JavaScript (ES6+)

No frameworks — pure JavaScript implementation.

💡 What This Project Demonstrates

Logical problem solving

Refactoring repetitive logic into scalable structures

Clean and readable code practices

Understanding of loop variations (for, for...of, for...in)

UI interaction without external frameworks

📈 Possible Future Enhancements

Score tracking system

AI opponent (Minimax algorithm)

Difficulty levels

Local storage score persistence

Game mode selection (Player vs Player / Player vs AI)

👩‍💻 Author

Nada Ashraf Ahmed
Front-End Developer