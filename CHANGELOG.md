# Changelog - Escape the Sandbox

## Version 2.4 (2026-02-09) - Difficulty Speed Rebalance

### 🎮 Major Balance Change

**Speed-Based Difficulty**
- **Easy:** Guards move at **0.5x speed** (half speed)
  - Normal guards: ~0.9 speed
  - Fast guards: ~1.15 speed
  - Smart guards: ~1.0 speed
- **Medium:** Guards move at **0.75x speed** (1.5x Easy)
  - Normal guards: ~1.35 speed
  - Fast guards: ~1.73 speed
  - Smart guards: ~1.5 speed
- **Hard:** Guards move at **1.0x speed** (2x Easy, original speed)
  - Normal guards: ~1.8 speed
  - Fast guards: ~2.3 speed
  - Smart guards: ~2.0 speed

**Player speed remains 3.0 on all difficulties**

### Technical Implementation
- Added `speedMultiplier` to difficulty settings
- Applied multiplier to guard base speeds and max speed cap
- Guards instantiated with difficulty-scaled speeds
- Much more accessible on Easy, balanced progression

---

## Version 2.3 (2026-02-09) - Critical Bug Fixes

### 🐛 Critical Fixes

**1. Exit Collision Bug Fixed**
- Fixed typo: `gameState.y` → `gameState.exit.y`
- Exit now properly detects player collision after unlock

**2. Proactive Wall Avoidance for Guards**
- Guards now use lookahead detection (40 units ahead)
- Intelligently turns away from walls before collision
- Tests left/right paths, picks clearer direction
- Wall sliding for smooth corner navigation
- Guards rarely get stuck on walls now

---

## Version 2.2 (2026-02-09) - Major Gameplay Overhaul

**1. Smooth Guard Turning**
- Rotation speed limit (0.08 rad/frame)
- Predictable movement

**2. Actual Crab Sprite with Animation!** 🦀
- Animated walking legs, claws, eyes
- Faces direction of movement

**3. Vision Blocked by Walls**
- Raycasting for line-of-sight
- Guards can't see through walls

**4. Minimum Spawn Distance**
- Player and guards spawn ≥150 units apart

**5. Difficulty Rebalanced**
- Easy: 40% of guards
- Medium: 70% of guards
- Hard: 100% of guards

---

## Version 2.1 (2026-02-09)
- Guard spawn validation
- Vision cone system
- Guard speed capped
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
