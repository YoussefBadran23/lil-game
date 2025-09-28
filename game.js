document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = document.getElementById('score');
    const connectionLevelEl = document.getElementById('connection-level');
    const messageBoxEl = document.getElementById('message-box');

    // --- Game Messages ---
    const messages = {
        lowConnection: [
            "Folla, our connection is fading! Quick, catch some focus!",
            "Hoksha, don't lose focus now! I'm still here.",
            "Careful, Hoksha! We can't let the connection drop."
        ],
        highFocus: [
            "Yes, Hoksha! You're doing great. This is the effort I missed.",
            "Amazing focus! See how strong our connection can be, Folla?",
            "Another milestone! You're really trying, and I see it."
        ],
        gameOver: [
            "I lost focus... just like before. I'm so sorry, Folla. I'll try again.",
            "The connection dropped because I wasn't there. This won't happen again in real life."
        ],
        win: [
            "We did it! This is our new beginning, Folla. A promise of constant focus.",
            "Our connection is stronger than ever. Thank you for giving Hoksha another chance."
        ]
    };

    // --- Game State ---
    let score = 0;
    let connection = 100;
    let gameOver = false;
    let gameLoopId;
    let lastMilestone = 0;
    let lowConnectionWarningShown = false;
    let messageTimeout;

    // --- Game Objects ---
    const catcher = {
        x: canvas.width / 2 - 50,
        y: canvas.height - 30,
        width: 100,
        height: 20,
        speed: 15,
        color: '#ffaf40'
    };
    let items = [];
    const itemRadius = 15;
    const itemSpawnInterval = 1000;

    // --- Keyboard Input ---
    const keys = { right: false, left: false };
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') keys.right = true;
        if (e.key === 'ArrowLeft') keys.left = true;
    });
    document.addEventListener('keyup', (e) => {
        if (e.key === 'ArrowRight') keys.right = false;
        if (e.key === 'ArrowLeft') keys.left = false;
    });

    // --- Message Display ---
    function displayMessage(type) {
        clearTimeout(messageTimeout);
        const messageArray = messages[type];
        const message = messageArray[Math.floor(Math.random() * messageArray.length)];
        messageBoxEl.textContent = message;

        // Don't clear final game over/win messages
        if (type !== 'gameOver' && type !== 'win') {
            messageTimeout = setTimeout(() => messageBoxEl.textContent = '', 3000);
        }
    }

    // --- Game Logic ---
    function update() {
        if (gameOver) return;

        // Move catcher
        if (keys.right && catcher.x < canvas.width - catcher.width) catcher.x += catcher.speed;
        if (keys.left && catcher.x > 0) catcher.x -= catcher.speed;

        // Update items
        items.forEach((item, index) => {
            item.y += item.speed;
            if (item.y + itemRadius > catcher.y && item.x > catcher.x && item.x < catcher.x + catcher.width) {
                items.splice(index, 1);
                score += 10;
                connection = Math.min(100, connection + 15);

                // High focus reward check
                if (score >= lastMilestone + 100) {
                    lastMilestone += 100;
                    displayMessage('highFocus');
                }
                // Win condition
                if (score >= 500) {
                    gameOver = true;
                    displayMessage('win');
                }
            } else if (item.y + itemRadius > canvas.height) {
                items.splice(index, 1);
            }
        });

        // Deplete connection
        connection -= 0.1;

        // Low connection warning
        if (connection < 30 && !lowConnectionWarningShown) {
            displayMessage('lowConnection');
            lowConnectionWarningShown = true;
        } else if (connection >= 30) {
            lowConnectionWarningShown = false;
        }

        // Game over check
        if (connection <= 0) {
            connection = 0;
            gameOver = true;
            displayMessage('gameOver');
        }

        // Update UI
        scoreEl.textContent = score;
        connectionLevelEl.style.width = `${connection}%`;
    }

    // --- Drawing ---
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = catcher.color;
        ctx.fillRect(catcher.x, catcher.y, catcher.width, catcher.height);
        items.forEach(item => {
            ctx.beginPath();
            ctx.arc(item.x, item.y, itemRadius, 0, Math.PI * 2);
            ctx.fillStyle = item.color;
            ctx.fill();
            ctx.closePath();
        });
    }

    // --- Item Spawning ---
    function spawnItem() {
        const x = Math.random() * (canvas.width - itemRadius * 2) + itemRadius;
        items.push({
            x: x,
            y: -itemRadius,
            speed: 2 + Math.random() * 2,
            color: `hsl(${Math.random() * 60 + 180}, 100%, 70%)`
        });
    }

    // --- Main Loop ---
    function gameLoop() {
        update();
        draw();
        if (!gameOver) {
            requestAnimationFrame(gameLoop);
        }
    }

    // --- Start Game ---
    const itemSpawnerId = setInterval(() => {
        if (!gameOver) spawnItem();
        else clearInterval(itemSpawnerId);
    }, itemSpawnInterval);

    gameLoop();
});