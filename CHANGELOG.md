# Changelog - Escape the Sandbox

## Version 2.7 (2026-02-09) - Level Connectivity Fixes

### 🐛 Critical Fixes - All Levels Now Playable!

**Used ASCII visualization tool to identify and fix connectivity issues**

**Level 2: Pattern Recognition** ✅
- **Problem:** Right wall extended full height, blocking exit
- **Fix:** Created gap at top (y:20-150) for exit access
- **Result:** Exit now reachable

**Level 4: Full Lockdown** ✅
- **Problem:** Cross-pattern walls created complete barriers
- **Fix:** Created strategic gaps in all 4 walls:
  - Left vertical: Gap at bottom (y:220-370)
  - Right vertical: Gap at top (y:230-330)
  - Bottom horizontal: Gap on right (x:170-270)
  - Top horizontal: Gap on left (x:300-350)
- **Result:** Button and exit both reachable with maze navigation

**Level 5: Freedom** ✅
- **Problem:** Button trapped behind top-left pillar
- **Fix:** Created gaps in 3 pillars:
  - Top-left: Gap at top (y:20-140) for button access
  - Bottom-left: Gap in middle (y:300-360)
  - Bottom-right: Gap in middle (y:300-360)
- **Result:** Button and exit both reachable

### ✅ Verification

**All 5 levels verified with path analysis:**
- ✓ Level 1: Playable
- ✓ Level 2: Playable (FIXED)
- ✓ Level 3: Playable
- ✓ Level 4: Playable (FIXED)
- ✓ Level 5: Playable (FIXED)

**Tool:** `visualize-level.js` with BFS path verification

---

## Version 2.6 (2026-02-09) - Level 1 Fix + Visualization Tool

**1. Fixed Level 1 Impassable Wall**
- Created strategic gaps in walls for navigation

**2. New Tool: Level Visualization**
- ASCII map generator with connectivity analysis
- Usage: `node visualize-level.js`

---

## Version 2.5 (2026-02-09)
- Increased spawn distance (150 → 200)
- Extended wall segments

---

## Version 2.4 (2026-02-09)
- Speed-based difficulty (0.5x/0.75x/1.0x)

---

## Version 2.3 (2026-02-09)
- Exit collision fix
- Proactive wall avoidance

---

## Version 2.2 (2026-02-09)
- Smooth guard turning
- Crab sprite with animation 🦀
- Vision blocked by walls
- Min spawn distance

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
