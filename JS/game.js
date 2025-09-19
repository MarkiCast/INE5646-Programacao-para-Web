// Configuração do jogo
let currentPlayer = 'red';
let gameBoard = Array(8).fill().map(() => Array(8).fill(null));
let selectedPiece = null;
let gameMode = 'bot'; // 'bot' ou 'human'
let redScore = 12;
let blackScore = 12;
let mustCapture = false;
let captureSequence = [];
let lastMove = null; // Para indicar a última jogada

// Inicializar tabuleiro lógico
function inicializarTabuleiro() {
    gameBoard = Array(8).fill().map(() => Array(8).fill(null));
    
    // Peças vermelhas (jogador)
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 8; col++) {
            if ((row + col) % 2 === 1) {
                gameBoard[row][col] = { color: 'red', isKing: false };
            }
        }
    }
    
    // Peças pretas (bot)
    for (let row = 5; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            if ((row + col) % 2 === 1) {
                gameBoard[row][col] = { color: 'black', isKing: false };
            }
        }
    }
}

// Função para criar o tabuleiro visual
function criarTabuleiro() {
    const board = document.getElementById('tabuleiro');
    board.innerHTML = '';
    
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const square = document.createElement('div');
            square.className = 'square';
            square.dataset.row = row;
            square.dataset.col = col;
            
            if ((row + col) % 2 === 0) {
                square.classList.add('light');
            } else {
                square.classList.add('dark');
            }
            
            square.onclick = () => handleSquareClick(row, col);
            board.appendChild(square);
        }
    }
    atualizarTabuleiro();
}

// Atualizar tabuleiro visual
function atualizarTabuleiro() {
    // Limpar todas as classes especiais
    document.querySelectorAll('.square').forEach(square => {
        square.classList.remove('selected', 'possible-move', 'last-move');
        square.innerHTML = '';
    });
    
    // Adicionar peças
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const square = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
            
            if (gameBoard[row][col]) {
                const piece = document.createElement('div');
                piece.className = `piece ${gameBoard[row][col].color}`;
                if (gameBoard[row][col].isKing) {
                    piece.classList.add('king');
                    piece.innerHTML = '♔';
                }
                square.appendChild(piece);
            }
        }
    }
    
    // Marcar última jogada
    if (lastMove) {
        const fromSquare = document.querySelector(`[data-row="${lastMove.from.row}"][data-col="${lastMove.from.col}"]`);
        const toSquare = document.querySelector(`[data-row="${lastMove.to.row}"][data-col="${lastMove.to.col}"]`);
        if (fromSquare) fromSquare.classList.add('last-move');
        if (toSquare) toSquare.classList.add('last-move');
    }
}

// Lidar com clique na casa
function handleSquareClick(row, col) {
    if (currentPlayer === 'black' && gameMode === 'bot') return;
    
    const piece = gameBoard[row][col];
    
    if (selectedPiece) {
        if (piece && piece.color === currentPlayer) {
            // Selecionar nova peça
            selecionarPeca(row, col);
        } else {
            // Tentar mover
            tentarMovimento(selectedPiece.row, selectedPiece.col, row, col);
        }
    } else if (piece && piece.color === currentPlayer) {
        selecionarPeca(row, col);
    }
}

// Selecionar peça
function selecionarPeca(row, col) {
    document.querySelectorAll('.square').forEach(s => s.classList.remove('selected', 'possible-move'));
    
    if (gameBoard[row][col] && gameBoard[row][col].color === currentPlayer) {
        selectedPiece = { row, col };
        const square = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
        square.classList.add('selected');
        
        // Mostrar movimentos possíveis
        mostrarMovimentosPossiveis(row, col);
    }
}

// Mostrar movimentos possíveis
function mostrarMovimentosPossiveis(row, col) {
    document.querySelectorAll('.possible-move').forEach(s => s.classList.remove('possible-move'));
    
    const moves = obterMovimentosValidos(row, col);
    moves.forEach(move => {
        const square = document.querySelector(`[data-row="${move.row}"][data-col="${move.col}"]`);
        square.classList.add('possible-move');
    });
}

// Obter movimentos válidos para uma peça (CORRIGIDO para damas)
function obterMovimentosValidos(row, col) {
    const piece = gameBoard[row][col];
    if (!piece) return [];
    
    let moves = [];
    
    // Verificar capturas obrigatórias primeiro
    const captures = obterCapturasPossiveis(row, col);
    if (captures.length > 0) {
        return captures;
    }
    
    // Movimentos normais
    if (piece.isKing) {
        // Dama pode mover em qualquer direção diagonal até encontrar obstáculo
        const directions = [[-1,-1], [-1,1], [1,-1], [1,1]];
        
        directions.forEach(([dr, dc]) => {
            for (let i = 1; i < 8; i++) {
                const newRow = row + (dr * i);
                const newCol = col + (dc * i);
                
                if (newRow < 0 || newRow >= 8 || newCol < 0 || newCol >= 8) break;
                if (gameBoard[newRow][newCol]) break; // Obstáculo encontrado
                
                moves.push({ row: newRow, col: newCol, isCapture: false });
            }
        });
    } else {
        // Peça normal - apenas uma casa
        const directions = piece.color === 'red' ? [[1,-1], [1,1]] : [[-1,-1], [-1,1]];
        
        directions.forEach(([dr, dc]) => {
            const newRow = row + dr;
            const newCol = col + dc;
            
            if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8 && !gameBoard[newRow][newCol]) {
                moves.push({ row: newRow, col: newCol, isCapture: false });
            }
        });
    }
    
    return moves;
}

// Obter capturas possíveis (CORRIGIDO para damas)
function obterCapturasPossiveis(row, col) {
    const piece = gameBoard[row][col];
    if (!piece) return [];
    
    let captures = [];
    
    if (piece.isKing) {
        // Dama pode capturar em qualquer direção diagonal
        const directions = [[-1,-1], [-1,1], [1,-1], [1,1]];
        
        directions.forEach(([dr, dc]) => {
            for (let i = 1; i < 7; i++) { // Máximo 6 casas para encontrar inimigo
                const enemyRow = row + (dr * i);
                const enemyCol = col + (dc * i);
                
                if (enemyRow < 0 || enemyRow >= 8 || enemyCol < 0 || enemyCol >= 8) break;
                
                const enemy = gameBoard[enemyRow][enemyCol];
                if (enemy) {
                    if (enemy.color !== piece.color) {
                        // Encontrou inimigo, dama para IMEDIATAMENTE após capturar
                        const landRow = enemyRow + dr;
                        const landCol = enemyCol + dc;
                        
                        if (landRow >= 0 && landRow < 8 && landCol >= 0 && landCol < 8 && !gameBoard[landRow][landCol]) {
                            captures.push({ 
                                row: landRow, 
                                col: landCol, 
                                isCapture: true, 
                                capturedRow: enemyRow, 
                                capturedCol: enemyCol 
                            });
                        }
                    }
                    break; // Parar ao encontrar qualquer peça
                }
            }
        });
    } else {
        // Peça normal - captura tradicional
        const directions = piece.color === 'red' ? [[1,-1], [1,1]] : [[-1,-1], [-1,1]];
        
        directions.forEach(([dr, dc]) => {
            const enemyRow = row + dr;
            const enemyCol = col + dc;
            const landRow = row + (dr * 2);
            const landCol = col + (dc * 2);
            
            if (landRow >= 0 && landRow < 8 && landCol >= 0 && landCol < 8) {
                const enemy = gameBoard[enemyRow][enemyCol];
                const landing = gameBoard[landRow][landCol];
                
                if (enemy && enemy.color !== piece.color && !landing) {
                    captures.push({ 
                        row: landRow, 
                        col: landCol, 
                        isCapture: true, 
                        capturedRow: enemyRow, 
                        capturedCol: enemyCol 
                    });
                }
            }
        });
    }
    
    return captures;
}

// Tentar movimento
function tentarMovimento(fromRow, fromCol, toRow, toCol) {
    const validMoves = obterMovimentosValidos(fromRow, fromCol);
    const move = validMoves.find(m => m.row === toRow && m.col === toCol);
    
    if (move) {
        executarMovimento(fromRow, fromCol, toRow, toCol, move);
    }
    
    selectedPiece = null;
    document.querySelectorAll('.square').forEach(s => {
        s.classList.remove('selected', 'possible-move');
    });
}

// Executar movimento (CORRIGIDO para capturas múltiplas)
function executarMovimento(fromRow, fromCol, toRow, toCol, moveInfo, isBot = false) {
    const piece = gameBoard[fromRow][fromCol];
    
    // Registrar última jogada
    lastMove = {
        from: { row: fromRow, col: fromCol },
        to: { row: toRow, col: toCol }
    };
    
    // Mover peça
    gameBoard[toRow][toCol] = piece;
    gameBoard[fromRow][fromCol] = null;
    
    // Captura
    if (moveInfo.isCapture) {
        gameBoard[moveInfo.capturedRow][moveInfo.capturedCol] = null;
        if (piece.color === 'red') {
            blackScore--;
            document.getElementById('score-black').textContent = blackScore;
        } else {
            redScore--;
            document.getElementById('score-red').textContent = redScore;
        }
        
        // Verificar capturas múltiplas
        const nextCaptures = obterCapturasPossiveis(toRow, toCol);
        if (nextCaptures.length > 0) {
            if (isBot && currentPlayer === 'black') {
                // Bot executa automaticamente a próxima captura
                atualizarTabuleiro();
                setTimeout(() => {
                    const bestCapture = nextCaptures[0]; // Pega a primeira captura disponível
                    executarMovimento(toRow, toCol, bestCapture.row, bestCapture.col, bestCapture, true);
                }, 300);
                return;
            } else {
                // Jogador humano - continuar captura com a mesma peça
                selectedPiece = { row: toRow, col: toCol };
                atualizarTabuleiro();
                
                // Selecionar automaticamente a peça para continuar captura
                const square = document.querySelector(`[data-row="${toRow}"][data-col="${toCol}"]`);
                square.classList.add('selected');
                mostrarMovimentosPossiveis(toRow, toCol);
                return; // NÃO alternar jogador ainda
            }
        }
    }
    
    // Promoção a dama
    if ((piece.color === 'red' && toRow === 7) || (piece.color === 'black' && toRow === 0)) {
        piece.isKing = true;
    }
    
    atualizarTabuleiro();
    
    // Verificar fim de jogo
    if (verificarFimDeJogo()) {
        return;
    }
    
    // Alternar jogador
    currentPlayer = currentPlayer === 'red' ? 'black' : 'red';
    atualizarInterface();
    
    // Bot joga
    if (currentPlayer === 'black' && gameMode === 'bot') {
        setTimeout(jogadaBot, 500);
    }
}

// IA do Bot (CORRIGIDO para capturas múltiplas)
function jogadaBot() {
    const bestMove = minimax(gameBoard, 4, -Infinity, Infinity, true);
    if (bestMove.move) {
        const { fromRow, fromCol, toRow, toCol, moveInfo } = bestMove.move;
        executarMovimento(fromRow, fromCol, toRow, toCol, moveInfo, true); // Marcar como jogada do bot
    }
}

// Algoritmo Minimax
function minimax(board, depth, alpha, beta, isMaximizing) {
    if (depth === 0) {
        return { score: avaliarTabuleiro(board) };
    }
    
    const moves = obterTodosMovimentos(board, isMaximizing ? 'black' : 'red');
    
    if (moves.length === 0) {
        return { score: isMaximizing ? -1000 : 1000 };
    }
    
    let bestMove = null;
    
    if (isMaximizing) {
        let maxEval = -Infinity;
        for (const move of moves) {
            const newBoard = simularMovimento(board, move);
            const eval = minimax(newBoard, depth - 1, alpha, beta, false);
            
            if (eval.score > maxEval) {
                maxEval = eval.score;
                bestMove = move;
            }
            
            alpha = Math.max(alpha, eval.score);
            if (beta <= alpha) break;
        }
        return { score: maxEval, move: bestMove };
    } else {
        let minEval = Infinity;
        for (const move of moves) {
            const newBoard = simularMovimento(board, move);
            const eval = minimax(newBoard, depth - 1, alpha, beta, true);
            
            if (eval.score < minEval) {
                minEval = eval.score;
                bestMove = move;
            }
            
            beta = Math.min(beta, eval.score);
            if (beta <= alpha) break;
        }
        return { score: minEval, move: bestMove };
    }
}

// Avaliar tabuleiro
function avaliarTabuleiro(board) {
    let score = 0;
    
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const piece = board[row][col];
            if (piece) {
                let pieceValue = piece.isKing ? 5 : 3;
                
                // Bônus por posição
                if (piece.color === 'black') {
                    pieceValue += (7 - row) * 0.1; // Peças pretas preferem ficar atrás
                } else {
                    pieceValue += row * 0.1; // Peças vermelhas preferem avançar
                }
                
                score += piece.color === 'black' ? pieceValue : -pieceValue;
            }
        }
    }
    
    return score;
}

// Obter todos os movimentos possíveis
function obterTodosMovimentos(board, color) {
    let moves = [];
    
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const piece = board[row][col];
            if (piece && piece.color === color) {
                const pieceMoves = obterMovimentosValidosParaTabuleiro(board, row, col);
                pieceMoves.forEach(move => {
                    moves.push({
                        fromRow: row,
                        fromCol: col,
                        toRow: move.row,
                        toCol: move.col,
                        moveInfo: move
                    });
                });
            }
        }
    }
    
    return moves;
}

// Obter movimentos válidos para tabuleiro específico (CORRIGIDO para damas)
function obterMovimentosValidosParaTabuleiro(board, row, col) {
    const piece = board[row][col];
    if (!piece) return [];
    
    let moves = [];
    
    // Capturas primeiro
    if (piece.isKing) {
        // Dama pode capturar em qualquer direção diagonal
        const directions = [[-1,-1], [-1,1], [1,-1], [1,1]];
        
        directions.forEach(([dr, dc]) => {
            for (let i = 1; i < 7; i++) {
                const enemyRow = row + (dr * i);
                const enemyCol = col + (dc * i);
                
                if (enemyRow < 0 || enemyRow >= 8 || enemyCol < 0 || enemyCol >= 8) break;
                
                const enemy = board[enemyRow][enemyCol];
                if (enemy) {
                    if (enemy.color !== piece.color) {
                        // Encontrou inimigo, dama para IMEDIATAMENTE após capturar
                        const landRow = enemyRow + dr;
                        const landCol = enemyCol + dc;
                        
                        if (landRow >= 0 && landRow < 8 && landCol >= 0 && landCol < 8 && !board[landRow][landCol]) {
                            moves.push({ 
                                row: landRow, 
                                col: landCol, 
                                isCapture: true, 
                                capturedRow: enemyRow, 
                                capturedCol: enemyCol 
                            });
                        }
                    }
                    break;
                }
            }
        });
    } else {
        // Peça normal
        const directions = piece.color === 'red' ? [[1,-1], [1,1]] : [[-1,-1], [-1,1]];
        
        directions.forEach(([dr, dc]) => {
            const enemyRow = row + dr;
            const enemyCol = col + dc;
            const landRow = row + (dr * 2);
            const landCol = col + (dc * 2);
            
            if (landRow >= 0 && landRow < 8 && landCol >= 0 && landCol < 8) {
                const enemy = board[enemyRow][enemyCol];
                const landing = board[landRow][landCol];
                
                if (enemy && enemy.color !== piece.color && !landing) {
                    moves.push({ 
                        row: landRow, 
                        col: landCol, 
                        isCapture: true, 
                        capturedRow: enemyRow, 
                        capturedCol: enemyCol 
                    });
                }
            }
        });
    }
    
    // Se há capturas, só retornar capturas
    if (moves.length > 0) return moves;
    
    // Movimentos normais
    if (piece.isKing) {
        // Dama pode mover em qualquer direção diagonal
        const directions = [[-1,-1], [-1,1], [1,-1], [1,1]];
        
        directions.forEach(([dr, dc]) => {
            for (let i = 1; i < 8; i++) {
                const newRow = row + (dr * i);
                const newCol = col + (dc * i);
                
                if (newRow < 0 || newRow >= 8 || newCol < 0 || newCol >= 8) break;
                if (board[newRow][newCol]) break;
                
                moves.push({ row: newRow, col: newCol, isCapture: false });
            }
        });
    } else {
        // Peça normal
        const directions = piece.color === 'red' ? [[1,-1], [1,1]] : [[-1,-1], [-1,1]];
        
        directions.forEach(([dr, dc]) => {
            const newRow = row + dr;
            const newCol = col + dc;
            
            if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8 && !board[newRow][newCol]) {
                moves.push({ row: newRow, col: newCol, isCapture: false });
            }
        });
    }
    
    return moves;
}

// Simular movimento
function simularMovimento(board, move) {
    const newBoard = board.map(row => [...row]);
    const piece = newBoard[move.fromRow][move.fromCol];
    
    newBoard[move.toRow][move.toCol] = piece;
    newBoard[move.fromRow][move.fromCol] = null;
    
    if (move.moveInfo.isCapture) {
        newBoard[move.moveInfo.capturedRow][move.moveInfo.capturedCol] = null;
    }
    
    // Promoção
    if ((piece.color === 'red' && move.toRow === 7) || (piece.color === 'black' && move.toRow === 0)) {
        newBoard[move.toRow][move.toCol] = { ...piece, isKing: true };
    }
    
    return newBoard;
}

// Verificar fim de jogo
function verificarFimDeJogo() {
    // Verificar se um jogador perdeu todas as peças
    if (redScore === 0) {
        alert('Preto venceu! Todas as peças vermelhas foram capturadas.');
        return true;
    }
    if (blackScore === 0) {
        alert('Vermelho venceu! Todas as peças pretas foram capturadas.');
        return true;
    }
    
    // Verificar se o jogador atual tem movimentos possíveis
    const currentPlayerMoves = obterTodosMovimentos(gameBoard, currentPlayer);
    if (currentPlayerMoves.length === 0) {
        const winner = currentPlayer === 'red' ? 'Preto' : 'Vermelho';
        const loser = currentPlayer === 'red' ? 'Vermelho' : 'Preto';
        alert(`${winner} venceu! ${loser} não tem movimentos possíveis.`);
        return true;
    }
    
    return false;
}

// Alternar modo de jogo
function alternarModo() {
    gameMode = gameMode === 'bot' ? 'human' : 'bot';
    const modeButton = document.querySelector('.game-controls button:nth-child(3)');
    modeButton.textContent = gameMode === 'bot' ? 'Modo: vs Bot' : 'Modo: vs Humano';
    novoJogo();
}

// Função para atualizar a interface
function atualizarInterface() {
    const playerIndicator = document.querySelector('.player-indicator');
    playerIndicator.textContent = currentPlayer === 'red' ? 'Vermelho' : 'Preto';
    playerIndicator.className = `player-indicator player-${currentPlayer}`;
}

// Função para novo jogo
function novoJogo() {
    currentPlayer = 'red';
    selectedPiece = null;
    lastMove = null;
    redScore = 12;
    blackScore = 12;
    inicializarTabuleiro();
    criarTabuleiro();
    atualizarInterface();
    document.getElementById('score-red').textContent = redScore;
    document.getElementById('score-black').textContent = blackScore;
}

// Função para reiniciar jogo
function reiniciarJogo() {
    novoJogo();
}

// Inicializar o jogo quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    inicializarTabuleiro();
    criarTabuleiro();
    atualizarInterface();
    
    // Adicionar botão de modo de jogo
    const controls = document.querySelector('.game-controls');
    const modeButton = document.createElement('button');
    modeButton.textContent = 'Modo: vs Bot';
    modeButton.onclick = alternarModo;
    controls.appendChild(modeButton);
});