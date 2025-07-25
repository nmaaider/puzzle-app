import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
ReactDOM.render(<App />, document.getElementById('root'));

import React, { useState } from 'react';
import PuzzlePiece from './PuzzlePiece';

const SIZE = 3;
const PIECE_SIZE = 100;

function randomNose() {
  return Math.random() > 0.5 ? 1 : -1;
}

const App = () => {
  const [image, setImage] = useState(null);
  const [pieces, setPieces] = useState([]);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    const img = new Image();
    img.onload = () => {
      setImage(img);
      initPuzzle(img);
    };
    img.src = URL.createObjectURL(file);
  };

  const initPuzzle = (img) => {
    const newPieces = [];
    const shapeMap = [];

    for (let r = 0; r < SIZE; r++) {
      shapeMap[r] = [];
      for (let c = 0; c < SIZE; c++) {
        const top = r === 0 ? 0 : -shapeMap[r - 1][c].bottom;
        const left = c === 0 ? 0 : -shapeMap[r][c - 1].right;
        const right = c === SIZE - 1 ? 0 : randomNose();
        const bottom = r === SIZE - 1 ? 0 : randomNose();
        shapeMap[r][c] = { top, right, bottom, left };

        newPieces.push({
          id: `${r}-${c}`,
          row: r,
          col: c,
          shape: { top, right, bottom, left },
          srcX: c * PIECE_SIZE,
          srcY: r * PIECE_SIZE,
          x: Math.random() * 300 + 50,
          y: Math.random() * 300 + 50,
        });
      }
    }

    setPieces(newPieces);
  };

  const movePiece = (id, x, y) => {
    setPieces((prev) =>
      prev.map((p) => (p.id === id ? { ...p, x, y } : p))
    );
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '600px' }}>
      <h2>🧩 Interaktives Puzzle</h2>
      <input type="file" accept="image/*" onChange={handleUpload} />
      {image &&
        pieces.map((piece) => (
          <PuzzlePiece
            key={piece.id}
            image={image}
            shape={piece.shape}
            srcX={piece.srcX}
            srcY={piece.srcY}
            x={piece.x}
            y={piece.y}
            onMove={(x, y) => movePiece(piece.id, x, y)}
          />
        ))}
    </div>
  );
};

export default App;


// Beim Puzzle initialisieren:
newPieces.push({
  id: `${r}-${c}`,
  row: r,
  col: c,
  shape: { top, right, bottom, left },
  srcX: c * PIECE_SIZE,
  srcY: r * PIECE_SIZE,
  x: Math.random() * 300 + 50,
  y: Math.random() * 300 + 50,
+ targetX: c * PIECE_SIZE + 50, // Zielposition
+ targetY: r * PIECE_SIZE + 50,
+ locked: false
});
