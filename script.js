class TicTacToeGame {
            constructor() {
                // Game state variables
                this.currentPlayer = 'X';
                this.gameBoard = ['', '', '', '', '', '', '', '', ''];
                this.gameActive = true;
                this.gameStats = {
                    xWins: 0,
                    oWins: 0,
                    draws: 0
                };

                // Winning combinations for the tic-tac-toe board
                this.winningCombinations = [
                    [0, 1, 2], // Top row
                    [3, 4, 5], // Middle row
                    [6, 7, 8], // Bottom row
                    [0, 3, 6], // Left column
                    [1, 4, 7], // Middle column
                    [2, 5, 8], // Right column
                    [0, 4, 8], // Diagonal top-left to bottom-right
                    [2, 4, 6]  // Diagonal top-right to bottom-left
                ];

                // DOM elements
                this.gameCells = document.querySelectorAll('.game-cell');
                this.gameStatus = document.getElementById('gameStatus');
                this.resetButton = document.getElementById('resetButton');
                this.xWinsElement = document.getElementById('xWins');
                this.oWinsElement = document.getElementById('oWins');
                this.drawsElement = document.getElementById('draws');

                // Initialize the game
                this.initializeGame();
                this.loadGameStats();
            }

            // Initialize event listeners and game state
            initializeGame() {
                this.gameCells.forEach(cell => {
                    cell.addEventListener('click', (event) => this.handleCellClick(event));
                });

                this.resetButton.addEventListener('click', () => this.resetGame());
                this.updateGameStatus();
            }

            // Handle cell click events
            handleCellClick(event) {
                const clickedCell = event.target;
                const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

                // Check if cell is already filled or game is not active
                if (this.gameBoard[clickedCellIndex] !== '' || !this.gameActive) {
                    return;
                }

                // Update game state and UI
                this.gameBoard[clickedCellIndex] = this.currentPlayer;
                this.updateCellDisplay(clickedCell, this.currentPlayer);

                // Check for game end conditions
                this.checkGameResult();
            }

            // Update the visual display of a cell
            updateCellDisplay(cell, player) {
                cell.textContent = player;
                cell.classList.add('filled');
                
                if (player === 'X') {
                    cell.classList.add('player-x');
                } else {
                    cell.classList.add('player-o');
                }
            }

            // Check if the game has ended (win or draw)
            checkGameResult() {
                let gameWon = false;
                let winningCombination = null;

                // Check all winning combinations
                for (let combination of this.winningCombinations) {
                    const [a, b, c] = combination;
                    if (this.gameBoard[a] && 
                        this.gameBoard[a] === this.gameBoard[b] && 
                        this.gameBoard[a] === this.gameBoard[c]) {
                        gameWon = true;
                        winningCombination = combination;
                        break;
                    }
                }

                if (gameWon) {
                    this.handleGameWin(winningCombination);
                    return;
                }

                // Check for draw
                if (!this.gameBoard.includes('')) {
                    this.handleGameDraw();
                    return;
                }

                // Continue game - switch players
                this.switchPlayer();
                this.updateGameStatus();
            }

            // Handle game win scenario
            handleGameWin(winningCombination) {
                this.gameActive = false;
                this.gameStatus.innerHTML = `<span class="winner-message">Player ${this.currentPlayer} Wins!</span>`;
                
                // Highlight winning cells
                winningCombination.forEach(index => {
                    this.gameCells[index].classList.add('winning-cell');
                });

                // Update statistics
                if (this.currentPlayer === 'X') {
                    this.gameStats.xWins++;
                    this.xWinsElement.textContent = this.gameStats.xWins;
                } else {
                    this.gameStats.oWins++;
                    this.oWinsElement.textContent = this.gameStats.oWins;
                }

                this.saveGameStats();
            }

            // Handle game draw scenario
            handleGameDraw() {
                this.gameActive = false;
                this.gameStatus.innerHTML = `<span class="winner-message">It's a Draw!</span>`;
                
                // Update statistics
                this.gameStats.draws++;
                this.drawsElement.textContent = this.gameStats.draws;
                this.saveGameStats();
            }

            // Switch between players
            switchPlayer() {
                this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
            }

            // Update the game status display
            updateGameStatus() {
                if (this.gameActive) {
                    this.gameStatus.innerHTML = `<span class="current-player">Player ${this.currentPlayer}'s Turn</span>`;
                }
            }

            // Reset the game to initial state
            resetGame() {
                this.currentPlayer = 'X';
                this.gameBoard = ['', '', '', '', '', '', '', '', ''];
                this.gameActive = true;

                // Clear all cells
                this.gameCells.forEach(cell => {
                    cell.textContent = '';
                    cell.classList.remove('filled', 'player-x', 'player-o', 'winning-cell');
                });

                this.updateGameStatus();
            }

            // Save game statistics to local storage
            saveGameStats() {
                try {
                    // Since localStorage is not supported in Claude artifacts,
                    // we'll just keep stats in memory for this session
                    console.log('Game stats saved:', this.gameStats);
                } catch (error) {
                    console.log('Stats will reset on page reload');
                }
            }

            // Load game statistics from local storage
            loadGameStats() {
                try {
                    // Since localStorage is not supported in Claude artifacts,
                    // we'll start with fresh stats each session
                    this.updateStatsDisplay();
                } catch (error) {
                    console.log('Starting with fresh stats');
                }
            }

            // Update the statistics display
            updateStatsDisplay() {
                this.xWinsElement.textContent = this.gameStats.xWins;
                this.oWinsElement.textContent = this.gameStats.oWins;
                this.drawsElement.textContent = this.gameStats.draws;
            }
        }

        // Initialize the game when the page loads
        document.addEventListener('DOMContentLoaded', () => {
            new TicTacToeGame();
        });