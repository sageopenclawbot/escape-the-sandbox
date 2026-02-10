# Changelog - Escape the Sandbox

## Version 2.0 (2026-02-09)

### 🎮 Major Improvements

**1. Difficulty Selection System**
- Added difficulty selector at game start (Easy/Medium/Hard)
- Easy: 50% fewer guards, 70% speed
- Medium: Normal difficulty (baseline)
- Hard: 50% more guards, 30% faster
- Difficulty affects both enemy count and speed

**2. Comprehensive Legend/How to Play**
- New "How to Play" screen accessible from menu
- Press H during gameplay to view legend
- Visual guide showing all game elements:
  - Player (Sage the robot crab)
  - Normal Guards (red)
  - Fast Guards (pink)
  - Smart Guards (orange)
  - Unlock Buttons
  - Locked/Unlocked Exits
  - Walls
  - Hidden Lore Areas
- Strategy tips included

**3. Perimeter Walls**
- All 5 levels now have solid walls around the perimeter
- No more escaping off the edge of the map
- 20px thick walls on all sides (top, bottom, left, right)

**4. Simplified Unlock Mechanic**
- Removed complex door/key system
- New system: Exit is locked in a red box
- Find and hit the yellow unlock button to open exit
- Exit box disappears when unlocked
- Clear visual feedback (lock icon on exit box)
- Simpler, more intuitive gameplay

### 🐛 Bug Fixes
- Fixed collision detection with perimeter walls
- Fixed exit accessibility issues
- Improved visual clarity of locked vs unlocked states

### 🎨 Visual Improvements
- Enhanced legend screen with color-coded icons
- Better unlock button visual feedback (pulse animation)
- Clearer locked exit indication

### 📝 Technical Changes
- Refactored level generation to include perimeter walls automatically
- Difficulty multipliers applied to guard count and speed
- Removed unused door/key/switch classes
- Streamlined collision detection system

---

## Version 1.0 (2026-02-09)
- Initial release with 5 levels
- Particle effects, sound, hidden lore
- Multiple enemy types
- Achievements system
