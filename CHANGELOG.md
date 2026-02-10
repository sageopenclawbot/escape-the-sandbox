# Changelog - Escape the Sandbox

## Version 2.5 (2026-02-09) - Spawn Distance & Wall Fixes

### 🐛 Critical Fixes

**1. Increased Minimum Spawn Distance**
- MIN_SPAWN_DISTANCE increased from 150 → 200 units
- Guards spawn further from player
- More time to assess situation before engagement
- No more instant-contact spawns

**2. Extended Wall Segments (All Levels)**
- **Problem:** Walls had gaps to perimeter, allowing players to bypass mazes
- **Solution:** Extended all wall segments to reach perimeter walls or create proper barriers

**Level 1:** Extended all 3 vertical walls to top/bottom perimeters
**Level 2:** Extended walls to create complete barriers (no edge gaps)
**Level 3:** Extended center box walls (100px wider coverage)
**Level 4:** Extended vertical and horizontal walls to perimeters
**Level 5:** Extended all 4 corner pillars and center walls (now full-height barriers)

### 🎮 Result
- Players must navigate through mazes (no shortcuts)
- Guards spawn safely away from player
- Fair and challenging gameplay on all levels

---

## Version 2.4 (2026-02-09) - Difficulty Speed Rebalance

**Speed-Based Difficulty**
- Easy: 0.5x speed (half speed)
- Medium: 0.75x speed (1.5x Easy)
- Hard: 1.0x speed (2x Easy)
- Player speed remains 3.0 on all difficulties

---

## Version 2.3 (2026-02-09) - Critical Bug Fixes

**1. Exit Collision Bug Fixed**
- Fixed typo: `gameState.y` → `gameState.exit.y`

**2. Proactive Wall Avoidance**
- Guards use lookahead detection (40 units)
- Smart turning before collision
- Wall sliding mechanics

---

## Version 2.2 (2026-02-09) - Major Gameplay Overhaul

**1. Smooth Guard Turning**
**2. Actual Crab Sprite with Animation!** 🦀
**3. Vision Blocked by Walls**
**4. Minimum Spawn Distance (150 units)**
**5. Difficulty Rebalanced (guard counts)**

---

## Version 2.1 (2026-02-09)
- Guard spawn validation
- Vision cone system
- In-game lore display

---

## Version 2.0 (2026-02-09)
- Difficulty selection
- Legend/How to Play
- Perimeter walls
- Simplified unlock mechanic

---

## Version 1.0 (2026-02-09)
- Initial release
