**# Product Requirements Document (PRD) – Wizard War: Not Fake**

**Version:** 1.0  
**Date:** February 18, 2026  
**Product Name:** Wizard War: Not Fake  
**Platform:** 100% browser-based (Vue.js 3 single-page web app – no downloads, no install, playable instantly on desktop/mobile via URL)  
**Genre:** Endless auto-shooter runner (fantasy-themed)  
**Target Devices:** Mobile-first (touch swipe), also keyboard/mouse on desktop  
**Status:** Requirements ready for development  

---

### 1. Overview / Vision

Wizard War: Not Fake is the fantasy wizard version of the viral “army runner” style made famous by Real War: Not Fake (the game that finally delivered what the fake ads promised).

**Core fantasy twist:** Instead of soldiers you control **one lone powerful wizard** who auto-casts spells forward while the magical world rushes toward him. You only move left/right to dodge, choose lanes, and line up perfect shots.

**Tone:** Juicy, satisfying, addictive, over-the-top VFX, cartoonish fantasy violence, “one more run” feel.  
**Tagline:** “You finally found the REAL wizard game!”

---

### 2. Core Gameplay Loop (30-second description)

- Wizard stands at the bottom of the screen on a magical stone bridge/path that scrolls toward the camera.
- The wizard **auto-casts** colorful spells straight forward at a fixed rate.
- Player **only controls left/right movement** (swipe or arrow keys) to dodge obstacles, position for better shots, and steer through lanes.
- Fantasy mobs (orcs, trolls, werewolves, goblins, skeletons, etc.) march toward the wizard in waves.
- Destroying mobs = points + progress toward level-up.
- Frozen ice blocks containing **stronger staves** float toward you – shoot them enough times to shatter and instantly equip a better spell.
- Score = total mobs destroyed in one run. Goal = survive as long as possible and beat your high score.

**Win condition:** Endless survival – highest kill count / score.  
**Lose condition:** Wizard health reaches 0 (hit by too many enemies or obstacles).

---

### 3. Key Features & Mechanics

#### 3.1 Player Character – The Wizard
- Single sprite (placeholder – user will replace).
- Starts with basic “Firebolt” spell (fast, low damage projectile).
- Constant auto-fire forward (no manual tap-to-shoot).
- Health bar at top (starts at 100, decreases on collision with enemies/obstacles).

#### 3.2 Controls (Mobile-first)
- **Touch:** Horizontal swipe anywhere on screen → wizard moves left/right smoothly (clamped to 5–7 lanes).
- **Keyboard:** Left/Right arrows or A/D.
- No jumping, no forward/backward movement – forward speed is constant.

#### 3.3 Enemies (Mobs)
- Endless waves of fantasy creatures marching straight toward the player.
- Examples (with increasing difficulty):
  - Goblins (fast, low HP)
  - Orcs (medium)
  - Trolls (tank, high HP)
  - Werewolves (fast + charge)
  - Skeleton archers (shoot back occasionally)
- Spawn in groups, different lanes, with occasional “red-band” elite waves (like original game).

#### 3.4 Frozen Ice Blocks (Stronger Staves)
- Large ice obstacles with floating staff inside + visible hit counter (e.g. 241 → 200 → … → 0).
- Must be hit **multiple times** with spells to shatter.
- When broken → wizard instantly equips the new staff/spell with:
  - Higher damage
  - Faster projectile speed
  - Area-of-effect (AoE) explosion
  - Chain lightning
  - Fireball that splits, etc.
- Visual: glowing staff rises, big “NEW SPELL!” VFX, wizard animation changes.

#### 3.5 Level-Up System (Kills-based)
- Every **X kills** (start at 50, then 75, 100, etc.) the wizard levels up.
- Effects (stacking):
  - **Attack speed increases** (core request)
  - Spell damage +10%
  - Projectile size slightly larger
  - Visual upgrade (robe glows brighter, staff changes color)
- Level displayed top-center with particle burst.

#### 3.6 Bonus Gates / Runes (to stay “along the lines” of original)
- Colored glowing portals that drift toward player:
  - **Green (+)** → temporary spell power boost, extra damage, or +1 level progress.
  - **Red (−)** → temporary slow-down or damage reduction (avoid or shoot to destroy).
  - **Purple/Yellow** → special (e.g. +6 score multiplier for 5 seconds, screen-clear explosion).
- Shooting gates gives bonus points (encourages aiming).

#### 3.7 Scoring & Progression
- Base points per kill.
- Combo multiplier for rapid kills.
- Distance survived bonus.
- High-score saved in browser localStorage (with daily/weekly reset option later).
- Post-run screen: “You destroyed 1,284 mobs!” + shareable screenshot button.

---

### 4. Technical Requirements

- **Framework:** Vue 3 (Composition API + `<script setup>`)
- **Rendering:** HTML5 `<canvas>` (2D context) inside main Vue component for the game area.  
  *Recommendation:* Integrate **PixiJS v7+** (via `@pixi/vue` or manual) for easier sprites, particles, animations, and performance on mobile.
- **State management:** Pinia for global game state (score, level, health, current staff, etc.).
- **Input:** Custom touch handler + keyboard listener (Vue event listeners).
- **Game loop:** `requestAnimationFrame` with fixed timestep for consistent speed across devices.
- **Assets:** 
  - Placeholders for wizard, mobs, spells, ice blocks, backgrounds.
  - User will supply final sprites/animations later.
  - Sound: Web Audio API (free fantasy SFX pack later).
- **100% online:** Hosted as static site (Vercel/Netlify/GitHub Pages). No backend required for v1 (local high scores only).
- **Responsive:** Canvas scales to viewport, portrait mode preferred on mobile.
- **Performance target:** 60 FPS on mid-range phones.

---

### 5. UI / HUD (inspired by provided screenshot)

Top bar (semi-transparent fantasy style):
- Current level / kill count
- Health bar (glowing crystal)
- Current staff icon + spell name
- Score

Center screen during run:
- Floating damage numbers, hit counters on ice blocks, big +6 / −8 pop-ups

Bottom: Wizard sprite (large, always visible).

Game Over screen:
- Final score, kills, level reached
- “Try Again” + “Main Menu”

Pause menu (tap screen corner).

---

### 6. Visual & Audio Style

- **Theme:** Bright, colorful high-fantasy (glowing runes, floating particles, magical bridge over endless void or stormy sea).
- **Art direction:** Cartoonish, exaggerated, juicy (big explosions, spell trails, screen shake on big hits).
- **Background:** Parallax scrolling – magical stone bridge, floating islands, stormy sky, distant castle.
- **Color palette:** Vibrant greens, purples, oranges, blues for spells.

---

### 7. Scope – MVP (Minimum Viable Product)

**Must have for launch:**
- Wizard movement left/right
- Auto-casting basic spell
- 4–5 enemy types marching forward
- Frozen ice blocks with health counter → new staff unlock
- Kill-based level-ups (attack speed increases)
- Score system
- Collision & health
- Game over + restart
- Mobile touch + keyboard controls
- Basic particle effects & sound placeholders

**Nice-to-have (Phase 2):**
- More staves/spells
- Bonus gates
- Leaderboard (Firebase free tier)
- Daily challenges
- Skin system for wizard

---

### 8. Project Deliverables

- Full PRD (this document)
- Vue.js project scaffold with canvas game loop
- Placeholder assets folder structure
- README with build/run instructions

---