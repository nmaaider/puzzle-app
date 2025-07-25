// (Optional) Hier kommt der Code für PuzzleCanvas.js rein – falls verwendet.

import React, { useState } from 'react';
import PuzzleCanvas from './PuzzleCanvas';

import React, { useRef, useEffect } from 'react';

const PUZZLE_SIZE = 3; // 3x3
const PIECE_SIZE = 100; // in px

// Gibt eine zufällige Nase: 1 = raus, -1 = rein, 0 = flach (Rand)
const randomNose = () => (Math.random() > 0.5 ? 1 : -1);

const generatePuzzleMap = () => {
  const map = [];

  for (let row = 0; row < PUZZLE_SIZE; row++) {
    map[row] = [];
    for (let col = 0; col < PUZZLE_SIZE; col++) {
      map[row][col] = {
        top: row === 0 ? 0 : -map[row - 1][col].bottom, // oben ist Gegenteil vom unteren Nachbarn
        left: col === 0 ? 0 : -map[row][col - 1].right,
        right: col === PUZZLE_SIZE - 1 ? 0 : randomNose(),
        bottom: row === PUZZLE_SIZE - 1 ? 0 : randomNose()
      };
    }
  }

  return map;
};

// Zeichnet eine einzelne Puzzle-Form mit clip()
const drawPiece = (ctx, image, row, col, map) => {
  const x = col * PIECE_SIZE;
  const y = row * PIECE_SIZE;
  const shape = map[row][col];

  const tabSize = PIECE_SIZE * 0.2;
  const tabCurve = PIECE_SIZE * 0.1;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y);

  // Top edge
  if (shape.top === 0) {
    ctx.lineTo(x + PIECE_SIZE, y);
  } else {
    const dir = shape.top;
    const mid = x + PIECE_SIZE / 2;
    ctx.lineTo(mid - tabSize, y);
    ctx.bezierCurveTo(
      mid - tabCurve, y - tabSize * dir,
      mid + tabCurve, y - tabSize * dir,
      mid + tabSize, y
    );
    ctx.lineTo(x + PIECE_SIZE, y);
  }

  // Right edge
  if (shape.right === 0) {
    ctx.lineTo(x + PIECE_SIZE, y + PIECE_SIZE);
  } else {
    const dir = shape.right;
    const mid = y + PIECE_SIZE / 2;
    ctx.lineTo(x + PIECE_SIZE, mid - tabSize);
    ctx.bezierCurveTo(
      x + PIECE_SIZE + tabSize * dir, mid - tabCurve,
      x + PIECE_SIZE + tabSize * dir, mid + tabCurve,
      x + PIECE_SIZE, mid + tabSize
    );
    ctx.lineTo(x + PIECE_SIZE, y + PIECE_SIZE);
  }

  // Bottom edge
  if (shape.bottom === 0) {
    ctx.lineTo(x, y + PIECE_SIZE);
  } else {
    const dir = shape.bottom;
    const mid = x + PIECE_SIZE / 2;
    ctx.lineTo(mid + tabSize, y + PIECE_SIZE);
    ctx.bezierCurveTo(
      mid + tabCurve, y + PIECE_SIZE + tabSize * dir,
      mid - tabCurve, y + PIECE_SIZE + tabSize * dir,
      mid - tabSize, y + PIECE_SIZE
    );
    ctx.lineTo(x, y + PIECE_SIZE);
  }

  // Left edge
  if (shape.left === 0) {
    ctx.lineTo(x, y);
  } else {
    const dir = shape.left;
    const mid = y + PIECE_SIZE / 2;
    ctx.lineTo(x, mid + tabSize);
    ctx.bezierCurveTo(
      x - tabSize * dir, mid + tabCurve,
      x - tabSize * dir, mid - tabCurve,
      x, mid - tabSize
    );
    ctx.lineTo(x, y);
  }

  ctx.closePath();
  ctx.clip();

  // Schneidet richtigen Bildbereich und passt ihn in das Teil
  ctx.drawImage(
    image,
    x, y, PIECE_SIZE, PIECE_SIZE, // Quellbereich
    x, y, PIECE_SIZE, PIECE_SIZE  // Zielbereich
  );

  ctx.restore();
};

const PuzzleCanvas = ({ image }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!image) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = PUZZLE_SIZE * PIECE_SIZE;
    canvas.height = PUZZLE_SIZE * PIECE_SIZE;

    const map = generatePuzzleMap();

    // Jeden Puzzleteil zeichnen
    for (let row = 0; row < PUZZLE_SIZE; row++) {
      for (let col = 0; col < PUZZLE_SIZE; col++) {
        drawPiece(ctx, image, row, col, map);
      }
    }
  }, [image]);

  return <canvas ref={canvasRef} style={{ border: '1px solid #ccc' }} />;
};

export default PuzzleCanvas;


export default function App() {
  const [image, setImage] = useState(null);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    const img = new Image();
    img.onload = () => setImage(img);
    img.src = URL.createObjectURL(file);
  };

  return (
    <div>
      <h2>🧩 Puzzle Generator</h2>
      <input type="file" onChange={handleUpload} accept="image/*" />
      {image && <PuzzleCanvas image={image} />}
    </div>
  );
}
