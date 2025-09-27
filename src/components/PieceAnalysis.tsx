'use client';

import React from 'react';
import { ChessGame } from '../utils/chessLogic';
import { Position } from '../types/chess';

interface PieceAnalysisProps {
  game: ChessGame;
  selectedPiece: Position | null;
}

const PieceAnalysis: React.FC<PieceAnalysisProps> = ({ game, selectedPiece }) => {
  if (!selectedPiece) {
    return (
      <div className="bg-slate-800 p-6 rounded-xl shadow-2xl border border-slate-700">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center">
          <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
          Piece Analysis
        </h3>
        <p className="text-slate-300">
          Click any piece to see detailed analysis.
        </p>
      </div>
    );
  }

  const piece = game.getBoard()[selectedPiece.row][selectedPiece.col].piece;
  const validMoves = game.getValidMoves(selectedPiece);

  if (!piece) {
    return (
      <div className="bg-slate-800 p-6 rounded-xl shadow-2xl border border-slate-700">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center">
          <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
          Piece Analysis
        </h3>
        <p className="text-red-400">No piece selected at this position.</p>
      </div>
    );
  }

  const formatPosition = (pos: Position) => {
    return `${String.fromCharCode(65 + pos.col)}${8 - pos.row}`;
  };

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-2xl border border-slate-700">
      <h3 className="text-xl font-bold text-white mb-6 flex items-center">
        <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
        Piece Analysis
      </h3>
      
      <div className="space-y-6">
        <div className="bg-slate-700 p-4 rounded-lg">
          <h4 className="font-semibold text-white mb-2 flex items-center">
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></span>
            Selected Piece
          </h4>
          <p className="text-slate-300">
            {piece.color} {piece.type} at {formatPosition(selectedPiece)}
          </p>
        </div>

        <div className="bg-slate-700 p-4 rounded-lg">
          <h4 className="font-semibold text-white mb-3 flex items-center">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2"></span>
            Valid Moves
          </h4>
          {validMoves.length > 0 ? (
            <div className="text-slate-300 flex flex-wrap gap-1">
              {validMoves.map((move, index) => (
                <span key={index} className="bg-green-600 text-white px-2 py-1 rounded text-xs">
                  {formatPosition(move)}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-slate-400">No legal moves available</p>
          )}
        </div>

        {piece.type === 'pawn' && (
          <>
            <div className="bg-slate-700 p-4 rounded-lg">
              <h4 className="font-semibold text-white mb-3 flex items-center">
                <span className="w-1.5 h-1.5 bg-red-400 rounded-full mr-2"></span>
                Attack Squares
              </h4>
              {game.getPawnAttacks(selectedPiece).length > 0 ? (
                <div className="text-slate-300 flex flex-wrap gap-1">
                  {game.getPawnAttacks(selectedPiece).map((attack, index) => (
                    <span key={index} className="bg-red-600 text-white px-2 py-1 rounded text-xs">
                      {formatPosition(attack)}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400">No attack squares</p>
              )}
            </div>

            <div className="bg-slate-700 p-4 rounded-lg">
              <h4 className="font-semibold text-white mb-3 flex items-center">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></span>
                Defense Count
              </h4>
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-blue-400">
                  {game.getPawnDefenseCount(selectedPiece)}
                </span>
                <span className="text-slate-300">
                  {game.getPawnDefenseCount(selectedPiece) === 1 ? 'piece defends' : 'pieces defend'} this pawn
                </span>
              </div>
              {game.getPawnDefenseCount(selectedPiece) === 0 && (
                <p className="text-slate-400 text-sm mt-2">This pawn is undefended</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PieceAnalysis;
