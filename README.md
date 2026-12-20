<div align="center">
 
# Friends Trivia Battle
 
A two-player trivia game for fans of the TV show *Friends*. Take turns answering questions, use power-ups, and play for the apartment.
 
**[Play it here](https://promy251.github.io/friends-trivia-battle/)**
 
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
 
</div>
 
---
 
## Screenshots
 
| Start screen | Question | Results |
|---|---|---|
| <img src="screenshots/start.png" width="260"> | <img src="screenshots/question.png" width="260"> | <img src="screenshots/results.png" width="260"> |
 
---
 
## Features
 
### Gameplay
- Two players take turns on the same screen, and both always get the same number of turns
- 36 questions in 4 categories: The Gang, Places & Things, Love & Dating, Jobs & Family
- Three difficulty levels worth different points: Easy (1), Medium (2) and Unagi (3)
- Countdown timer with a shrinking bar, and bonus points for fast correct answers
- Two power-ups per player: 50/50, which removes two wrong answers, and PIVOT!, which swaps the question
 
### Look and feel
- Sound effects made with the Web Audio API, with a mute button that remembers your choice
- 3-2-1-GO countdown, confetti and a winner screen at the end
- Works on phones and desktops, and respects the "reduce motion" accessibility setting
 
---
 
## Built with
 
| Area | Technology |
|---|---|
| Framework | React with Vite |
| Routing | React Router (HashRouter for GitHub Pages) |
| Styling | CSS with custom animations and variables |
| Effects | canvas-confetti, Web Audio API |
| Hosting | GitHub Pages |
 
---
 
## Running locally
 
```bash
git clone https://github.com/Promy251/friends-trivia-battle.git
cd friends-trivia-battle
npm install
npm run dev
```
 
---
 
## Planned
 
- Google sign-in with Firebase Authentication
- Online multiplayer rooms with join codes
- A global leaderboard
- Automated tests
 
---
 
## Author
 
**Tasnia Haque Promy**
[GitHub](https://github.com/Promy251) · [LinkedIn](https://www.linkedin.com/in/tasnia-promy-2295b2418) · [Website](https://promy251.github.io)
 
*Fan project, not affiliated with the show or its owners.*
 
