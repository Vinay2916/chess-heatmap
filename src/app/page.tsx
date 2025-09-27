'use client';

import React, { useState, useRef } from 'react';
import { ChessGame } from '@/utils/chessLogic';
import { Position, HeatMapMode } from '@/types/chess';
import ChessBoard from '@/components/ChessBoard';
import HeatMapControls from '@/components/HeatMapControls';
import PieceAnalysis from '@/components/PieceAnalysis';

export default function Home() {
  const gameRef = useRef(new ChessGame());
  const [heatMapMode, setHeatMapMode] = useState<HeatMapMode>('none');
  const [selectedPawn, setSelectedPawn] = useState<Position | null>(null);
  const [selectedSquare, setSelectedSquare] = useState<Position | null>(null);
  const [validMoves, setValidMoves] = useState<Position[]>([]);

  const handleSquareClick = (position: Position) => {
    const piece = gameRef.current.getBoard()[position.row][position.col].piece;
    
    // Handle piece selection for analysis (works in all modes)
    if (piece) {
      setSelectedPawn(position);
      gameRef.current.setSelectedPawn(position);
    } else if (!piece && heatMapMode === 'individual') {
      // Clear selection if clicking on empty square in individual mode
      setSelectedPawn(null);
      gameRef.current.setSelectedPawn(null);
    }
    
    // Handle piece selection and movement
    if (selectedSquare) {
      // Try to move piece
      if (gameRef.current.movePiece(selectedSquare, position)) {
        setSelectedSquare(null);
        setValidMoves([]);
        gameRef.current.setSelectedSquare(null);
      } else {
        // Select new piece if clicked square has a piece
        if (piece) {
          setSelectedSquare(position);
          setValidMoves(gameRef.current.getValidMoves(position));
          gameRef.current.setSelectedSquare(position);
        } else {
          setSelectedSquare(null);
          setValidMoves([]);
          gameRef.current.setSelectedSquare(null);
        }
      }
    } else if (piece) {
      // Select piece
      setSelectedSquare(position);
      setValidMoves(gameRef.current.getValidMoves(position));
      gameRef.current.setSelectedSquare(position);
    }
  };

  const handleModeChange = (mode: HeatMapMode) => {
    setHeatMapMode(mode);
    gameRef.current.setHeatMapMode(mode);
    
    // Clear piece selection when changing modes
    setSelectedSquare(null);
    setValidMoves([]);
    gameRef.current.setSelectedSquare(null);
    
    // Keep pawn selection for analysis in all modes
    // Only clear if switching to a mode that doesn't support pawn analysis
  };

  const handlePawnSelect = (position: Position | null) => {
    setSelectedPawn(position);
    gameRef.current.setSelectedPawn(position);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-3 drop-shadow-lg">
            Chess Heat Map Trainer
          </h1>
          <p className="text-xl text-slate-300 mb-6">
            Learn chess by visualizing pawn movements, attacks, and defenses
          </p>
          <div className="inline-flex items-center bg-slate-800 rounded-lg px-6 py-3 shadow-lg border border-slate-700">
            <span className="text-lg font-semibold text-slate-300 mr-3">
              Current Player:
            </span>
            <span className={`px-4 py-2 rounded-lg font-bold text-lg ${
              gameRef.current.getCurrentPlayer() === 'white' 
                ? 'bg-white text-slate-900 shadow-lg' 
                : 'bg-slate-900 text-white border-2 border-slate-600'
            }`}>
              {gameRef.current.getCurrentPlayer() === 'white' ? '♔ White' : '♚ Black'}
            </span>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col xl:flex-row gap-8 items-start">
          {/* Chess Board */}
          <div className="flex justify-center w-full xl:w-auto">
            <ChessBoard
              game={gameRef.current}
              onSquareClick={handleSquareClick}
              heatMapMode={heatMapMode}
              selectedPawn={selectedPawn}
              selectedSquare={selectedSquare}
              validMoves={validMoves}
            />
          </div>

          {/* Controls and Analysis */}
          <div className="w-full xl:w-80 space-y-6">
            <HeatMapControls
              heatMapMode={heatMapMode}
              onModeChange={handleModeChange}
              selectedPawn={selectedPawn}
              onPawnSelect={handlePawnSelect}
            />
            
            <PieceAnalysis
              game={gameRef.current}
              selectedPiece={selectedPawn}
            />
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-12 bg-slate-800 p-8 rounded-xl shadow-2xl border border-slate-700">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">How to Use</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-700 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Heat Map Modes
              </h3>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">●</span>
                  <span><strong>All Pawns:</strong> See attack squares for all pawns with intensity</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2">●</span>
                  <span><strong>Individual Pawn:</strong> Click a pawn to analyze its specific moves</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">●</span>
                  <span><strong>Defense Analysis:</strong> View which squares are defended</span>
                </li>
              </ul>
            </div>
            <div className="bg-slate-700 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <span className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></span>
                Learning Tips
              </h3>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-start">
                  <span className="text-red-400 mr-2">●</span>
                  <span>Red squares show where pawns can attack</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">●</span>
                  <span>Green squares show defended positions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-400 mr-2">●</span>
                  <span>Darker colors indicate multiple pawns can attack/defend</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2">●</span>
                  <span>Use individual mode to understand specific pawn tactics</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">●</span>
                  <span>Only the current player's pieces can be moved</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
