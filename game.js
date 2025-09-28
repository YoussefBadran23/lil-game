document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');

    // --- Game Constants ---
    const gravity = 0.5;
    const characterHokasha = "حوكشة";
    const characterFulla = "فُلّة";

    // --- Player (Hokasha) ---
    const player = {
        x: 50,
        y: 50,
        width: 40,
        height: 60,
        speed: 5,
        velocityX: 0,
        velocityY: 0,
        isJumping: true, // Start in the air
        color: 'blue'
    };

    // --- Platforms ---
    const platforms = [
        // Ground floor
        { x: 0, y: canvas.height - 20, width: canvas.width, height: 20, color: 'green' },
        // Mid platforms
        { x: 150, y: canvas.height - 100, width: 150, height: 15, color: 'green' },
        { x: 350, y: canvas.height - 180, width: 150, height: 15, color: 'green' },
        { x: 550, y: canvas.height - 250, width: 150, height: 15, color: 'green' }
    ];

    // --- Goal (Fulla) ---
    const goal = {
        x: 665, // Positioned on the last platform
        y: canvas.height - 250 - 50, // 50 is goal height
        width: 40,
        height: 50,
        color: 'pink'
    };

    let gameOver = false;

    // --- Keyboard Input ---
    const keys = {
        right: false,
        left: false,
        up: false
    };

    function handleKeyDown(e) {
        if (e.key === 'ArrowRight' || e.key === 'd') keys.right = true;
        if (e.key === 'ArrowLeft' || e.key === 'a') keys.left = true;
        if (e.key === 'ArrowUp' || e.key === 'w') keys.up = true;
    }

    function handleKeyUp(e) {
        if (e.key === 'ArrowRight' || e.key === 'd') keys.right = false;
        if (e.key === 'ArrowLeft' || e.key === 'a') keys.left = false;
        if (e.key === 'ArrowUp' || e.key === 'w') keys.up = false;
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);

    // --- Game Logic ---
    function update() {
        // Horizontal movement
        if (keys.right) {
            player.velocityX = player.speed;
        } else if (keys.left) {
            player.velocityX = -player.speed;
        } else {
            player.velocityX = 0;
        }

        // Jumping
        if (keys.up && !player.isJumping) {
            player.velocityY = -12;
            player.isJumping = true;
        }

        // Apply physics
        player.x += player.velocityX;
        player.velocityY += gravity;
        player.y += player.velocityY;

        // Collision detection with platforms
        platforms.forEach(platform => {
            if (
                player.velocityY >= 0 && // Only check when falling
                player.x < platform.x + platform.width &&
                player.x + player.width > platform.x &&
                player.y + player.height > platform.y &&
                player.y + player.height < platform.y + platform.height + player.velocityY
            ) {
                player.isJumping = false;
                player.y = platform.y - player.height;
                player.velocityY = 0;
            }
        });

        // Prevent player from going off-screen
        if (player.x < 0) player.x = 0;
        if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;

        // Check for goal collision
        if (
            player.x < goal.x + goal.width &&
            player.x + player.width > goal.x &&
            player.y < goal.y + goal.height &&
            player.y + player.height > goal.y
        ) {
            gameOver = true;
        }
    }

    // --- Drawing ---
    function draw() {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#87CEEB'; // Sky blue background
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw platforms
        platforms.forEach(platform => {
            ctx.fillStyle = platform.color;
            ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
        });

        // Draw Goal
        ctx.fillStyle = goal.color;
        ctx.fillRect(goal.x, goal.y, goal.width, goal.height);

        // Draw player
        ctx.fillStyle = player.color;
        ctx.fillRect(player.x, player.y, player.width, player.height);
    }

    function showWinMessage() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = 'white';
        ctx.font = 'bold 30px Cairo';
        ctx.textAlign = 'center';
        ctx.fillText(`لقد وصلت إلى ${characterFulla}!`, canvas.width / 2, canvas.height / 2 - 20);

        ctx.font = '20px Cairo';
        ctx.fillText("أنا آسف بجد، وبتمنى نبدأ من جديد.", canvas.width / 2, canvas.height / 2 + 20);
    }

    // --- Game Loop ---
    function gameLoop() {
        if (gameOver) {
            showWinMessage();
            return; // Stop the loop
        }
        update();
        draw();
        requestAnimationFrame(gameLoop);
    }

    // --- Start the game ---
    gameLoop();
});