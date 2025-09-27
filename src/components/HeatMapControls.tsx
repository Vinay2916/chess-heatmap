'use client';

import React from 'react';
import { HeatMapMode, Position } from '../types/chess';

interface HeatMapControlsProps {
  heatMapMode: HeatMapMode;
  onModeChange: (mode: HeatMapMode) => void;
  selectedPawn: Position | null;
  onPawnSelect: (position: Position | null) => void;
}

const HeatMapControls: React.FC<HeatMapControlsProps> = ({
  heatMapMode,
  onModeChange,
  selectedPawn,
  onPawnSelect
}) => {
  const modes: { value: HeatMapMode; label: string }[] = [
    { value: 'none', label: 'No Heat Map' },
    { value: 'all', label: 'All Pawns' },
    { value: 'individual', label: 'Individual Pawn' },
    { value: 'defense', label: 'Defense Analysis' }
  ];

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-2xl border border-slate-700">
      <h3 className="text-xl font-bold text-white mb-6 flex items-center">
        <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
        Heat Map Controls
      </h3>
      
      <div className="space-y-4">
        {modes.map((mode) => (
          <label key={mode.value} className="flex items-center space-x-3 cursor-pointer group">
            <input
              type="radio"
              name="heatMapMode"
              value={mode.value}
              checked={heatMapMode === mode.value}
              onChange={() => onModeChange(mode.value)}
              className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 focus:ring-blue-500 focus:ring-2"
            />
            <span className="text-slate-300 group-hover:text-white transition-colors">{mode.label}</span>
          </label>
        ))}
      </div>

      {selectedPawn && (
        <div className="mt-6 p-4 bg-slate-700 rounded-lg border border-slate-600">
          <p className="text-sm text-slate-300 mb-3">
            Selected pawn: {String.fromCharCode(97 + selectedPawn.col)}{8 - selectedPawn.row}
          </p>
          <button
            onClick={() => onPawnSelect(null)}
            className="px-3 py-1 text-xs bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
          >
            Clear Selection
          </button>
        </div>
      )}
    </div>
  );
};

export default HeatMapControls;
