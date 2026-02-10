// Level Visualization Tool
// Run with: node visualize-level.js

const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 600;
const WALL_THICKNESS = 20;

const level1 = {
    name: "Layer 1: Basic Containment",
    player: { x: 50, y: 50 },
    exit: { x: 520, y: 520 },
    unlockButton: { x: 100, y: 500 },
    walls: [
        { x: 150, y: 20, width: 30, height: 280 },   // Wall 1 - Gap at bottom
        { x: 300, y: 100, width: 30, height: 380 },  // Wall 2 - Gap at top
        { x: 420, y: 100, width: 30, height: 280 }   // Wall 3 - Gaps at top and bottom
    ]
};

// Add perimeter walls
const perimeter = [
    { x: 0, y: 0, width: CANVAS_WIDTH, height: WALL_THICKNESS, name: 'TOP' },
    { x: 0, y: CANVAS_HEIGHT - WALL_THICKNESS, width: CANVAS_WIDTH, height: WALL_THICKNESS, name: 'BOTTOM' },
    { x: 0, y: 0, width: WALL_THICKNESS, height: CANVAS_HEIGHT, name: 'LEFT' },
    { x: CANVAS_WIDTH - WALL_THICKNESS, y: 0, width: WALL_THICKNESS, height: CANVAS_HEIGHT, name: 'RIGHT' }
];

function visualizeLevel(level) {
    console.log(`\n=== ${level.name} ===\n`);
    console.log(`Canvas: ${CANVAS_WIDTH}x${CANVAS_HEIGHT}`);
    console.log(`Playable area: (${WALL_THICKNESS}, ${WALL_THICKNESS}) to (${CANVAS_WIDTH - WALL_THICKNESS}, ${CANVAS_HEIGHT - WALL_THICKNESS})\n`);
    
    console.log(`Player start: (${level.player.x}, ${level.player.y})`);
    console.log(`Exit: (${level.exit.x}, ${level.exit.y})`);
    console.log(`Unlock button: (${level.unlockButton.x}, ${level.unlockButton.y})\n`);
    
    console.log('Perimeter walls:');
    perimeter.forEach(wall => {
        console.log(`  ${wall.name}: x:${wall.x} y:${wall.y} w:${wall.width} h:${wall.height}`);
    });
    
    console.log('\nInner walls:');
    level.walls.forEach((wall, i) => {
        const endY = wall.y + wall.height;
        const endX = wall.x + wall.width;
        console.log(`  Wall ${i + 1}: x:${wall.x}-${endX} (width:${wall.width}), y:${wall.y}-${endY} (height:${wall.height})`);
    });
    
    // ASCII Map (scaled down)
    console.log('\nASCII Map (20x20 scale, 30 units per cell):');
    console.log('P = Player, E = Exit, B = Button, # = Wall, . = Open space\n');
    
    const scale = 30;
    const gridSize = 20;
    const grid = Array(gridSize).fill().map(() => Array(gridSize).fill('.'));
    
    // Mark perimeter
    for (let i = 0; i < gridSize; i++) {
        grid[0][i] = '#';
        grid[gridSize - 1][i] = '#';
        grid[i][0] = '#';
        grid[i][gridSize - 1] = '#';
    }
    
    // Mark walls
    level.walls.forEach(wall => {
        const startX = Math.floor(wall.x / scale);
        const endX = Math.floor((wall.x + wall.width) / scale);
        const startY = Math.floor(wall.y / scale);
        const endY = Math.floor((wall.y + wall.height) / scale);
        
        for (let y = startY; y <= endY && y < gridSize; y++) {
            for (let x = startX; x <= endX && x < gridSize; x++) {
                grid[y][x] = '#';
            }
        }
    });
    
    // Mark player, exit, button
    const playerX = Math.floor(level.player.x / scale);
    const playerY = Math.floor(level.player.y / scale);
    const exitX = Math.floor(level.exit.x / scale);
    const exitY = Math.floor(level.exit.y / scale);
    const buttonX = Math.floor(level.unlockButton.x / scale);
    const buttonY = Math.floor(level.unlockButton.y / scale);
    
    grid[playerY][playerX] = 'P';
    grid[exitY][exitX] = 'E';
    grid[buttonY][buttonX] = 'B';
    
    // Print grid
    console.log('   0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9');
    grid.forEach((row, i) => {
        console.log(`${i.toString().padStart(2, '0')} ${row.join(' ')}`);
    });
    
    console.log('\n');
}

visualizeLevel(level1);
