// Hier kommt der Code für PuzzlePiece.js rein – du kannst deinen eigenen einfügen.
import React, { useRef, useEffect, useState } from 'react';

const PIECE_SIZE = 100;

const PuzzlePiece = ({ image, shape, srcX, srcY, x, y, onMove }) => {
  const canvasRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!image) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = PIECE_SIZE;
    canvas.height = PIECE_SIZE;

    const draw = () => {
      const tabSize = PIECE_SIZE * 0.2;
      const tabCurve = PIECE_SIZE * 0.1;

      ctx.clearRect(0, 0, PIECE_SIZE, PIECE_SIZE);
      ctx.save();
      ctx.beginPath();

      // Begin oben links
      ctx.moveTo(0, 0);

      // Top
      if (shape.top === 0) ctx.lineTo(PIECE_SIZE, 0);
      else {
        const dir = shape.top;
        const mid = PIECE_SIZE / 2;
        ctx.lineTo(mid - tabSize, 0);
        ctx.bezierCurveTo(
          mid - tabCurve, -tabSize * dir,
          mid + tabCurve, -tabSize * dir,
          mid + tabSize, 0
        );
        ctx.lineTo(PIECE_SIZE, 0);
      }

      // Right
      if (shape.right === 0) ctx.lineTo(PIECE_SIZE, PIECE_SIZE);
      else {
        const dir = shape.right;
        const mid = PIECE_SIZE / 2;
        ctx.lineTo(PIECE_SIZE, mid - tabSize);
        ctx.bezierCurveTo(
          PIECE_SIZE + tabSize * dir, mid - tabCurve,
          PIECE_SIZE + tabSize * dir, mid + tabCurve,
          PIECE_SIZE, mid + tabSize
        );
        ctx.lineTo(PIECE_SIZE, PIECE_SIZE);
      }

      // Bottom
      if (shape.bottom === 0) ctx.lineTo(0, PIECE_SIZE);
      else {
        const dir = shape.bottom;
        const mid = PIECE_SIZE / 2;
        ctx.lineTo(mid + tabSize, PIECE_SIZE);
        ctx.bezierCurveTo(
          mid + tabCurve, PIECE_SIZE + tabSize * dir,
          mid - tabCurve, PIECE_SIZE + tabSize * dir,
          mid - tabSize, PIECE_SIZE
        );
        ctx.lineTo(0, PIECE_SIZE);
      }

      // Left
      if (shape.left === 0) ctx.lineTo(0, 0);
      else {
        const dir = shape.left;
        const mid = PIECE_SIZE / 2;
        ctx.lineTo(0, mid + tabSize);
        ctx.bezierCurveTo(
          -tabSize * dir, mid + tabCurve,
          -tabSize * dir, mid - tabCurve,
          0, mid - tabSize
        );
        ctx.lineTo(0, 0);
      }

      ctx.closePath();
      ctx.clip();
      ctx.drawImage(image, srcX, srcY, PIECE_SIZE, PIECE_SIZE, 0, 0, PIECE_SIZE, PIECE_SIZE);
      ctx.restore();
    };

    draw();
  }, [image, shape, srcX, srcY]);

  const handleMouseDown = (e) => {
    setDragging(true);
    setOffset({
      x: e.nativeEvent.offsetX,
      y: e.nativeEvent.offsetY,
    });
  };

  const handleMouseUp = () => {
    setDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!dragging) return;
    onMove(e.clientX - offset.x, e.clientY - offset.y);
  };

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        left: x,
        top: y,
        cursor: 'grab',
        zIndex: dragging ? 10 : 1,
      }}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
    />
  );
};

export default PuzzlePiece;
