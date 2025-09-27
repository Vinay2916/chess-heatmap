'use client';

import React from 'react';
import { ChessGame } from '../utils/chessLogic';
import { Position, HeatMapMode } from '../types/chess';

interface ChessBoardProps {
  game: ChessGame;
  onSquareClick: (position: Position) => void;
  heatMapMode: HeatMapMode;
  selectedPawn: Position | null;
  selectedSquare: Position | null;
  validMoves: Position[];
}

const ChessBoard: React.FC<ChessBoardProps> = ({
  game,
  onSquareClick,
  heatMapMode,
  selectedPawn,
  selectedSquare,
  validMoves
}) => {
  const board = game.getBoard();

  const getSquareColor = (row: number, col: number) => {
    const isLight = (row + col) % 2 === 0;
    return isLight ? 'bg-[#f0d9b5]' : 'bg-[#b58863]';
  };

  const getPieceSymbol = (piece: any) => {
    if (!piece) return '';
    
    const symbols = {
      w: { 
        p: '♟', 
        r: '♜', 
        n: '♞', 
        b: '♝', 
        q: '♛', 
        k: '♚' 
      },
      b: { 
        p: '♙', 
        r: '♖', 
        n: '♘', 
        b: '♗', 
        q: '♕', 
        k: '♔' 
      }
    };
    
    return symbols[piece.color][piece.type];
  };

  const getHeatMapColor = (row: number, col: number) => {
    if (heatMapMode === 'none') return '';
    
    const position = { row, col };
    let attackValue = 0;
    let defenseValue = 0;
    
    if (heatMapMode === 'all') {
      // Calculate heat from all pawns
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const piece = board[r][c].piece;
          if (piece && piece.type === 'pawn') {
            const attacks = game.getPawnAttacks({ row: r, col: c });
            if (attacks.some(attack => attack.row === row && attack.col === col)) {
              attackValue++;
            }
          }
        }
      }
    } else if (heatMapMode === 'individual' && selectedPawn) {
      const attacks = game.getPawnAttacks(selectedPawn);
      if (attacks.some(attack => attack.row === row && attack.col === col)) {
        attackValue = 1;
      }
    } else if (heatMapMode === 'defense') {
      // Calculate defense squares (squares defended by pawns)
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const piece = board[r][c].piece;
          if (piece && piece.type === 'pawn') {
            const attacks = game.getPawnAttacks({ row: r, col: c });
            if (attacks.some(attack => attack.row === row && attack.col === col)) {
              defenseValue++;
            }
          }
        }
      }
    }
    
    if (attackValue > 0) {
      const intensity = Math.min(attackValue / 3, 1);
      return `bg-red-${Math.floor(300 + intensity * 200)}`;
    }
    
    if (defenseValue > 0) {
      const intensity = Math.min(defenseValue / 3, 1);
      return `bg-green-${Math.floor(300 + intensity * 200)}`;
    }
    
    return '';
  };

  const getFileLabel = (col: number) => String.fromCharCode(97 + col); // a-h
  const getRankLabel = (row: number) => 8 - row; // 8-1

  return (
    <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl border border-slate-600">
      {/* Board with coordinates */}
      <div className="relative">
        {/* File labels (a-h) */}
        <div className="flex mb-3" style={{ width: '512px', marginLeft: '32px' }}>
          {Array.from({ length: 8 }, (_, col) => (
            <span key={col} className="text-sm font-semibold text-slate-300 text-center" style={{ width: '64px' }}>
              {getFileLabel(col)}
            </span>
          ))}
        </div>
        
        {/* Board and rank labels */}
        <div className="flex items-center">
          {/* Rank labels (8-1) */}
          <div className="flex flex-col mr-3" style={{ height: '512px' }}>
            {Array.from({ length: 8 }, (_, row) => (
              <span key={row} className="text-sm font-semibold text-slate-300 flex items-center justify-center" style={{ width: '32px', height: '64px' }}>
                {getRankLabel(row)}
              </span>
            ))}
          </div>
          
          {/* Chess board */}
          <div 
            className="grid grid-cols-8 border-4 border-slate-900 shadow-2xl rounded-lg overflow-hidden"
            style={{ 
              width: '512px', 
              height: '512px',
              gridTemplateColumns: 'repeat(8, 1fr)',
              gridTemplateRows: 'repeat(8, 1fr)'
            }}
          >
            {Array.from({ length: 8 }, (_, row) =>
              Array.from({ length: 8 }, (_, col) => {
                const square = board[row][col];
                const position = { row, col };
                const isSelected = selectedPawn && selectedPawn.row === row && selectedPawn.col === col;
                const isPieceSelected = selectedSquare && selectedSquare.row === row && selectedSquare.col === col;
                const isValidMove = validMoves.some(move => move.row === row && move.col === col);
                
                return (
                  <div
                    key={`${row}-${col}`}
                    className={`
                      ${getSquareColor(row, col)}
                      ${getHeatMapColor(row, col)}
                      ${isSelected ? 'ring-4 ring-blue-500' : ''}
                      ${isPieceSelected ? 'ring-4 ring-yellow-400 shadow-lg' : ''}
                      ${isValidMove ? 'bg-green-400 bg-opacity-60' : ''}
                      flex items-center justify-center cursor-pointer
                      hover:brightness-110 transition-all duration-150
                      relative
                      aspect-square
                      group
                    `}
                    style={{ 
                      width: '64px', 
                      height: '64px',
                      minWidth: '64px',
                      minHeight: '64px'
                    }}
                    onClick={() => onSquareClick(position)}
                  >
                    {square.piece && (
                      <div className="relative flex items-center justify-center w-full h-full">
                        <div 
                          className={`
                            text-4xl font-normal select-none
                            ${square.piece.color === 'w' 
                              ? 'text-white' 
                              : 'text-gray-900'
                            }
                            group-hover:scale-110 transition-all duration-200
                            leading-none
                          `}
                          style={{
                            fontFamily: 'serif',
                            textShadow: square.piece.color === 'w' 
                              ? '1px 1px 2px rgba(0,0,0,0.8), 0 0 4px rgba(0,0,0,0.3)' 
                              : '1px 1px 1px rgba(255,255,255,0.8), 0 0 2px rgba(255,255,255,0.4)',
                            filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))'
                          }}
                        >
                          {getPieceSymbol(square.piece)}
                        </div>
                      </div>
                    )}
                    
                    {/* Move indicator dots */}
                    {isValidMove && !square.piece && (
                      <div className="absolute w-4 h-4 bg-green-500 rounded-full opacity-80 shadow-md"></div>
                    )}
                    {isValidMove && square.piece && (
                      <div className="absolute inset-2 border-3 border-green-500 rounded-sm shadow-md"></div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChessBoard;
