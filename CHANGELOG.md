# Changelog - Escape the Sandbox

## Version 2.1 (2026-02-09) - Bug Fixes & Balance

### 🐛 Critical Bug Fixes

**1. Guard Spawn Validation**
- Guards no longer spawn inside walls
- New `findValidSpawnPosition()` function with spiral search pattern
- Validates all spawn positions (player, guards, buttons) against walls
- Fallback logic ensures valid placement even in tight spaces

**2. Vision Cone System**
- Guards now have directional vision (flashlight effect)
- Visual cone shows where guards are looking (60° field of view)
- White dot on guard shows facing direction
- Guards ONLY chase if player enters vision cone
- Patrol mode when player not in sight
- Much fairer gameplay - can sneak past guards!

**3. Guard Speed Balance**
- **Max guard speed capped at player speed (3 units/sec)**
- Removed difficulty speed multiplier (was making guards too fast)
- Difficulty now ONLY affects guard count:
  - Easy: 50% fewer guards
  - Medium: Normal guard count
  - Hard: 50% more guards
- Guards can no longer outrun player on any difficulty

**4. In-Game Lore Display**
- Replaced JavaScript `alert()` with beautiful in-game overlay
- Purple bordered box displays lore text in-game
- Text wraps properly, fades in/out smoothly
- Displays for 5 seconds above mobile controls
- No more jarring popup windows!

### 🎮 Gameplay Improvements
- Guards patrol more naturally with randomized facing direction
- Vision system makes stealth possible
- Balanced difficulty progression (count, not speed)
- Better visual feedback for guard attention

### 🎨 Visual Enhancements
- Semi-transparent vision cones (color-coded by guard type)
- Facing indicator dot on guards
- Smooth lore text rendering with word wrap

---

## Version 2.0 (2026-02-09)

### 🎮 Major Improvements

**1. Difficulty Selection System**
- Added difficulty selector at game start (Easy/Medium/Hard)
- Easy: 50% fewer guards
- Medium: Normal difficulty (baseline)
- Hard: 50% more guards

**2. Comprehensive Legend/How to Play**
- New "How to Play" screen accessible from menu
- Press H during gameplay to view legend
- Visual guide showing all game elements
- Strategy tips included

**3. Perimeter Walls**
- All 5 levels now have solid walls around the perimeter
- No more escaping off the edge of the map
- 20px thick walls on all sides

**4. Simplified Unlock Mechanic**
- Removed complex door/key system
- New system: Exit is locked in a red box
- Find and hit the yellow unlock button to open exit
- Clear visual feedback (lock icon on exit box)

---

## Version 1.0 (2026-02-09)
- Initial release with 5 levels
- Particle effects, sound, hidden lore
- Multiple enemy types
- Achievements system
