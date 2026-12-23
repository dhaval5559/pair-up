# Pair Up — Memory Matching Game (React.js + Next.js)

A simple and fun memory card game built with **React.js** and **Next.js**.  
Flip tiles, find matching pairs, and finish the game in fewer moves and less time.

**Live Website:** https://simple-game-flax.vercel.app

---

## 1. Project Overview

**Pair Up** is a browser-based memory game made for quick breaks.

### Game Goal
- Flip two tiles at a time
- Find matching symbol pairs
- Match all pairs to complete the board
- Try to win with **fewer moves** and **faster time**

### Highlights
- No sign-up
- No ads
- Simple and clean gameplay
- Works on desktop and mobile browsers

---

## 2. Features

- **Difficulty modes:** Easy / Normal / Hard
- **Move counter:** Tracks total moves
- **Timer:** Tracks game time (example: `0:00`)
- **Pairs counter:** Shows progress (example: `0/8`)
- **Best score:** Shows best result (`—` if none yet)
- **Restart button:** Start a new game anytime
- **Responsive UI:** Playable on mobile and desktop

---

## 3. Tech Stack

- **React.js** — UI components and game state
- **Next.js** — React framework (routing, build, optimization)
- **JavaScript** — Game logic
- **CSS** — Styling (or Tailwind/CSS Modules, depending on your project setup)
- **Vercel** — Deployment/hosting

---

## 4. Full Step-by-Step Guidance

## Step 1: Install Requirements

Install these on your computer:

1. **Node.js (LTS version)**  
   Download: https://nodejs.org
2. **npm** (comes with Node.js) or **yarn/pnpm**
3. **Code editor** (VS Code recommended)

Check installation:
```bash
node -v
npm -v
```

---

## Step 2: Create a Next.js + React Project

Open terminal and run:

```bash
npx create-next-app@latest pair-up-game
```

When prompted, you can choose options like:
- TypeScript: No (or Yes, your choice)
- ESLint: Yes
- Tailwind CSS: Optional
- `src/` directory: Optional
- App Router: Yes (recommended)

Then go into the project folder:
```bash
cd pair-up-game
```

---

## Step 3: Run the Project Locally

Start development server:
```bash
npm run dev
```

Open in browser:
```text
http://localhost:3000
```

Now your Next.js + React app is running.

---

## Step 4: Build the Game UI (React Components)

Create components for the game (example):
- `GameBoard` (tiles grid)
- `Tile` (single card/tile)
- `StatsBar` (moves, time, pairs, best)
- `DifficultySelector` (easy/normal/hard)
- `RestartButton`

Example component idea:
```jsx
// components/Tile.jsx
export default function Tile({ value, isFlipped, onClick }) {
  return (
    <button className="tile" onClick={onClick}>
      {isFlipped ? value : "?"}
    </button>
  );
}
```

---

## Step 5: Add Game Logic (React State)

Use React hooks like `useState` and `useEffect`.

### Main states you need
- `tiles` / `cards` array
- `flippedTiles` (currently opened tiles)
- `matchedPairs`
- `moves`
- `time`
- `isRunning`
- `difficulty`
- `bestScore`

### Basic logic flow
1. Create/shuffle tile pairs based on difficulty.
2. On tile click:
   - flip tile
   - store first and second tile
3. If two tiles are flipped:
   - increase `moves`
   - compare symbols
4. If match:
   - keep them open
   - increase matched pairs
5. If not match:
   - hide them again after a short delay
6. When all pairs matched:
   - stop timer
   - check/save best score

---

## Step 6: Add Timer

Use `useEffect` to run timer when game starts:

```jsx
useEffect(() => {
  if (!isRunning) return;

  const interval = setInterval(() => {
    setTime((prev) => prev + 1);
  }, 1000);

  return () => clearInterval(interval);
}, [isRunning]);
```

Format seconds to `mm:ss` for display.

---

## Step 7: Add Difficulty Levels

Set board size/pair count based on difficulty.

Example:
- **Easy** = 8 pairs
- **Normal** = 10 pairs
- **Hard** = 12 pairs

When difficulty changes:
- reset board
- reset moves/time
- shuffle new tiles

---

## Step 8: Add Restart and Best Score

### Restart button
On click:
- reset moves to `0`
- reset timer to `0:00`
- reset matched pairs
- reshuffle tiles

### Best score (optional but recommended)
Save best result in browser `localStorage`:
- best time
- or best moves (or both)

Example:
```js
localStorage.setItem("pairup-best", JSON.stringify(bestData));
```

---

## Step 9: Style the UI

Make the game clean and mobile-friendly:
- Grid layout for tiles
- Flip animation
- Clear stats row (Moves, Time, Pairs, Best)
- Buttons for Easy/Normal/Hard and Restart
- Responsive design for small screens

---

## Step 10: Test the Game

Test all cases:
- Tile flips correctly
- Only 2 tiles can be compared at a time
- Matching pairs stay open
- Non-matching pairs close
- Moves increase correctly
- Timer starts/stops correctly
- Restart works
- Difficulty switching works
- Mobile tap works

---

## Step 11: Build for Production

Create production build:
```bash
npm run build
```

Run production build locally:
```bash
npm run start
```

---

## Step 12: Deploy on Vercel (Next.js)

### Method A: Deploy with Vercel Dashboard (Easy)
1. Push your project to GitHub.
2. Go to https://vercel.com and login.
3. Click **Add New Project**.
4. Import your GitHub repository.
5. Vercel auto-detects **Next.js**.
6. Click **Deploy**.
7. Your site goes live (example: `https://simple-game-flax.vercel.app`).

### Method B: Deploy with Vercel CLI
```bash
npm i -g vercel
vercel
```

---

## 5. How to Play (User Guide)

1. **Flip**  
   Tap/click any tile to reveal its symbol.

2. **Match**  
   Flip a second tile.
   - Same symbol = pair stays open
   - Different symbol = remember and try again

3. **Clear the Board**  
   Match all pairs to finish the game.

### Win Tip
Try to complete the game in:
- fewer **moves**
- less **time**

---

## 6. Project Folder Structure (Example for Next.js)

```text
pair-up-game/
├─ app/                  # Next.js App Router pages/layout
│  ├─ page.js            # Main game page
│  └─ layout.js
├─ components/           # React components
│  ├─ GameBoard.jsx
│  ├─ Tile.jsx
│  └─ StatsBar.jsx
├─ public/               # Images/icons
├─ styles/               # CSS files
├─ package.json
└─ README.md
```

> Note: Your actual folder names may be slightly different depending on your setup.

---

## 7. Scripts (Common Next.js Commands)

```bash
npm run dev     # Start development server
npm run build   # Create production build
npm run start   # Run production server
npm run lint    # Check code issues
```

---

## 8. Future Improvements (Optional)

- Add flip/match sound effects
- Add card flip animations
- Save best score per difficulty
- Add leaderboard
- Add dark/light mode
- Add confetti/win popup

---

## 9. Credits

**Pair Up** — A tiny memory game for a quick break.  
Built with **React.js + Next.js** and deployed on **Vercel**.

Live URL: https://simple-game-flax.vercel.app
