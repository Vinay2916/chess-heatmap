# Chess Heat Map Trainer

A Next.js application that helps beginners learn chess by visualizing pawn movements, attacks, and defenses through interactive heat maps.

## Features

### 🎯 Core Functionality
- **Interactive Chess Board**: Full 8x8 chess board with all pieces
- **Heat Map Visualization**: Visual representation of attack and defense patterns
- **Multiple Analysis Modes**: Different views for comprehensive learning

### 🔥 Heat Map Modes

1. **All Pawns Mode**
   - Shows attack squares for all pawns simultaneously
   - Intensity-based coloring (darker red = more pawns can attack)
   - Helps understand pawn structure and coordination

2. **Individual Pawn Mode**
   - Click any pawn to analyze its specific capabilities
   - Shows possible moves, attack squares, and defending pieces
   - Detailed analysis panel with position information

3. **Defense Analysis Mode**
   - Highlights squares that are defended by your pieces
   - Shows the defensive network of your position
   - Helps understand piece coordination and safety

### 🎨 Visual Features
- **Color-coded Squares**:
  - 🔴 Red: Attack squares (intensity varies by number of attackers)
  - 🟢 Green: Defended squares
  - 🔵 Blue: Possible moves
- **Interactive Selection**: Click pawns to analyze individual pieces
- **Responsive Design**: Works on desktop and mobile devices

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd chess-heatmap
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Use

### Basic Navigation
1. **Select Analysis Mode**: Use the control panel to choose your heat map mode
2. **Interact with Pieces**: Click on pawns in "Individual Pawn" mode for detailed analysis
3. **Read the Analysis**: Check the detailed analysis panel for specific information

### Learning Tips
- Start with "All Pawns" mode to understand overall pawn structure
- Use "Individual Pawn" mode to learn specific pawn tactics
- Switch to "Defense Analysis" to understand piece safety
- Pay attention to color intensity - darker colors indicate stronger influence

## Technical Details

### Built With
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Custom Chess Logic**: Pure JavaScript chess engine

### Architecture
- **Components**: Modular React components for board, controls, and analysis
- **Game Logic**: Separate chess engine with move validation
- **State Management**: React hooks for interactive state
- **Type Safety**: Comprehensive TypeScript interfaces

### Key Files
- `src/types/chess.ts`: TypeScript interfaces and types
- `src/utils/chessLogic.ts`: Chess game engine and logic
- `src/components/ChessBoard.tsx`: Interactive chess board component
- `src/components/HeatMapControls.tsx`: Mode selection and controls
- `src/components/PawnAnalysis.tsx`: Detailed pawn analysis panel

## Educational Value

This application is designed to help chess beginners understand:
- **Pawn Structure**: How pawns work together and support each other
- **Attack Patterns**: Where pawns can attack and create threats
- **Defense Networks**: How pieces protect each other
- **Tactical Awareness**: Visual understanding of piece relationships

## Future Enhancements

Potential features for future versions:
- [ ] Piece movement and game simulation
- [ ] Opening book integration
- [ ] Puzzle mode with specific scenarios
- [ ] Advanced piece analysis (rooks, bishops, etc.)
- [ ] Save/load game positions
- [ ] Multiplayer support

## Contributing

Contributions are welcome! Please feel free to submit issues, feature requests, or pull requests.

## License

This project is open source and available under the [MIT License](LICENSE).