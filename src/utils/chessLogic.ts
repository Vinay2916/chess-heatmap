import { Chess } from 'chess.js';
import { Position, HeatMapMode } from '../types/chess';

export class ChessGame {
  private chess: Chess;
  private heatMapMode: HeatMapMode = 'none';
  private selectedPawn: Position | null = null;
  private selectedSquare: Position | null = null;

  constructor() {
    this.chess = new Chess();
  }

  // Convert chess.js board to our format
  private convertBoard() {
    const board = this.chess.board();
    const convertedBoard: any = {};
    
    for (let row = 0; row < 8; row++) {
      convertedBoard[row] = [];
      for (let col = 0; col < 8; col++) {
        const piece = board[row][col];
        convertedBoard[row][col] = {
          piece: piece ? {
            type: piece.type,
            color: piece.color
          } : null
        };
      }
    }
    
    return convertedBoard;
  }

  getBoard() {
    return this.convertBoard();
  }

  setHeatMapMode(mode: HeatMapMode): void {
    this.heatMapMode = mode;
  }

  setSelectedPawn(position: Position | null): void {
    this.selectedPawn = position;
  }

  getSelectedPawn(): Position | null {
    return this.selectedPawn;
  }

  getHeatMapMode(): HeatMapMode {
    return this.heatMapMode;
  }

  getPawnMoves(position: Position): Position[] {
    const square = this.positionToSquare(position) as any;
    const moves = this.chess.moves({ square, verbose: true });
    
    // Filter for pawn moves only
    const pawnMoves = moves.filter(move => {
      const piece = this.chess.get(square);
      return piece && piece.type === 'p';
    });
    
    return pawnMoves.map(move => this.squareToPosition(move.to));
  }

  getPawnAttacks(position: Position): Position[] {
    const square = this.positionToSquare(position) as any;
    const piece = this.chess.get(square);
    
    if (!piece || piece.type !== 'p') return [];

    const attacks: Position[] = [];
    const direction = piece.color === 'w' ? -1 : 1;

    // Diagonal attacks
    [-1, 1].forEach(colOffset => {
      const newRow = position.row + direction;
      const newCol = position.col + colOffset;
      
      if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
        attacks.push({ row: newRow, col: newCol });
      }
    });

    return attacks;
  }

  setSelectedSquare(position: Position | null): void {
    this.selectedSquare = position;
  }

  getSelectedSquare(): Position | null {
    return this.selectedSquare;
  }

  getCurrentPlayer(): 'white' | 'black' {
    return this.chess.turn() === 'w' ? 'white' : 'black';
  }

  movePiece(from: Position, to: Position): boolean {
    const fromSquare = this.positionToSquare(from);
    const toSquare = this.positionToSquare(to);
    
    try {
      const move = this.chess.move({
        from: fromSquare,
        to: toSquare,
        promotion: 'q' // Default to queen promotion
      });
      return move !== null;
    } catch (error) {
      return false;
    }
  }

  private positionToSquare(position: Position): string {
    const file = String.fromCharCode(97 + position.col);
    const rank = 8 - position.row;
    return file + rank;
  }

  private squareToPosition(square: string): Position {
    const file = square.charCodeAt(0) - 97;
    const rank = 8 - parseInt(square[1]);
    return { row: rank, col: file };
  }

  getValidMoves(position: Position): Position[] {
    const square = this.positionToSquare(position) as any;
    const moves = this.chess.moves({ square, verbose: true });
    
    return moves.map(move => this.squareToPosition(move.to));
  }


  getPawnDefenseCount(position: Position): number {
    const square = this.positionToSquare(position) as any;
    const piece = this.chess.get(square);
    
    if (!piece || piece.type !== 'p') return 0;

    let defenseCount = 0;
    const pieceColor = piece.color;

    // Check all pieces on the board
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const checkSquare = this.positionToSquare({ row, col }) as any;
        const defendingPiece = this.chess.get(checkSquare);
        
        if (!defendingPiece || defendingPiece.color !== pieceColor) continue;

        // Get all squares this piece can attack
        const attackSquares = this.getPieceAttackSquares({ row, col });
        
        // Check if this piece can attack the pawn's position
        if (attackSquares.some(square => square.row === position.row && square.col === position.col)) {
          defenseCount++;
        }
      }
    }

    return defenseCount;
  }

  private getPieceAttackSquares(position: Position): Position[] {
    const square = this.positionToSquare(position) as any;
    const piece = this.chess.get(square);
    
    if (!piece) return [];

    switch (piece.type) {
      case 'p':
        return this.getPawnAttacks(position);
      case 'r':
        return this.getRookAttackSquares(position);
      case 'n':
        return this.getKnightAttackSquares(position);
      case 'b':
        return this.getBishopAttackSquares(position);
      case 'q':
        return [...this.getRookAttackSquares(position), ...this.getBishopAttackSquares(position)];
      case 'k':
        return this.getKingAttackSquares(position);
      default:
        return [];
    }
  }

  private getRookAttackSquares(position: Position): Position[] {
    const attacks: Position[] = [];
    const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]]; // up, down, left, right

    for (const [rowDir, colDir] of directions) {
      for (let i = 1; i < 8; i++) {
        const newRow = position.row + (rowDir * i);
        const newCol = position.col + (colDir * i);

        if (newRow < 0 || newRow >= 8 || newCol < 0 || newCol >= 8) break;

        attacks.push({ row: newRow, col: newCol });

        const targetSquare = this.positionToSquare({ row: newRow, col: newCol }) as any;
        const targetPiece = this.chess.get(targetSquare);
        if (targetPiece) break; // Stop at first piece
      }
    }

    return attacks;
  }

  private getKnightAttackSquares(position: Position): Position[] {
    const attacks: Position[] = [];
    const knightMoves = [
      [-2, -1], [-2, 1], [-1, -2], [-1, 2],
      [1, -2], [1, 2], [2, -1], [2, 1]
    ];

    for (const [rowOffset, colOffset] of knightMoves) {
      const newRow = position.row + rowOffset;
      const newCol = position.col + colOffset;

      if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
        attacks.push({ row: newRow, col: newCol });
      }
    }

    return attacks;
  }

  private getBishopAttackSquares(position: Position): Position[] {
    const attacks: Position[] = [];
    const directions = [[-1, -1], [-1, 1], [1, -1], [1, 1]]; // diagonals

    for (const [rowDir, colDir] of directions) {
      for (let i = 1; i < 8; i++) {
        const newRow = position.row + (rowDir * i);
        const newCol = position.col + (colDir * i);

        if (newRow < 0 || newRow >= 8 || newCol < 0 || newCol >= 8) break;

        attacks.push({ row: newRow, col: newCol });

        const targetSquare = this.positionToSquare({ row: newRow, col: newCol }) as any;
        const targetPiece = this.chess.get(targetSquare);
        if (targetPiece) break; // Stop at first piece
      }
    }

    return attacks;
  }

  private getKingAttackSquares(position: Position): Position[] {
    const attacks: Position[] = [];
    const directions = [
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1], [0, 1],
      [1, -1], [1, 0], [1, 1]
    ];

    for (const [rowOffset, colOffset] of directions) {
      const newRow = position.row + rowOffset;
      const newCol = position.col + colOffset;

      if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
        attacks.push({ row: newRow, col: newCol });
      }
    }

    return attacks;
  }
}

