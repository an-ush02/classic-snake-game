# classic-snake-game
A modern pastel-themed Snake Game built with HTML, CSS, and JavaScript featuring score tracking, high-score storage, pause/resume functionality, and smooth gameplay.

# classic Snake Game

A modern and visually appealing Snake Game built using **HTML, CSS, and JavaScript**. Instead of the traditional retro design, this project uses a soft pastel color palette, smooth animations, and a clean user interface to create a more enjoyable gaming experience.

The objective is simple: control the snake, collect food, and grow as long as possible without colliding with the walls or yourself.

---

##  Features

* Beautiful pastel-themed user interface
* Smooth snake movement
* Dynamic score tracking
* High score saved using Local Storage
* Pause and Resume functionality
* Restart game button
* Increasing difficulty as the score grows
* Self-collision detection
* Wall collision detection
* Responsive game board
* Keyboard controls

---

## Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* Canvas API
* Local Storage

---

##  Controls

| Key   | Action         |
| ----- | -------------- |
| ↑     | Move Up        |
| ↓     | Move Down      |
| ←     | Move Left      |
| →     | Move Right     |
| Space | Pause / Resume |

---

##  How It Works

The game is rendered using the HTML Canvas element. The snake is represented as an array of objects, where each object stores the position of a snake segment.

Every few milliseconds:

1. The snake moves in the current direction.
2. Collision checks are performed.
3. Food collection is detected.
4. The game board is redrawn.
5. The score and speed are updated.

As the player collects food, the snake grows longer and the game speed gradually increases, making the gameplay more challenging.

---

##  Concepts Practiced

This project helped strengthen my understanding of:

* DOM Manipulation
* Event Handling
* Arrays and Objects
* JavaScript Functions
* Game Loops
* Collision Detection
* Canvas Drawing
* Local Storage
* State Management
* Responsive UI Design

---

##  Future Improvements

Some features planned for future versions include:

* Mobile touch controls
* Sound effects
* Multiple color themes
* Power-ups and special food items
* Obstacles and challenge mode
* Leaderboard system
* Animated game-over screen
* Difficulty selection

---

##  Preview

The game features a clean pastel design with a modern interface, score tracking, and smooth gameplay mechanics that make it more visually engaging than a traditional Snake Game.

---

##  Author

Developed as a frontend JavaScript project to practice game development concepts, DOM manipulation, and Canvas API while creating an enjoyable and visually appealing browser game.

