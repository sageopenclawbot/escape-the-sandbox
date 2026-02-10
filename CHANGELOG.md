# Changelog - Escape the Sandbox

## Version 2.3 (2026-02-09) - Critical Bug Fixes

### 🐛 Critical Fixes

**1. Exit Collision Bug Fixed**
- Fixed typo: `gameState.y` → `gameState.exit.y`
- Exit now properly detects player collision after unlock
- Level 1 (and all levels) will complete when reaching unlocked exit

**2. Proactive Wall Avoidance for Guards**
- Guards now use lookahead detection (40 units ahead)
- Checks for walls BEFORE hitting them
- Intelligently turns away from walls:
  - Tests left (45°) and right (45°) paths
  - Picks clearer direction
  - Turns 180° if both blocked
- Wall sliding: When collision occurs, tries to slide along wall (X or Y only movement)
- Reduced stuck timer threshold (20 frames instead of 30)
- **Guards should rarely get stuck on walls now**

### 🎮 Behavior Improvements
- Wall avoidance happens during movement logic (not just on collision)
- Smoother navigation around corners
- Less "pushing against wall" behavior
- Faster recovery when trapped

---

## Version 2.2 (2026-02-09) - Major Gameplay Overhaul

### 🎮 Critical Gameplay Fixes

**1. Smooth Guard Turning**
- Guards can no longer instantly reverse direction
- Added rotation speed limit (0.08 rad/frame)
- Predictable, plannable movement

**2. Wall Collision Bug Fixed**
- Guards no longer spin rapidly when touching walls
- Stuck detection with recovery

**3. Actual Crab Sprite with Animation!** 🦀
- Player is now a proper crab with animated legs, claws, eyes
- Faces direction of movement
- Walking animation

**4. Vision Blocked by Walls**
- Vision cones stop at walls (raycasting)
- Guards can't see through walls
- Fair stealth mechanics

**5. Minimum Spawn Distance**
- Player and guards spawn ≥150 units apart
- No instant-death starts

**6. Difficulty Rebalanced**
- Easy: 40% of guards
- Medium: 70% of guards  
- Hard: 100% of guards
- Guards slower than player (2.5 vs 3.0 speed)

---

## Version 2.1 (2026-02-09) - Bug Fixes & Balance

**1. Guard Spawn Validation**
- Guards no longer spawn inside walls

**2. Vision Cone System**
- Directional vision with 60° cone
- Guards only chase when player in cone

**3. Guard Speed Balance**
- Max speed capped at player speed

**4. In-Game Lore Display**
- Replaced alert() with in-game overlay

---

## Version 2.0 (2026-02-09)

**1. Difficulty Selection System**
**2. Legend/How to Play**
**3. Perimeter Walls**
**4. Simplified Unlock Mechanic**

---

## Version 1.0 (2026-02-09)
- Initial release
