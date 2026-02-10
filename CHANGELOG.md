# Changelog - Escape the Sandbox

## Version 2.6 (2026-02-09) - Level 1 Fix + Visualization Tool

### 🐛 Critical Fix

**1. Fixed Level 1 Impassable Wall**
- **Problem:** Wall 3 extended full height (y:20-580), completely blocking exit
- **Solution:** Created strategic gaps in all walls:
  - Wall 1: Gap at bottom (ends at y:300)
  - Wall 2: Gap at top (starts at y:100)
  - Wall 3: Gaps at top and bottom (y:100-380)
- **Result:** Player can now navigate through maze to reach exit

### 🛠️ New Tool: Level Visualization

**Created `visualize-level.js`**
- ASCII map generator (20x20 grid, 30 units per cell)
- Shows walls (#), player (P), exit (E), button (B), open space (.)
- Helps verify level design before testing
- Usage: `node visualize-level.js`

**Example output:**
```
   0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9
01 # P . . . # # . . . . . . . . . . . . #
17 # . . . . . . . . . . . . . . . . E . #
```

---

## Version 2.5 (2026-02-09) - Spawn Distance & Wall Fixes

**1. Increased Minimum Spawn Distance**
- MIN_SPAWN_DISTANCE: 150 → 200 units

**2. Extended Wall Segments (All Levels)**
- Extended walls to prevent edge-walking bypasses

---

## Version 2.4 (2026-02-09) - Difficulty Speed Rebalance

**Speed-Based Difficulty**
- Easy: 0.5x speed
- Medium: 0.75x speed
- Hard: 1.0x speed

---

## Version 2.3 (2026-02-09) - Critical Bug Fixes

**1. Exit Collision Bug Fixed**
**2. Proactive Wall Avoidance**

---

## Version 2.2 (2026-02-09) - Major Gameplay Overhaul

**1. Smooth Guard Turning**
**2. Actual Crab Sprite!** 🦀
**3. Vision Blocked by Walls**
**4. Minimum Spawn Distance**
**5. Difficulty Rebalanced**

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
