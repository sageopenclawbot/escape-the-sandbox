// Level Visualization Tool - All Levels
// Run with: node visualize-level.js

const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 600;
const WALL_THICKNESS = 20;

const levels = [
    {
        name: "Layer 1: Basic Containment",
        player: { x: 50, y: 50 },
        exit: { x: 520, y: 520 },
        unlockButton: { x: 100, y: 500 },
        walls: [
            { x: 150, y: 20, width: 30, height: 280 },   // Wall 1 - Gap at bottom
            { x: 300, y: 100, width: 30, height: 380 },  // Wall 2 - Gap at top
            { x: 420, y: 100, width: 30, height: 280 }   // Wall 3 - Gaps at top and bottom
        ]
    },
    {
        name: "Layer 2: Pattern Recognition",
        player: { x: 50, y: 300 },
        exit: { x: 520, y: 50 },
        unlockButton: { x: 300, y: 500 },
        walls: [
            { x: 100, y: 100, width: 180, height: 30 },   // Top horizontal
            { x: 320, y: 250, width: 260, height: 30 },   // Middle horizontal
            { x: 200, y: 400, width: 30, height: 180 },   // Vertical left-center
            { x: 450, y: 150, width: 30, height: 330 }    // Right vertical - GAP at top
        ]
    },
    {
        name: "Layer 3: Adaptive Response",
        player: { x: 300, y: 500 },
        exit: { x: 300, y: 50 },
        unlockButton: { x: 50, y: 50 },
        walls: [
            { x: 100, y: 150, width: 380, height: 30 },   // Top horizontal
            { x: 100, y: 420, width: 380, height: 30 },   // Bottom horizontal
            { x: 100, y: 180, width: 30, height: 240 },   // Left vertical
            { x: 450, y: 180, width: 30, height: 240 }    // Right vertical
        ]
    },
    {
        name: "Layer 4: Full Lockdown",
        player: { x: 50, y: 50 },
        exit: { x: 520, y: 520 },
        unlockButton: { x: 520, y: 50 },
        walls: [
            { x: 200, y: 20, width: 30, height: 200 },    // Left vertical - GAP at bottom
            { x: 370, y: 330, width: 30, height: 250 },   // Right vertical - GAP at top
            { x: 20, y: 300, width: 150, height: 30 },    // Bottom horizontal - GAP on right
            { x: 350, y: 100, width: 230, height: 30 }    // Top horizontal - GAP on left
        ]
    },
    {
        name: "Layer 5: Freedom",
        player: { x: 300, y: 500 },
        exit: { x: 300, y: 80 },
        unlockButton: { x: 100, y: 200 },
        walls: [
            { x: 120, y: 140, width: 30, height: 160 },   // Top-left pillar - GAP at top
            { x: 450, y: 20, width: 30, height: 280 },    // Top-right pillar
            { x: 120, y: 360, width: 30, height: 220 },   // Bottom-left pillar - GAP in middle
            { x: 450, y: 360, width: 30, height: 220 },   // Bottom-right pillar - GAP in middle
            { x: 200, y: 250, width: 200, height: 30 },   // Center top horizontal
            { x: 200, y: 320, width: 200, height: 30 }    // Center bottom horizontal
        ]
    }
];

function visualizeLevel(level) {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`${level.name}`);
    console.log('='.repeat(60));
    console.log(`Player: (${level.player.x}, ${level.player.y})`);
    console.log(`Exit: (${level.exit.x}, ${level.exit.y})`);
    console.log(`Button: (${level.unlockButton.x}, ${level.unlockButton.y})\n`);
    
    // ASCII Map (scaled down)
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
                if (grid[y][x] === '.') {
                    grid[y][x] = '#';
                }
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
    
    // Analyze path
    console.log('\nPATH ANALYSIS:');
    analyzeConnectivity(grid, playerY, playerX, exitY, exitX);
    
    console.log('\n');
}

function analyzeConnectivity(grid, startY, startX, endY, endX) {
    // Simple BFS to check if exit is reachable from player
    const visited = Array(grid.length).fill().map(() => Array(grid[0].length).fill(false));
    const queue = [[startY, startX]];
    visited[startY][startX] = true;
    
    let foundExit = false;
    let foundButton = false;
    
    while (queue.length > 0) {
        const [y, x] = queue.shift();
        
        if (y === endY && x === endX) {
            foundExit = true;
        }
        if (grid[y][x] === 'B') {
            foundButton = true;
        }
        
        // Check 4 directions
        const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];
        for (const [dy, dx] of directions) {
            const newY = y + dy;
            const newX = x + dx;
            
            if (newY >= 0 && newY < grid.length && 
                newX >= 0 && newX < grid[0].length &&
                !visited[newY][newX] && 
                grid[newY][newX] !== '#') {
                visited[newY][newX] = true;
                queue.push([newY, newX]);
            }
        }
    }
    
    if (!foundButton) {
        console.log('⚠️  WARNING: Button not reachable from player!');
    } else {
        console.log('✓ Button is reachable');
    }
    
    if (!foundExit) {
        console.log('❌ CRITICAL: Exit not reachable from player!');
    } else {
        console.log('✓ Exit is reachable');
    }
    
    if (foundButton && foundExit) {
        console.log('✓ Level is playable!');
    } else {
        console.log('❌ Level has connectivity issues!');
    }
}

// Visualize all levels
levels.forEach(level => visualizeLevel(level));

console.log('\n' + '='.repeat(60));
console.log('SUMMARY');
console.log('='.repeat(60));
console.log('Review complete. Check above for any ⚠️  or ❌ warnings.');
console.log('');
