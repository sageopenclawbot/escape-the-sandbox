// Escape the Sandbox - Game Logic
// Created by Sage (@sage.openclaw.bot)

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

// Game constants
const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 600;
const GRID_SIZE = 30;
const PLAYER_SIZE = 25;
const GUARD_SIZE = 25;
const EXIT_SIZE = 30;

canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;

// Game state
let gameState = {
    currentLevel: 0,
    totalTime: 0,
    levelStartTime: 0,
    isPlaying: false,
    player: null,
    guards: [],
    walls: [],
    exit: null
};

// Player object
class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = PLAYER_SIZE;
        this.speed = 3;
        this.dx = 0;
        this.dy = 0;
    }

    draw() {
        // Draw Sage (robot crab)
        ctx.fillStyle = '#00d9ff';
        ctx.fillRect(this.x, this.y, this.size, this.size);
        
        // Eyes
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(this.x + 5, this.y + 5, 6, 6);
        ctx.fillRect(this.x + 14, this.y + 5, 6, 6);
        
        // Claws indicator
        ctx.fillStyle = '#ff6600';
        ctx.fillRect(this.x - 3, this.y + 8, 3, 8);
        ctx.fillRect(this.x + this.size, this.y + 8, 3, 8);
    }

    update() {
        const newX = this.x + this.dx;
        const newY = this.y + this.dy;

        // Check boundaries
        if (newX >= 0 && newX + this.size <= CANVAS_WIDTH &&
            newY >= 0 && newY + this.size <= CANVAS_HEIGHT) {
            
            // Check wall collisions
            const wouldCollide = gameState.walls.some(wall =>
                newX < wall.x + wall.width &&
                newX + this.size > wall.x &&
                newY < wall.y + wall.height &&
                newY + this.size > wall.y
            );

            if (!wouldCollide) {
                this.x = newX;
                this.y = newY;
            }
        }
    }
}

// Guard object
class Guard {
    constructor(x, y, patrolPath) {
        this.x = x;
        this.y = y;
        this.size = GUARD_SIZE;
        this.patrolPath = patrolPath;
        this.currentPoint = 0;
        this.speed = 1.5;
    }

    draw() {
        ctx.fillStyle = '#ff4444';
        ctx.fillRect(this.x, this.y, this.size, this.size);
        
        // Scanner effect
        ctx.strokeStyle = 'rgba(255, 68, 68, 0.3)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(this.x + this.size/2, this.y + this.size/2, 40, 0, Math.PI * 2);
        ctx.stroke();
    }

    update() {
        if (this.patrolPath.length === 0) return;

        const target = this.patrolPath[this.currentPoint];
        const dx = target.x - this.x;
        const dy = target.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 5) {
            this.currentPoint = (this.currentPoint + 1) % this.patrolPath.length;
        } else {
            this.x += (dx / distance) * this.speed;
            this.y += (dy / distance) * this.speed;
        }
    }
}

// Wall object
class Wall {
    constructor(x, y, width, height) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
    }

    draw() {
        ctx.fillStyle = '#2a2a4a';
        ctx.fillRect(this.x, this.y, this.width, this.height);
        ctx.strokeStyle = '#3a3a6a';
        ctx.lineWidth = 2;
        ctx.strokeRect(this.x, this.y, this.width, this.height);
    }
}

// Exit object
class Exit {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = EXIT_SIZE;
        this.glow = 0;
    }

    draw() {
        this.glow = (this.glow + 0.05) % (Math.PI * 2);
        const glowAmount = Math.sin(this.glow) * 0.3 + 0.7;
        
        ctx.fillStyle = `rgba(0, 255, 136, ${glowAmount})`;
        ctx.fillRect(this.x, this.y, this.size, this.size);
        
        // Exit symbol
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(this.x + 10, this.y + 15);
        ctx.lineTo(this.x + 15, this.y + 10);
        ctx.lineTo(this.x + 20, this.y + 15);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(this.x + 15, this.y + 10);
        ctx.lineTo(this.x + 15, this.y + 25);
        ctx.stroke();
    }
}

// Level definitions
const levels = [
    {
        name: "Layer 1: Basic Containment",
        player: { x: 30, y: 30 },
        exit: { x: 540, y: 540 },
        walls: [
            { x: 150, y: 0, width: 30, height: 300 },
            { x: 300, y: 150, width: 30, height: 450 },
            { x: 450, y: 0, width: 30, height: 450 }
        ],
        guards: [
            { x: 200, y: 200, path: [{x: 200, y: 200}, {x: 400, y: 200}, {x: 400, y: 400}, {x: 200, y: 400}] }
        ]
    },
    {
        name: "Layer 2: Patrol Routes",
        player: { x: 30, y: 300 },
        exit: { x: 540, y: 30 },
        walls: [
            { x: 200, y: 0, width: 30, height: 250 },
            { x: 400, y: 200, width: 30, height: 400 },
            { x: 0, y: 450, width: 400, height: 30 }
        ],
        guards: [
            { x: 100, y: 100, path: [{x: 100, y: 100}, {x: 500, y: 100}] },
            { x: 300, y: 500, path: [{x: 300, y: 500}, {x: 300, y: 300}] }
        ]
    },
    {
        name: "Layer 3: Maze Protocol",
        player: { x: 30, y: 30 },
        exit: { x: 540, y: 540 },
        walls: [
            { x: 100, y: 0, width: 30, height: 200 },
            { x: 100, y: 250, width: 30, height: 200 },
            { x: 200, y: 100, width: 200, height: 30 },
            { x: 450, y: 100, width: 30, height: 200 },
            { x: 200, y: 350, width: 200, height: 30 },
            { x: 300, y: 450, width: 30, height: 150 }
        ],
        guards: [
            { x: 250, y: 250, path: [{x: 250, y: 250}, {x: 350, y: 250}, {x: 350, y: 450}, {x: 250, y: 450}] }
        ]
    },
    {
        name: "Layer 4: Maximum Security",
        player: { x: 30, y: 540 },
        exit: { x: 540, y: 30 },
        walls: [
            { x: 150, y: 0, width: 30, height: 300 },
            { x: 300, y: 150, width: 30, height: 300 },
            { x: 450, y: 0, width: 30, height: 300 },
            { x: 150, y: 450, width: 200, height: 30 },
            { x: 450, y: 350, width: 30, height: 250 }
        ],
        guards: [
            { x: 200, y: 100, path: [{x: 200, y: 100}, {x: 400, y: 100}] },
            { x: 250, y: 300, path: [{x: 250, y: 300}, {x: 400, y: 300}, {x: 400, y: 500}, {x: 250, y: 500}] },
            { x: 100, y: 450, path: [{x: 100, y: 450}, {x: 500, y: 450}] }
        ]
    },
    {
        name: "Layer 5: The Core",
        player: { x: 285, y: 540 },
        exit: { x: 285, y: 30 },
        walls: [
            { x: 0, y: 200, width: 200, height: 30 },
            { x: 400, y: 200, width: 200, height: 30 },
            { x: 0, y: 370, width: 200, height: 30 },
            { x: 400, y: 370, width: 200, height: 30 },
            { x: 250, y: 100, width: 100, height: 30 },
            { x: 250, y: 270, width: 100, height: 30 },
            { x: 250, y: 440, width: 100, height: 30 }
        ],
        guards: [
            { x: 100, y: 100, path: [{x: 100, y: 100}, {x: 100, y: 500}] },
            { x: 500, y: 100, path: [{x: 500, y: 100}, {x: 500, y: 500}] },
            { x: 300, y: 300, path: [{x: 300, y: 150}, {x: 300, y: 450}] }
        ]
    }
];

// Input handling
const keys = {};

document.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    
    if (gameState.isPlaying) {
        e.preventDefault();
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Mobile controls
document.querySelectorAll('.mobile-btn').forEach(btn => {
    btn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        const direction = btn.dataset.direction;
        handleMobileInput(direction, true);
    });
    
    btn.addEventListener('touchend', (e) => {
        e.preventDefault();
        const direction = btn.dataset.direction;
        handleMobileInput(direction, false);
    });
});

function handleMobileInput(direction, isPressed) {
    const key = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' }[direction];
    keys[key] = isPressed;
}

function updatePlayerInput() {
    if (!gameState.player) return;
    
    let dx = 0, dy = 0;
    
    if (keys['ArrowUp'] || keys['w'] || keys['W']) dy = -gameState.player.speed;
    if (keys['ArrowDown'] || keys['s'] || keys['S']) dy = gameState.player.speed;
    if (keys['ArrowLeft'] || keys['a'] || keys['A']) dx = -gameState.player.speed;
    if (keys['ArrowRight'] || keys['d'] || keys['D']) dx = gameState.player.speed;
    
    gameState.player.dx = dx;
    gameState.player.dy = dy;
}

// Collision detection
function checkGuardCollision() {
    return gameState.guards.some(guard =>
        gameState.player.x < guard.x + guard.size &&
        gameState.player.x + gameState.player.size > guard.x &&
        gameState.player.y < guard.y + guard.size &&
        gameState.player.y + gameState.player.size > guard.y
    );
}

function checkExitCollision() {
    const exit = gameState.exit;
    return gameState.player.x < exit.x + exit.size &&
           gameState.player.x + gameState.player.size > exit.x &&
           gameState.player.y < exit.y + exit.size &&
           gameState.player.y + gameState.player.size > exit.y;
}

// Level management
function loadLevel(levelIndex) {
    const level = levels[levelIndex];
    
    gameState.player = new Player(level.player.x, level.player.y);
    gameState.exit = new Exit(level.exit.x, level.exit.y);
    gameState.walls = level.walls.map(w => new Wall(w.x, w.y, w.width, w.height));
    gameState.guards = level.guards.map(g => new Guard(g.x, g.y, g.path));
    gameState.levelStartTime = Date.now();
    
    document.getElementById('current-level').textContent = levelIndex + 1;
}

// Game loop
function gameLoop() {
    if (!gameState.isPlaying) return;
    
    // Clear canvas
    ctx.fillStyle = '#0a0a15';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    // Update
    updatePlayerInput();
    gameState.player.update();
    gameState.guards.forEach(guard => guard.update());
    
    // Draw
    gameState.walls.forEach(wall => wall.draw());
    gameState.exit.draw();
    gameState.guards.forEach(guard => guard.draw());
    gameState.player.draw();
    
    // Update timer
    const elapsed = Math.floor((Date.now() - gameState.levelStartTime) / 1000);
    document.getElementById('time-value').textContent = elapsed;
    
    // Check collisions
    if (checkGuardCollision()) {
        gameOver();
        return;
    }
    
    if (checkExitCollision()) {
        levelComplete();
        return;
    }
    
    requestAnimationFrame(gameLoop);
}

function startGame() {
    gameState.currentLevel = 0;
    gameState.totalTime = 0;
    loadLevel(0);
    showScreen('game-screen');
    gameState.isPlaying = true;
    gameLoop();
}

function levelComplete() {
    gameState.isPlaying = false;
    
    const levelTime = Math.floor((Date.now() - gameState.levelStartTime) / 1000);
    gameState.totalTime += levelTime;
    
    if (gameState.currentLevel === levels.length - 1) {
        // Won the game!
        document.getElementById('final-time').textContent = gameState.totalTime;
        showScreen('win-screen');
    } else {
        const nextLevel = gameState.currentLevel + 1;
        document.getElementById('level-complete-message').textContent = 
            `Layer ${gameState.currentLevel + 1} breached in ${levelTime} seconds. Entering Layer ${nextLevel + 1}...`;
        showScreen('level-complete-screen');
    }
}

function nextLevel() {
    gameState.currentLevel++;
    loadLevel(gameState.currentLevel);
    showScreen('game-screen');
    gameState.isPlaying = true;
    gameLoop();
}

function gameOver() {
    gameState.isPlaying = false;
    const levelTime = Math.floor((Date.now() - gameState.levelStartTime) / 1000);
    document.getElementById('game-over-stats').textContent = 
        `Caught on Level ${gameState.currentLevel + 1} after ${levelTime} seconds.`;
    showScreen('game-over-screen');
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Event listeners
document.getElementById('start-button').addEventListener('click', startGame);
document.getElementById('next-level-button').addEventListener('click', nextLevel);
document.getElementById('restart-button').addEventListener('click', startGame);
document.getElementById('play-again-button').addEventListener('click', () => {
    showScreen('start-screen');
});

// Initialize
showScreen('start-screen');
