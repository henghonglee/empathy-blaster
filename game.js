// Empathy Blaster Game Logic

class InfiniteAscent {
    constructor() {
        this.score = 0;
        this.timer = 30;
        this.gameActive = false;
        this.words = [];
        this.wordElements = [];
        this.shooting = false;
        this.shootStartTime = 0;
        this.leaderboard = this.loadLeaderboard();
        this.gameWords = [];
        this.hitWords = [];
        this.missedWords = [];
        this.occupiedColumns = new Set(); // Track which columns have words or bullets
        this.numColumns = 8; // Divide screen into 8 vertical columns
        this.spawnTimer = 1.3; // Spawn 1-2 words every 1.3 seconds

        this.initializeElements();
        this.bindEvents();
        this.initializeAudio();
    }

    initializeElements() {
        // Screens
        this.introScreen = document.getElementById('intro-screen');
        this.gameplayScreen = document.getElementById('gameplay-screen');
        this.gameEndScreen = document.getElementById('game-end-screen');
        this.leaderboardScreen = document.getElementById('leaderboard-screen');
        this.feedbackScreen = document.getElementById('feedback-screen');

        // Game UI (some elements are inside gameplay screen, will be found after screen switch)
        this.timerElement = document.getElementById('timer');
        this.scoreElement = document.getElementById('score');
        this.finalScoreElement = document.getElementById('final-score');
        this.finalRankElement = document.getElementById('final-rank');

        // Buttons
        this.startGameBtn = document.getElementById('start-game-btn');
        this.viewLeaderboardBtn = document.getElementById('view-leaderboard-btn');
        this.submitScoreBtn = document.getElementById('submit-score-btn');
        this.backToIntroBtn = document.getElementById('back-to-intro-btn');
        this.backToLeaderboardBtn = document.getElementById('back-to-leaderboard-btn');
        this.resetLeaderboardBtn = document.getElementById('reset-leaderboard-btn');

        // Inputs
        this.playerNameInput = document.getElementById('player-name');

        // Lists
        this.leaderboardTable = document.getElementById('leaderboard-table');
        this.empathyWordsList = document.getElementById('human-words-list');
        this.triggerWordsList = document.getElementById('robot-words-list');
    }

    initializeGameplayElements() {
        // Find elements that are inside the gameplay screen
        this.wordsContainer = document.getElementById('words-container');
        this.spaceship = document.getElementById('spaceship');

    }

    bindEvents() {
        // Button events
        if (this.startGameBtn) {
            this.startGameBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.startGame();
            });
        }

        if (this.viewLeaderboardBtn) {
            this.viewLeaderboardBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showLeaderboard();
            });
        }
        this.submitScoreBtn.addEventListener('click', () => this.submitScore());
        this.backToIntroBtn.addEventListener('click', () => this.showIntro());
        this.backToLeaderboardBtn.addEventListener('click', () => this.showLeaderboard());
        this.resetLeaderboardBtn.addEventListener('click', () => this.resetLeaderboard());

        // Touch/click events for ship movement and shooting
        this.gameplayScreen.addEventListener('mousedown', (e) => {
            this.shooting = true;
            this.moveShip(e);
        });
        this.gameplayScreen.addEventListener('mouseup', (e) => {
            this.shooting = false;
        });
        this.gameplayScreen.addEventListener('mousemove', (e) => {
            if (this.shooting) {
                this.moveShip(e);
            }
        });
        this.gameplayScreen.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.shooting = true;
            this.moveShip(e.touches[0]);
        });
        this.gameplayScreen.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.shooting = false;
        });
        this.gameplayScreen.addEventListener('touchmove', (e) => {
            e.preventDefault();
            if (this.shooting) {
                this.moveShip(e.touches[0]);
            }
        });

        // Input events
        this.playerNameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.submitScore();
            }
        });
    }

    initializeAudio() {
        this.backgroundMusic = document.getElementById('background-music');
        this.laserSound = document.getElementById('laser-sound');
        this.hitPositiveSound = document.getElementById('hit-positive-sound');
        this.hitNegativeSound = document.getElementById('hit-negative-sound');
        this.missionCompleteSound = document.getElementById('mission-complete-sound');

        // Audio files would be loaded here
        // For now, we'll just prepare the audio elements
    }

    showScreen(screen) {
        // Hide all screens
        [this.introScreen, this.gameplayScreen, this.gameEndScreen, this.leaderboardScreen, this.feedbackScreen]
            .forEach(s => s.classList.remove('active'));

        // Show target screen
        screen.classList.add('active');
    }

    showIntro() {
        this.showScreen(this.introScreen);
        this.stopBackgroundMusic();
    }

    showLeaderboard() {
        this.showScreen(this.leaderboardScreen);
        this.updateLeaderboardDisplay();
    }

    startGame() {
        this.score = 0;
        this.timer = 30;
        this.gameActive = true;
        this.words = [];
        this.wordElements = [];
        this.bullets = [];
            this.hitWords = [];
            this.missedWords = [];
        this.shooting = false; // Reset shooting state
        this.lastShotTime = 0;
        this.shootInterval = 150; // milliseconds between shots - faster firing
        this.occupiedColumns.clear(); // Reset column occupancy
        this.spawnTimer = 1.3; // Reset spawn timer

        // Generate words for this game
        this.gameWords = getRandomWords(20); // Generate more words than needed

        this.updateScore();
        this.updateTimer();
        this.showScreen(this.gameplayScreen);

        // Now that screen is visible, find the gameplay elements
        this.initializeGameplayElements();

        // Initialize ship position to center AFTER screen switch
        const gameRect = this.gameplayScreen.getBoundingClientRect();
        const centerX = gameRect.width / 2 - 30;
        if (this.spaceship) {
            this.spaceship.style.left = `${centerX}px`;
        }

        // Initialize bullet system
        this.startBackgroundMusic();
        this.startGameLoop();
    }

    spawnWords(fastMode = false) {
        const maxWords = 10; // Allow more words on screen for testing
        const currentWords = this.wordElements.filter(el => !el.classList.contains('hit')).length;

        if (currentWords >= maxWords) return;

        // Spawn 1 or 2 words randomly, each on different horizontal planes
        const wordsToSpawn = Math.random() < 0.5 ? 1 : 2;
        const verticalOffsets = [-50, 0, 50]; // Different starting heights for horizontal planes

        for (let i = 0; i < wordsToSpawn; i++) {
            // Get words that are not currently on screen
            const wordsOnScreen = this.wordElements
                .filter(el => !el.classList.contains('hit') && !el.classList.contains('destroyed'))
                .map(el => el.textContent);

            const availableWords = this.gameWords.filter(wordData =>
                !wordsOnScreen.includes(wordData.text)
            );

            // If no words are available (all are on screen), don't spawn this word
            if (availableWords.length === 0) continue;

            // Get a random word from available words
            const randomIndex = Math.floor(Math.random() * availableWords.length);
            const wordData = availableWords[randomIndex];
            const verticalOffset = verticalOffsets[i % verticalOffsets.length];
            this.createWordElement(wordData, verticalOffset);
        }
    }

    createWordElement(wordData, verticalOffset = -50) {
        const wordElement = document.createElement('div');
        wordElement.className = `word ${wordData.type}`;
        wordElement.textContent = wordData.text;
        wordElement.dataset.type = wordData.type;
        wordElement.dataset.points = wordData.points;
        wordElement.dataset.health = 5; // Words need 5 hits to be destroyed
        wordElement.dataset.maxHealth = 5;

        // Calculate actual word width based on text content and styling
        const tempDiv = document.createElement('div');
        tempDiv.className = 'word';
        tempDiv.textContent = wordData.text;
        tempDiv.style.position = 'absolute';
        tempDiv.style.visibility = 'hidden';
        document.body.appendChild(tempDiv);

        const wordWidth = tempDiv.offsetWidth;
        const wordHeight = tempDiv.offsetHeight;

        document.body.removeChild(tempDiv);

        // Find an unoccupied column
        let columnIndex = -1;
        let attempts = 0;
        const columnWidth = window.innerWidth / this.numColumns;

        do {
            // Try random columns
            const randomColumn = Math.floor(Math.random() * this.numColumns);
            if (!this.isColumnOccupied(randomColumn)) {
                columnIndex = randomColumn;
                break;
            }
            attempts++;
        } while (attempts < this.numColumns * 2); // Try up to 2 full passes through columns

        // If no column is available, use the first available or force spawn in column 0
        if (columnIndex === -1) {
            for (let i = 0; i < this.numColumns; i++) {
                if (!this.isColumnOccupied(i)) {
                    columnIndex = i;
                    break;
                }
            }
            // If still no column, force spawn in column 0 (shouldn't happen with proper cleanup)
            if (columnIndex === -1) {
                columnIndex = 0;
            }
        }

        // Position word in the chosen column, trying multiple positions to avoid overlap
        let x = 0;
        let positionFound = false;
        const maxAttempts = 5; // Try up to 5 different positions in the column

        for (let attempt = 0; attempt < maxAttempts; attempt++) {
            // Try different positions within the column (left, center, right, and random variations)
            let columnPosition;
            if (attempt === 0) {
                columnPosition = 0.5; // Center
            } else if (attempt === 1) {
                columnPosition = 0.25; // Left quarter
            } else if (attempt === 2) {
                columnPosition = 0.75; // Right quarter
            } else {
                columnPosition = 0.2 + Math.random() * 0.6; // Random between 0.2 and 0.8
            }

            const columnCenter = (columnIndex + columnPosition) * columnWidth;
            x = Math.max(50, Math.min(columnCenter - wordWidth / 2, window.innerWidth - wordWidth - 50));

            // Check if this position overlaps with existing words
            if (!this.checkWordOverlap(x, verticalOffset, wordWidth, wordHeight)) {
                positionFound = true;
                break;
            }
        }

        // If no good position found in this column, try a different column
        if (!positionFound) {
            // Try adjacent columns
            const adjacentColumns = [columnIndex - 1, columnIndex + 1, columnIndex - 2, columnIndex + 2];
            for (const adjColumn of adjacentColumns) {
                if (adjColumn >= 0 && adjColumn < this.numColumns && !this.isColumnOccupied(adjColumn)) {
                    const columnCenter = (adjColumn + 0.5) * columnWidth;
                    x = Math.max(50, Math.min(columnCenter - wordWidth / 2, window.innerWidth - wordWidth - 50));

                    if (!this.checkWordOverlap(x, verticalOffset, wordWidth, wordHeight)) {
                        columnIndex = adjColumn;
                        positionFound = true;
                        break;
                    }
                }
            }
        }

        // If still no position found, force place it (should be very rare)
        if (!positionFound) {
            const columnCenter = (columnIndex + 0.5) * columnWidth;
            x = Math.max(50, Math.min(columnCenter - wordWidth / 2, window.innerWidth - wordWidth - 50));
        }

        wordElement.style.left = `${x}px`;
        wordElement.style.top = `${verticalOffset}px`;
        wordElement.dataset.columnIndex = columnIndex;

        // Mark column as occupied
        this.setColumnOccupied(columnIndex, true);
        wordElement.addEventListener('click', () => this.hitWord(wordElement));

        this.wordsContainer.appendChild(wordElement);
        this.wordElements.push(wordElement);

        // Remove word when it reaches bottom
        setTimeout(() => {
            if (wordElement.parentNode && !wordElement.classList.contains('hit') && !wordElement.classList.contains('destroyed')) {
                this.missWord(wordElement);
                wordElement.remove();
                this.wordElements = this.wordElements.filter(el => el !== wordElement);

                // Free up the column when word is missed
                const columnIndex = parseInt(wordElement.dataset.columnIndex);
                if (!isNaN(columnIndex)) {
                    // Check if any other words are still in this column
                    const wordsInColumn = this.wordElements.filter(el =>
                        parseInt(el.dataset.columnIndex) === columnIndex &&
                        !el.classList.contains('destroyed')
                    );

                    // Only free the column if no words remain and no bullets are in it
                    if (wordsInColumn.length === 0) {
                        const bulletsInColumn = this.bullets.filter(bullet => {
                            const bulletRect = bullet.element.getBoundingClientRect();
                            const bulletColumn = this.getColumnIndex(bulletRect.left + bulletRect.width / 2);
                            return bulletColumn === columnIndex;
                        });

                        if (bulletsInColumn.length === 0) {
                            this.setColumnOccupied(columnIndex, false);
                        }
                    }
                }
            }
        }, 6000); // 6 seconds to match CSS animation
    }

    moveShip(event) {
        if (!this.gameActive || !this.spaceship) return;

        const rect = this.gameplayScreen.getBoundingClientRect();
        const x = event.clientX - rect.left;

        // Move ship horizontally to follow touch/click position
        const shipX = Math.max(30, Math.min(x - 30, rect.width - 90)); // Keep ship in bounds
        this.spaceship.style.left = `${shipX}px`;
    }

    startGameLoop() {
        this.gameInterval = setInterval(() => {
            this.timer -= 0.1;
            this.updateTimer();

            if (this.timer <= 0) {
                this.endGame();
            }
            // Deterministic spawning: 1-2 words every 1.3 seconds
            this.spawnTimer -= 0.1; // Decrement by game loop interval (0.1 seconds)
            if (this.spawnTimer <= 0) {
                this.spawnWords();
                this.spawnTimer = 1.5; // Reset timer for next spawn
            }

            // Shoot bullets only when mouse is held down
            if (this.shooting) {
                this.shootBullet();
            }

            // Move and check bullet collisions
            this.updateBullets();
            this.checkBulletHits();
        }, 100);
    }

    shootBullet() {
        if (!this.spaceship) return;

        const currentTime = Date.now();
        if (currentTime - this.lastShotTime >= this.shootInterval) {
            this.lastShotTime = currentTime;

            const bullet = {
                x: this.spaceship.offsetLeft + this.spaceship.offsetWidth / 2 - 2, // Center of spaceship
                y: this.spaceship.offsetTop,
                element: null
            };

            // Create bullet element
            const bulletElement = document.createElement('div');
            bulletElement.className = 'bullet';
            bulletElement.style.left = `${bullet.x}px`;
            bulletElement.style.top = `${bullet.y}px`;

            this.wordsContainer.appendChild(bulletElement);
            bullet.element = bulletElement;

            this.bullets.push(bullet);
        }
    }

    updateBullets() {
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            const bullet = this.bullets[i];
            bullet.y -= 32; // Move bullet upward - much faster speed

            // Update element position
            if (bullet.element) {
                bullet.element.style.top = `${bullet.y}px`;
            }

                // Remove bullet if it goes off screen
                if (bullet.y < -20) {
                    if (bullet.element && bullet.element.parentNode) {
                        bullet.element.parentNode.removeChild(bullet.element);
                    }

                    // Check if we can free up a column when bullet leaves
                    const bulletColumn = this.getColumnIndex(bullet.x + 2); // 2 is half bullet width
                    if (!isNaN(bulletColumn)) {
                        // Check if any other bullets are still in this column
                        const bulletsInColumn = this.bullets.filter(b =>
                            b !== bullet && this.getColumnIndex(b.x + 2) === bulletColumn
                        );

                        // Check if any words are still in this column
                        const wordsInColumn = this.wordElements.filter(el =>
                            parseInt(el.dataset.columnIndex) === bulletColumn &&
                            !el.classList.contains('destroyed')
                        );

                        // Only free the column if no bullets or words remain
                        if (bulletsInColumn.length === 0 && wordsInColumn.length === 0) {
                            this.setColumnOccupied(bulletColumn, false);
                        }
                    }

                    this.bullets.splice(i, 1);
                }
        }
    }

    checkBulletHits() {
        if (!this.gameplayScreen) return;

        const gameRect = this.gameplayScreen.getBoundingClientRect();

        for (let bulletIndex = this.bullets.length - 1; bulletIndex >= 0; bulletIndex--) {
            const bullet = this.bullets[bulletIndex];
            if (!bullet.element) continue;

            const bulletRect = bullet.element.getBoundingClientRect();

            for (let wordIndex = this.wordElements.length - 1; wordIndex >= 0; wordIndex--) {
                const wordElement = this.wordElements[wordIndex];
                // Allow hitting words that are already hit (but not destroyed)
                if (wordElement.classList.contains('destroyed')) continue;

                const wordRect = wordElement.getBoundingClientRect();

                // Check collision between bullet and word
                if (this.rectsIntersect(bulletRect, wordRect)) {
                    this.hitWord(wordElement);

                    // Remove bullet
                    if (bullet.element && bullet.element.parentNode) {
                        bullet.element.parentNode.removeChild(bullet.element);
                    }

                    // Check if we can free up a column when bullet hits word
                    const bulletColumn = this.getColumnIndex(bulletRect.left + bulletRect.width / 2);
                    if (!isNaN(bulletColumn)) {
                        // Check if any other bullets are still in this column (excluding this one)
                        const bulletsInColumn = this.bullets.filter(b =>
                            b !== bullet && this.getColumnIndex(b.element.getBoundingClientRect().left + bulletRect.width / 2) === bulletColumn
                        );

                        // Check if any words are still in this column (including the one we just hit if it didn't get destroyed)
                        const wordsInColumn = this.wordElements.filter(el =>
                            parseInt(el.dataset.columnIndex) === bulletColumn &&
                            !el.classList.contains('destroyed')
                        );

                        // Only free the column if no bullets or words remain
                        if (bulletsInColumn.length === 0 && wordsInColumn.length === 0) {
                            this.setColumnOccupied(bulletColumn, false);
                        }
                    }

                    this.bullets.splice(bulletIndex, 1);
                    break; // Exit word loop since bullet is gone
                }
            }
        }
    }

    checkWordOverlap(x, y, width, height) {
        // Check if the proposed word position overlaps with any existing words
        for (const existingWord of this.wordElements) {
            if (existingWord.classList.contains('hit')) continue;

            const existingRect = existingWord.getBoundingClientRect();
            const newRect = {
                left: x,
                right: x + width,
                top: y,
                bottom: y + height
            };

            if (this.rectsIntersect(newRect, existingRect)) {
                return true; // Overlap detected
            }
        }
        return false; // No overlap
    }

    rectsIntersect(rect1, rect2) {
        return !(rect1.right < rect2.left ||
                rect1.left > rect2.right ||
                rect1.bottom < rect2.top ||
                rect1.top > rect2.bottom);
    }

    // Get column index for a given x position
    getColumnIndex(x) {
        const screenWidth = window.innerWidth;
        const columnWidth = screenWidth / this.numColumns;
        return Math.floor(x / columnWidth);
    }

    // Check if a column is occupied by words or bullets
    isColumnOccupied(columnIndex) {
        return this.occupiedColumns.has(columnIndex);
    }

    // Mark a column as occupied or free
    setColumnOccupied(columnIndex, occupied) {
        if (occupied) {
            this.occupiedColumns.add(columnIndex);
        } else {
            this.occupiedColumns.delete(columnIndex);
        }
    }

    hitWord(wordElement) {
        console.log('Before hit - word position:', wordElement.style.top, 'animation state:', wordElement.style.animationPlayState);
        const currentHealth = parseInt(wordElement.dataset.health);
        const maxHealth = parseInt(wordElement.dataset.maxHealth);
        const points = parseInt(wordElement.dataset.points);
        const type = wordElement.dataset.type;

        // Reduce health
        const newHealth = currentHealth - 1;
        wordElement.dataset.health = newHealth;

        // Only award points when word is completely destroyed
        if (newHealth <= 0) {
            this.score += points;
            this.updateScore();
        }

        // Update visual damage effect
        this.updateWordDamage(wordElement, newHealth, maxHealth);

        // Visual feedback
        this.showHitEffect(wordElement, type);

        console.log('After hit - word position:', wordElement.style.top, 'animation state:', wordElement.style.animationPlayState, 'classes:', wordElement.className);

        // Play appropriate sound
        this.playSound(type === 'empathy' ? 'hit-positive' : 'hit-negative');

        if (newHealth <= 0) {
            // Stop the downward animation and keep word in place
            wordElement.style.animationPlayState = 'paused';
            // Word is destroyed with explosion effect
            this.createExplosion(wordElement);

            // Track destroyed words for feedback
            this.hitWords.push({
                text: wordElement.textContent,
                type: type,
                points: points,
                correct: (type === 'empathy' && points > 0) || (type === 'trigger' && points < 0)
            });

            // Remove word after explosion animation and free up column
            setTimeout(() => {
                if (wordElement.parentNode) {
                    wordElement.remove();
                    this.wordElements = this.wordElements.filter(el => el !== wordElement);

                    // Free up the column
                    const columnIndex = parseInt(wordElement.dataset.columnIndex);
                    if (!isNaN(columnIndex)) {
                        // Check if any other words are still in this column
                        const wordsInColumn = this.wordElements.filter(el =>
                            parseInt(el.dataset.columnIndex) === columnIndex &&
                            !el.classList.contains('destroyed')
                        );

                        // Only free the column if no words remain and no bullets are in it
                        if (wordsInColumn.length === 0) {
                            const bulletsInColumn = this.bullets.filter(bullet => {
                                const bulletRect = bullet.element.getBoundingClientRect();
                                const bulletColumn = this.getColumnIndex(bulletRect.left + bulletRect.width / 2);
                                return bulletColumn === columnIndex;
                            });

                            if (bulletsInColumn.length === 0) {
                                this.setColumnOccupied(columnIndex, false);
                            }
                        }
                    }
                }
            }, 800); // Longer timeout for explosion animation
        }
    }

    updateWordDamage(wordElement, currentHealth, maxHealth) {
        // Temporarily disable damage effects to see if they're causing repositioning
        return;

        const damageRatio = (maxHealth - currentHealth) / maxHealth;

        // Add damage classes based on health
        wordElement.classList.remove('damage-1', 'damage-2', 'damage-3', 'damage-4');

        if (currentHealth <= 4 && currentHealth > 3) {
            wordElement.classList.add('damage-1');
        } else if (currentHealth <= 3 && currentHealth > 2) {
            wordElement.classList.add('damage-2');
        } else if (currentHealth <= 2 && currentHealth > 1) {
            wordElement.classList.add('damage-3');
        } else if (currentHealth <= 1) {
            wordElement.classList.add('damage-4');
        }

        // Reduce opacity based on damage
        // const opacity = 0.5 + (currentHealth / maxHealth) * 0.5;
        // wordElement.style.opacity = opacity;
    }

    missWord(wordElement) {
        const type = wordElement.dataset.type;
        const points = parseInt(wordElement.dataset.points);

        // Track missed words for feedback
        this.missedWords.push({
            text: wordElement.textContent,
            type: type,
            points: points,
            correct: false
        });     
    }

    createExplosion(wordElement) {
        const rect = wordElement.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        if (wordElement.dataset.type === 'trigger') {
            // Warning signs and -2 symbol for trigger words (negative reinforcement)
            this.createWarningExplosion(centerX, centerY);
            this.createScoreSymbol(centerX, centerY - 40, '-2', 'negative'); // Position above warning
        } else {
            // Normal particles for empathy words
            const particleCount = 200;
            for (let i = 0; i < particleCount; i++) {
                this.createExplosionParticle(centerX, centerY, wordElement.dataset.type);
            }
            // Add +3 symbol for empathy words
            this.createScoreSymbol(centerX, centerY, '+3', 'positive');
        }

        // Hide the original word immediately
        wordElement.style.opacity = '0';
        wordElement.style.transform = 'scale(0)';
        wordElement.style.transition = 'opacity 0.1s ease-out, transform 0.1s ease-out';
    }

    createExplosionParticle(centerX, centerY, wordType) {
        const particle = document.createElement('div');
        particle.className = `explosion-particle ${wordType}`;

        // Random direction and distance - more dramatic spread
        const angle = (Math.PI * 2 * Math.random());
        const distance = 80 + Math.random() * 150; // Larger explosion radius
        const targetX = centerX + Math.cos(angle) * distance;
        const targetY = centerY + Math.sin(angle) * distance;

        // Position particle at explosion center with transition properties
        particle.style.left = `${centerX - 15}px`; // 5px is half particle size (larger particles)
        particle.style.top = `${centerY - 15}px`;
        particle.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'; // More dramatic easing
        particle.style.opacity = '1';
        particle.style.transform = 'scale(1.5)'; // Start larger

        this.wordsContainer.appendChild(particle);

        // Force reflow to ensure initial styles are applied
        particle.offsetHeight;

        // Animate particle outward with rotation and scaling
        requestAnimationFrame(() => {
            const rotation = Math.random() * 360;
            particle.style.left = `${targetX - 5}px`;
            particle.style.top = `${targetY - 5}px`;
            particle.style.opacity = '0';
            particle.style.transform = `scale(0.3) rotate(${rotation}deg)`; // End smaller with rotation
        });

        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 850); // Longer animation time
    }

    createScoreSymbol(centerX, centerY, symbol, type) {
        const scoreElement = document.createElement('div');
        scoreElement.className = `score-symbol ${type}`;
        scoreElement.textContent = symbol;

        // Position at explosion center
        scoreElement.style.left = `${centerX - 25}px`;
        scoreElement.style.top = `${centerY - 25}px`;
        scoreElement.style.opacity = '1';
        scoreElement.style.transform = 'scale(0.5) translateY(0)';

        this.wordsContainer.appendChild(scoreElement);

        // Force reflow
        scoreElement.offsetHeight;

        // Animate: scale up, move up slightly, and fade out
        requestAnimationFrame(() => {
            scoreElement.style.transform = 'scale(1.5) translateY(-30px)';
            scoreElement.style.opacity = '0';
        });

        // Remove after animation
        setTimeout(() => {
            if (scoreElement.parentNode) {
                scoreElement.parentNode.removeChild(scoreElement);
            }
        }, 1000);
    }

    createWarningExplosion(centerX, centerY) {
        // Create central warning flash only
        const centralWarning = document.createElement('div');
        centralWarning.className = 'central-warning';
        centralWarning.textContent = '⚠';
        centralWarning.style.left = `${centerX - 25}px`;
        centralWarning.style.top = `${centerY - 25}px`;
        centralWarning.style.opacity = '1';
        centralWarning.style.transform = 'scale(0.1)';

        this.wordsContainer.appendChild(centralWarning);

        // Force reflow
        centralWarning.offsetHeight;

        // Animate central warning (scale up only, no rotation)
        requestAnimationFrame(() => {
            centralWarning.style.transform = 'scale(2)';
            centralWarning.style.opacity = '0';
        });

        // Remove central warning
        setTimeout(() => {
            if (centralWarning.parentNode) {
                centralWarning.parentNode.removeChild(centralWarning);
            }
        }, 1000);
    }

    showHitEffect(wordElement, type) {
        // Flash effect is handled by CSS animation
        // Could add particle effects here if desired
    }

    updateScore() {
        this.scoreElement.textContent = this.score;
    }

    updateTimer() {
        const timerValue = Math.ceil(this.timer);
        this.timerElement.textContent = timerValue + ' secs';
    }

    endGame() {
        this.gameActive = false;
        clearInterval(this.gameInterval);
        this.stopBackgroundMusic();

        // Calculate rank
        const rank = this.calculateRank();

        this.finalScoreElement.textContent = `Your Score: ${this.score}`;
        this.finalRankElement.textContent = `Your Rank: #${rank}`;

        this.showScreen(this.gameEndScreen);
        this.playSound('mission-complete');

        // Pre-fill name input
        this.playerNameInput.value = '';
        this.playerNameInput.placeholder = 'Name/Team Name';
        this.playerNameInput.focus();
    }

    calculateRank() {
        const scores = this.leaderboard.map(entry => entry.score);
        scores.push(this.score);
        scores.sort((a, b) => b - a);
        return scores.indexOf(this.score) + 1;
    }

    submitScore() {
        const playerName = this.playerNameInput.value.trim() || 'Anonymous';

        // Add to leaderboard
        this.leaderboard.push({
            name: playerName,
            score: this.score,
            timestamp: Date.now()
        });

        // Sort leaderboard by score (descending)
        this.leaderboard.sort((a, b) => b.score - a.score);

        // Keep only top 10
        this.leaderboard = this.leaderboard.slice(0, 10);

        // Save to localStorage
        this.saveLeaderboard();

        // Show feedback screen
        this.showFeedback();
    }

    showFeedback() {
        this.showScreen(this.feedbackScreen);

        // Clear previous content
        this.empathyWordsList.innerHTML = '';
        this.triggerWordsList.innerHTML = '';

        // Combine hit and missed words
        const allWords = [...this.hitWords, ...this.missedWords];

        // Separate by type and show results
        const empathyWords = allWords.filter(word => word.type === 'empathy');
        const triggerWords = allWords.filter(word => word.type === 'trigger');

        empathyWords.forEach(word => {
            const wordElement = document.createElement('div');
            wordElement.className = `feedback-word ${word.correct ? 'correct' : 'incorrect'}`;
            wordElement.textContent = word.text;
            this.empathyWordsList.appendChild(wordElement);
        });

        triggerWords.forEach(word => {
            const wordElement = document.createElement('div');
            wordElement.className = `feedback-word ${word.correct ? 'correct' : 'incorrect'}`;
            wordElement.textContent = word.text;
            this.triggerWordsList.appendChild(wordElement);
        });
    }

    updateLeaderboardDisplay() {
        this.leaderboardTable.innerHTML = '';

        this.leaderboard.forEach((entry, index) => {
            const entryElement = document.createElement('div');
            entryElement.className = 'leaderboard-entry';

            // Highlight if this is the player's recent score
            if (entry.timestamp && Date.now() - entry.timestamp < 30000) {
                entryElement.classList.add('highlight');
            }

            entryElement.innerHTML = `
                <span class="rank">#${index + 1}</span>
                <span class="name">${entry.name}</span>
                <span class="score">${entry.score}</span>
            `;

            this.leaderboardTable.appendChild(entryElement);
        });

        // Clear timestamps after display
        this.leaderboard.forEach(entry => delete entry.timestamp);
        this.saveLeaderboard();
    }

    loadLeaderboard() {
        const saved = localStorage.getItem('infiniteAscentLeaderboard');
        return saved ? JSON.parse(saved) : [];
    }

    saveLeaderboard() {
        localStorage.setItem('infiniteAscentLeaderboard', JSON.stringify(this.leaderboard));
    }

    resetLeaderboard() {
        if (confirm('Are you sure you want to reset the leaderboard? This action cannot be undone.')) {
            this.leaderboard = [];
            this.saveLeaderboard();
            this.updateLeaderboardDisplay();
        }
    }

    startBackgroundMusic() {
        // Background music would start here
        // this.backgroundMusic.play();
    }

    stopBackgroundMusic() {
        // this.backgroundMusic.pause();
        // this.backgroundMusic.currentTime = 0;
    }

    playSound(soundType) {
        // Audio playback would be handled here
        // switch(soundType) {
        //     case 'laser': this.laserSound.play(); break;
        //     case 'hit-positive': this.hitPositiveSound.play(); break;
        //     case 'hit-negative': this.hitNegativeSound.play(); break;
        //     case 'mission-complete': this.missionCompleteSound.play(); break;
        // }
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    const game = new InfiniteAscent();
});
