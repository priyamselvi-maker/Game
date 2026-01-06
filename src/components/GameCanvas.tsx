import { useEffect, useRef } from 'react';
import type { PlayerState, Enemy, NPC, MapData } from '../types/game';
import { pixelRenderer } from '../utils/pixelRenderer';
import { TILE_SIZE, GRID_WIDTH, GRID_HEIGHT } from '../utils/gameConstants';

interface GameCanvasProps {
  player: PlayerState;
  enemies: Enemy[];
  npcs: NPC[];
  mapData: MapData;
  inBattle: boolean;
}

export function GameCanvas({ player, enemies, npcs, mapData, inBattle }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.imageSmoothingEnabled = false;

    const render = () => {
      pixelRenderer.drawEnvironment(ctx, TILE_SIZE, GRID_WIDTH, GRID_HEIGHT);

      const trees = [
        [2, 2], [4, 3], [7, 1], [10, 2], [15, 3], [18, 2],
        [3, 6], [8, 7], [13, 6], [17, 8],
        [1, 10], [5, 11], [9, 10], [14, 12], [18, 11]
      ];

      trees.forEach(([tx, ty], idx) => {
        pixelRenderer.drawGlitchTree(ctx, tx * TILE_SIZE, ty * TILE_SIZE, idx, TILE_SIZE);
      });

      const flora = [
        [6, 5], [11, 4], [16, 6], [4, 9], [12, 9], [7, 12]
      ];

      flora.forEach(([fx, fy], idx) => {
        pixelRenderer.drawNeonFlora(ctx, fx * TILE_SIZE, fy * TILE_SIZE, idx);
      });

      const streams = [[3, 0], [8, 0], [13, 0], [18, 0]];
      streams.forEach(([sx, sy]) => {
        pixelRenderer.drawDataStream(ctx, sx * TILE_SIZE, sy * TILE_SIZE, TILE_SIZE);
      });

      enemies.forEach(enemy => {
        pixelRenderer.drawEnemy(ctx, enemy, TILE_SIZE);
      });

      npcs.forEach(npc => {
        const x = npc.position.x * TILE_SIZE;
        const y = npc.position.y * TILE_SIZE;
        pixelRenderer.drawRect(ctx, x + 18, y + 20, 12, 20, '#a0a0ff');
        pixelRenderer.drawRect(ctx, x + 20, y + 12, 8, 12, '#ffdbac');
      });

      pixelRenderer.drawHero(ctx, player, TILE_SIZE);

      if (inBattle) {
        ctx.fillStyle = 'rgba(138, 0, 128, 0.3)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    };

    const interval = setInterval(render, 1000 / 30);
    return () => clearInterval(interval);
  }, [player, enemies, npcs, inBattle]);

  return (
    <canvas
      ref={canvasRef}
      width={GRID_WIDTH * TILE_SIZE}
      height={GRID_HEIGHT * TILE_SIZE}
      className="border-4 border-cyan-500 shadow-2xl shadow-cyan-500/50"
      style={{ imageRendering: 'pixelated' }}
    />
  );
}