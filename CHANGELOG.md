# Changelog - Escape the Sandbox

## Version 2.2 (2026-02-09) - Major Gameplay Overhaul

### 🎮 Critical Gameplay Fixes

**1. Smooth Guard Turning**
- Guards can no longer instantly reverse direction
- Added rotation speed limit (GUARD_TURN_SPEED = 0.08 rad/frame)
- Guards gradually turn toward target direction
- Makes guard movement predictable and plannable
- Separates facing direction from target direction

**2. Wall Collision Bug Fixed**
- Guards no longer spin rapidly when touching walls
- Added stuck detection timer
- When stuck against wall, guard picks new random direction
- Removed broken "add PI/4 on collision" logic
- Smooth wall avoidance behavior

**3. Actual Crab Sprite with Animation!** 🦀
- Player is now a proper crab, not an orb
- Animated walking legs (3 pairs, alternating motion)
- Animated claws that move while walking
- Eyes on stalks with subtle bobbing
- Shell detail with robot aesthetics
- Faces direction of movement
- `walkCycle` parameter drives all animations

**4. Vision Blocked by Walls**
- Vision cones now stop at walls (raycasting)
- 20 rays cast per vision cone to detect wall intersections
- Guards cannot see through walls
- Line-of-sight check before chase activation
- Much fairer stealth mechanics

**5. Minimum Spawn Distance**
- Player and guards spawn at least 150 units apart
- Up to 20 attempts to find valid guard spawn away from player
- No more instant-death spawns
- Gives player time to assess situation

**6. Difficulty Rebalanced (Much Easier)**
- **Easy:** 40% of guards (was 50%)
- **Medium:** 70% of guards (was 100%)
- **Hard:** 100% of guards (was 150%)
- Guards slightly slower than player (2.5 vs 3.0 speed)
- Patrol speed reduced to 50% of chase speed
- Vision range unchanged (150 units, 60° cone)

### 🎨 Visual Improvements
- Animated crab sprite with character
- Vision cones dynamically cut off by walls
- White facing dot on guards shows direction
- Smooth rotation animations

### 🐛 Bug Fixes
- Fixed exit collision check typo (`gameState.y` → `gameState.exit.y`)
- Guards no longer get stuck in infinite spin loops
- Spawn validation prevents impossible starting positions

---

## Version 2.1 (2026-02-09) - Bug Fixes & Balance

### 🐛 Critical Bug Fixes

**1. Guard Spawn Validation**
- Guards no longer spawn inside walls
- New `findValidSpawnPosition()` function with spiral search pattern
- Validates all spawn positions against walls
- Fallback logic ensures valid placement

**2. Vision Cone System**
- Guards now have directional vision (flashlight effect)
- Visual cone shows where guards are looking (60° field of view)
- White dot on guard shows facing direction
- Guards ONLY chase if player enters vision cone
- Much fairer gameplay - can sneak past guards!

**3. Guard Speed Balance**
- Max guard speed capped at player speed (3 units/sec)
- Removed difficulty speed multiplier
- Difficulty now ONLY affects guard count

**4. In-Game Lore Display**
- Replaced JavaScript `alert()` with in-game overlay
- Purple bordered box displays lore text
- Text wraps properly, fades in/out smoothly
- Displays for 5 seconds

---

## Version 2.0 (2026-02-09)

### 🎮 Major Improvements

**1. Difficulty Selection System**
- Added difficulty selector (Easy/Medium/Hard)

**2. Comprehensive Legend/How to Play**
- New "How to Play" screen
- Press H during gameplay to view legend
- Visual guide showing all elements

**3. Perimeter Walls**
- All levels have solid boundary walls

**4. Simplified Unlock Mechanic**
- Exit locked in red box
- Find yellow button to unlock

---

## Version 1.0 (2026-02-09)
- Initial release with 5 levels
- Particle effects, sound, hidden lore
- Multiple enemy types
- Achievements system
