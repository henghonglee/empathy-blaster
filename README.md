# The Infinite Ascent

A fast-paced browser-based game designed for company roadshow booths to demonstrate human-robot collaboration through engaging gameplay.

## Game Overview

**The Infinite Ascent** is a 30-second rocket-themed shooter where players navigate a collaborative rocket, targeting "human innovation words" (+3 points) while avoiding "robotic barriers" (-2 points). The game speeds up in the final 7 seconds for increased excitement.

### Features
- **30-second gameplay rounds** with progressive difficulty
- **Touch and mouse support** for laptops and touchscreen displays
- **4-5 words on screen simultaneously** floating down over 3 seconds
- **Continuous laser shooting** with 0.5-second charge time
- **Instant feedback** on hits with visual and audio cues
- **Local leaderboard** with persistent storage
- **Final analysis screen** showing human innovation vs robotic barriers with correct/incorrect feedback
- **Responsive design** optimized for Chrome and Edge browsers

## How to Play

1. **Launch Game**: Click "🚀 Launch Game" from the intro screen
2. **Navigate Rocket**: Touch or click to move your collaborative rocket
3. **Target Wisely**:
   - Green human innovation words: +3 points
   - Red robotic barriers: -2 points
4. **Reach New Heights**: Survive 30 seconds as the ascent gets faster in the final 7 seconds!
5. **Enter Score**: After the ascent, enter your name/team name
6. **Analyze**: Review the final screen to see your collaborative performance

## Technical Implementation

### Files
- `index.html` - Main HTML structure with all game screens
- `styles.css` - CSS styling with Deep Carmine Pink (#FF3333) theme and Open Sans font
- `game.js` - Main game logic and mechanics
- `words.js` - Word bank with human innovation and robotic barrier words

### Key Mechanics
- **Word Spawning**: 4-5 words maximum on screen, respawning as they disappear
- **Shooting System**: Continuous laser with 0.5-second charge time, hits within 50px radius
- **Scoring**: Real-time updates with visual feedback
- **Timer**: Counts down from 30 seconds with speed increase at 7 seconds remaining
- **Leaderboard**: Local storage persistence, top 10 scores displayed

### Browser Compatibility
- **Primary**: Chrome & Edge (optimized)
- **Responsive**: Works on laptops and touchscreen displays
- **Touch Support**: Full touchscreen functionality with touch events

## Setup Instructions

1. **Download Files**: Ensure all files are in the same directory
2. **Open in Browser**: Open `index.html` in Chrome or Edge
3. **For Local Server** (recommended for full functionality):
   ```bash
   cd empathy-blaster-directory
   python3 -m http.server 8000
   # Then open http://localhost:8000 in your browser
   ```

## Customization

### Adding Audio
Replace the audio element sources in `index.html`:
```html
<audio id="background-music" src="audio/background.mp3" preload="auto"></audio>
<audio id="laser-sound" src="audio/laser.wav" preload="auto"></audio>
<audio id="hit-positive-sound" src="audio/hit-positive.wav" preload="auto"></audio>
<audio id="hit-negative-sound" src="audio/hit-negative.wav" preload="auto"></audio>
<audio id="mission-complete-sound" src="audio/mission-complete.wav" preload="auto"></audio>
```

### Modifying Word Bank
Edit `words.js` to add or modify empathy and trigger words:
```javascript
const WORD_BANK = {
    empathy: ["new", "words", "here"],
    trigger: ["more", "words", "here"]
};
```

### Changing Colors
Update the CSS custom properties in `styles.css`:
```css
:root {
    --carmine-pink: #A9203E;
    --black: #000000;
    /* ... other colors */
}
```

## Game Flow

1. **Intro Screen** → Instructions and game launch
2. **Gameplay** → 30 seconds of shooting words
3. **Game End** → Score display and name entry
4. **Leaderboard** → Top 10 scores with rank
5. **Feedback Screen** → Learning experience with word buckets
6. **Loop Back** → Return to intro after 10 seconds

## Winning Criteria

- **Prize Eligibility**: Score ≥10 points
- **Prize Claim**: Tell booth manager "I speak empathy"
- **Leaderboard**: Top scores displayed with names/teams

## For Event Staff

- **Reset Leaderboard**: Click "Reset Leaderboard (Staff Only)" button
- **Monitor Scores**: Check leaderboard for prize eligibility
- **Technical Issues**: Game runs entirely in browser, no internet required except for initial load

---

**Empathy Blaster** - Teaching empathy through engagement, one laser blast at a time! 🚀
