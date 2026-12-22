# Click, Pass the Cent! (a React clicker game)

### Developer: [**Joseph P. Pasaoa**](https://github.com/joseph-p-pasaoa)

Click, Pass the Cent is an addictive clicker game built with the React framework. The goal of the game is to try to go over 100 with the highest score and in the fastest time.

The user has two buttons to interact with, the primary points increment button and a secondary augment which increases the value of the primary button's clicks at the cost of ten owned points.

Future features include a persistent scoreboard, time-randomized obstacles, and more interactive feedback.

**Play it:** [clickpassthecent.netlify.app](https://clickpassthecent.netlify.app/)

---

![Click, Pass the Cent screen capture](./readme/screencap.png)


## Project History

I wrote this game in 2019. In 2026 I updated its tooling: Create React App became Vite, React 16 became React 19, and Node 12 became Node 24. I also added tests and CI, and fixed two boost bugs. The game design, logic and styles are otherwise the originals.

The original code is at the [`original-2019`](https://github.com/joseph-p-pasaoa/click_pass_the_cent__React/tree/original-2019) tag.


## Technologies Used
+ React 19
+ Node.js 24
+ Vite and Vitest
+ JavaScript (ES2015+)
+ HTML5
+ CSS3

## Setup

+ To run **CLICK, PASS THE CENT** locally, use Node 24 or later and npm:
  ```
  $ npm install
  $ npm start
  ```
+ The app will be found in your browser at [http://localhost:11234/](http://localhost:11234/)
+ Run the tests with `npm test`

## Features

- Displays the current score to the user
- Clicking the primary button increments the user's score by one initially
- Clicking a secondary button the user can spend 10 collected points to increase the value of each primary button's click by +1
- A warning is displayed if the user clicks the augment button but doesn't have enough points to spend
- When the user earns at least 100 points, the game is ended and the victory screen is shown
- The game can be played again by pressing the new reset button

---

*This repo was created to continue work on **Click, Pass the Cent** from deployment onward. The original repo for this project can be found [here](https://github.com/joseph-p-pasaoa/lab02_react-states).*
