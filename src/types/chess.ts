export interface Position {
  row: number;
  col: number;
}

export interface Piece {
  type: 'pawn' | 'rook' | 'knight' | 'bishop' | 'queen' | 'king';
  color: 'white' | 'black';
}

export interface Square {
  piece: Piece | null;
  isHighlighted?: boolean;
  heatValue?: number;
}

export type HeatMapMode = 'none' | 'all' | 'individual' | 'defense';

export interface ChessBoard {
  [key: number]: Square[];
}
